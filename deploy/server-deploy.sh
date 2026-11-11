#!/usr/bin/env bash
# Runs on the college server as /opt/gdg/deploy.sh (installed by server-setup.sh).
#
# CI pipes a gzipped `docker save` of the site image to this script over SSH
# (the CI key in ~/.ssh/authorized_keys is locked to this command). It loads the
# image, swaps the running container, and rolls back if the new one doesn't answer.
#
# Manual use on the server:
#   /opt/gdg/deploy.sh rollback   switch back to the image that ran before the last deploy
#   /opt/gdg/deploy.sh status     show the running image and whether it answers
set -euo pipefail

NAME=gdg-site
IMAGE=gdg-site:latest
PREVIOUS=gdg-site:previous
BASE=/opt/gdg
PORT=3000

start() {
  local env_args=()
  [ -f "$BASE/.env" ] && env_args=(--env-file "$BASE/.env")
  docker run -d --name "$NAME" --restart unless-stopped --init \
    -p "127.0.0.1:$PORT:3000" \
    "${env_args[@]}" \
    -v "$BASE/data/members.json:/app/app/data/members.json" \
    --memory 1g --cpus 2 --pids-limit 200 \
    --cap-drop ALL --security-opt no-new-privileges \
    --log-opt max-size=10m --log-opt max-file=3 \
    "$1" >/dev/null
}

healthy() {
  for _ in $(seq 1 30); do
    curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && return 0
    sleep 2
  done
  return 1
}

short() { docker image inspect --format '{{.Id}}' "$1" 2>/dev/null | cut -c8-19; }

case "${1:-deploy}" in
  status)
    docker ps -a --filter "name=^${NAME}$" --format '{{.Names}}  {{.Status}}'
    echo "running image: $(docker inspect --format '{{.Image}}' "$NAME" 2>/dev/null | cut -c8-19)"
    curl -fsS -o /dev/null -w "http://127.0.0.1:$PORT/ -> %{http_code}\n" "http://127.0.0.1:$PORT/" || true
    exit 0
    ;;
  rollback)
    docker image inspect "$PREVIOUS" >/dev/null 2>&1 || { echo "no previous image to roll back to" >&2; exit 1; }
    docker rm -f "$NAME" >/dev/null 2>&1 || true
    start "$PREVIOUS"
    healthy && { echo "rolled back to $(short "$PREVIOUS")"; exit 0; }
    echo "previous image did not answer on :$PORT either" >&2
    docker logs --tail 50 "$NAME" >&2 || true
    exit 1
    ;;
  deploy) ;;
  *) echo "usage: deploy.sh [deploy|rollback|status]" >&2; exit 2 ;;
esac

if [ -t 0 ]; then
  echo "usage: docker save $IMAGE | gzip | ssh <server> (image stream on stdin)" >&2
  exit 2
fi

old_previous=$(docker image inspect --format '{{.Id}}' "$PREVIOUS" 2>/dev/null || true)
running=$(docker inspect --format '{{.Image}}' "$NAME" 2>/dev/null || true)

gunzip | docker load >/dev/null
new=$(docker image inspect --format '{{.Id}}' "$IMAGE")

# Keep what was running as gdg-site:previous so it can be restored
if [ -n "$running" ] && [ "$running" != "$new" ]; then
  docker tag "$running" "$PREVIOUS"
fi

docker rm -f "$NAME" >/dev/null 2>&1 || true
start "$IMAGE"

if healthy; then
  echo "deployed $(short "$IMAGE")"
  # Drop the image that is now two deploys old (only our own, never other teams' images)
  if [ -n "$old_previous" ] && [ "$old_previous" != "$new" ] && [ "$old_previous" != "$running" ]; then
    docker rmi "$old_previous" >/dev/null 2>&1 || true
  fi
  exit 0
fi

echo "new container did not answer on :$PORT, rolling back" >&2
docker logs --tail 50 "$NAME" >&2 || true
docker rm -f "$NAME" >/dev/null 2>&1 || true
if [ -n "$running" ] && [ "$running" != "$new" ]; then
  start "$running" && echo "rolled back to ${running:7:12}" >&2
fi
exit 1
