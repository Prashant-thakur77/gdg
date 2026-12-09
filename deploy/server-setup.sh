#!/usr/bin/env bash
# One-time setup for the college server (gdg.nith.ac.in, Ubuntu 18.04, Apache 2.4).
# Docker is already installed there and the gdg user is in the docker group.
#
# Copy the deploy/ folder to the server, then:
#   sudo bash server-setup.sh          install /opt/gdg (deploy script, data). Apache untouched.
#   (run the "Deploy to college server" workflow so gdg-site answers on 127.0.0.1:3000)
#   sudo bash server-setup.sh switch   point gdg.nith.ac.in at the container, stop the old
#                                      Hacktoberfest container (its image is kept)
# Both steps are safe to re-run.
set -euo pipefail

HERE=$(cd "$(dirname "$0")" && pwd)
BASE=/opt/gdg
OWNER=gdg
APP_UID=1001          # the nextjs user inside the image
PORT=3000
VHOST=/etc/apache2/sites-available/gdg.nith.ac.in.conf
MAINT=/var/www/gdg-maintenance
OLD_CONTAINER=gdg-hacktoberfest

[ "$(id -u)" -eq 0 ] || { echo "run with sudo" >&2; exit 1; }

install_base() {
  install -d -o "$OWNER" -g "$OWNER" -m 755 "$BASE" "$BASE/backup"
  install -d -o "$APP_UID" -g "$OWNER" -m 775 "$BASE/data"
  if [ ! -f "$BASE/data/members.json" ]; then
    echo '[]' > "$BASE/data/members.json"
  fi
  chown "$APP_UID:$OWNER" "$BASE/data/members.json"
  chmod 664 "$BASE/data/members.json"

  install -o root -g root -m 755 "$HERE/server-deploy.sh" "$BASE/deploy.sh"

  install -d -m 755 "$MAINT"
  install -m 644 "$HERE/maintenance.html" "$MAINT/index.html"

  echo "installed $BASE/deploy.sh, $BASE/data/members.json, $MAINT"
}

write_vhost() {
  cat > "$1" <<EOF
# gdg.nith.ac.in -> GDG NIT Hamirpur website (Docker container gdg-site on 127.0.0.1:$PORT)
# Installed by deploy/server-setup.sh from the GDG website repo; CI deploys go through
# /opt/gdg/deploy.sh. Earlier configs (e.g. Hacktoberfest on :3210) are in $BASE/backup/.
# HTTPS uses the institute's *.nith.ac.in certificate (same files as the TPO site).

<VirtualHost *:80>
    ServerName gdg.nith.ac.in
    ServerAlias hacktoberfest.gdg.nith.ac.in
    Redirect permanent / https://gdg.nith.ac.in/
</VirtualHost>

<VirtualHost *:443>
    ServerName gdg.nith.ac.in

    SSLEngine on
    SSLCertificateFile      /etc/apache2/ssl/nith.crt
    SSLCertificateKeyFile   /etc/apache2/ssl/nith.ac.in.key
    SSLCertificateChainFile /etc/apache2/ssl/intermediate.crt

    # Serve the Vercel deployment under the college URL, including its assets.
    SSLProxyEngine On
    SSLProxyVerify require
    SSLProxyVerifyDepth 3
    SSLProxyCACertificateFile /etc/ssl/certs/ca-certificates.crt
    RewriteEngine On
    RewriteRule "^/(?:labyrinth|labrynith|peakhaks)(?:/.*)?$" "https://gdg.nith.ac.in/peakhacks" [R=308,L,NE]
    RewriteRule "^/peakhacks/?$" "https://gdg-hackathon-cyan.vercel.app/?plain" [P,L,QSA]

    <LocationMatch "^/peakhacks(?:/|$)">
        ProxyPreserveHost Off
        ProxyAddHeaders Off
        RequestHeader unset Authorization
        RequestHeader unset Cookie
        Header unset Set-Cookie
        Header always unset Set-Cookie
    </LocationMatch>

    # Filter complete, uncompressed responses for the two files adapted to this mount.
    <LocationMatch "^/peakhacks(?:/?$|/site/pv/start[.]js$)">
        RequestHeader unset Accept-Encoding
        RequestHeader unset If-None-Match
        RequestHeader unset If-Modified-Since
        RequestHeader unset Range
        Header unset ETag
        Header unset Last-Modified
        Header unset Accept-Ranges
    </LocationMatch>

    <LocationMatch "^/peakhacks/?$">
        AddOutputFilterByType SUBSTITUTE text/html
        Substitute "s|<head>|<head><base href='/peakhacks/'>|n"
        # Select page view by default without adding ?plain to the visitor's URL.
        Substitute "s|const params = new URLSearchParams(location.search);|const params = new URLSearchParams(location.search); if (!params.has('3d')) params.set('plain', '');|n"
    </LocationMatch>

    <Location "/peakhacks/site/pv/start.js">
        AddOutputFilterByType SUBSTITUTE application/javascript text/javascript
        Substitute "s|new URLSearchParams[(]location[.]search[)][.]has[(]['\"]plain['\"][)]|document.documentElement.classList.contains('pv-boot')|"
    </Location>

    # Shown when Apache can't reach the container (a few seconds during each deploy)
    Alias /_maintenance/ $MAINT/
    <Directory $MAINT>
        Require all granted
    </Directory>
    ErrorDocument 502 /_maintenance/index.html
    ErrorDocument 503 /_maintenance/index.html

    ProxyPreserveHost On
    ProxyPass        /_maintenance/ !
    ProxyPass        /peakhacks/ https://gdg-hackathon-cyan.vercel.app/ connectiontimeout=5 timeout=15 disablereuse=On
    ProxyPassReverse /peakhacks/ https://gdg-hackathon-cyan.vercel.app/
    ProxyPass        / http://127.0.0.1:$PORT/ retry=0 connectiontimeout=5 timeout=60
    ProxyPassReverse / http://127.0.0.1:$PORT/
    RequestHeader set X-Forwarded-Proto "https"

    Header always set X-Content-Type-Options "nosniff"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set X-Frame-Options "SAMEORIGIN"
    Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"

    ErrorLog \${APACHE_LOG_DIR}/gdg-error.log
    CustomLog \${APACHE_LOG_DIR}/gdg-access.log combined
</VirtualHost>
EOF
}

switch_apache() {
  if ! curl -fsS -o /dev/null "http://127.0.0.1:$PORT/"; then
    echo "nothing answers on 127.0.0.1:$PORT yet. Run the deploy workflow first." >&2
    exit 1
  fi

  local backup
  backup="$BASE/backup/gdg.nith.ac.in.conf.$(date +%Y%m%d-%H%M%S)"
  [ -f "$VHOST" ] && cp -p "$VHOST" "$backup" && echo "backed up old vhost to $backup"

  write_vhost "$VHOST"
  a2enmod -q proxy proxy_http headers ssl rewrite filter substitute >/dev/null
  a2ensite -q gdg.nith.ac.in >/dev/null 2>&1 || true

  if ! apache2ctl configtest; then
    echo "apache config test failed, restoring the old vhost" >&2
    [ -f "$backup" ] && cp -p "$backup" "$VHOST"
    exit 1
  fi
  systemctl reload apache2
  echo "apache now proxies gdg.nith.ac.in -> 127.0.0.1:$PORT"

  if docker ps -q --filter "name=^${OLD_CONTAINER}$" | grep -q .; then
    docker stop "$OLD_CONTAINER" >/dev/null
    echo "stopped $OLD_CONTAINER (image kept; 'docker start $OLD_CONTAINER' brings it back)"
  fi
}

case "${1:-install}" in
  install) install_base ;;
  switch)  install_base; switch_apache ;;
  *) echo "usage: sudo bash server-setup.sh [install|switch]" >&2; exit 2 ;;
esac
