#!/usr/bin/env bash
# Runs on the college server as /opt/gdg/deploy.sh.
#
# CI pipes a gzipped `docker save` of the site image to this script over SSH
# (the CI key in ~/.ssh/authorized_keys is locked to this command). It loads the
# image, swaps the running container, and rolls back if the new one doesn't answer.
set -euo pipefail

NAME=gdg-site
IMAGE=gdg-site:latest
BASE=/opt/gdg
PORT=3000

if [ -t 0 ]; then
  echo "usage: docker save $IMAGE | gzip | ssh <server> (image stream on stdin)" >&2
  exit 2
fi

gunzip | docker load

prev_image=$(docker inspect --format '{{.Image}}' "$NAME" 2>/dev/null || true)

start() {
  local env_args=()
  [ -f "$BASE/.env" ] && env_args=(--env-file "$BASE/.env")
  docker run -d --name "$NAME" --restart unless-stopped \
    -p "127.0.0.1:$PORT:3000" \
    "${env_args[@]}" \
    -v "$BASE/data/members.json:/app/app/data/members.json" \
    --memory 1g \
    "$1" >/dev/null
}

docker rm -f "$NAME" >/dev/null 2>&1 || true
start "$IMAGE"

for _ in $(seq 1 30); do
  if curl -fsS -o /dev/null "http://127.0.0.1:$PORT/"; then
    echo "deployed $(docker inspect --format '{{.Image}}' "$NAME" | cut -c8-19)"
    docker image prune -f >/dev/null
    exit 0
  fi
  sleep 2
done

echo "new container did not answer on :$PORT, rolling back" >&2
docker logs --tail 50 "$NAME" >&2 || true
docker rm -f "$NAME" >/dev/null 2>&1 || true
if [ -n "$prev_image" ]; then
  start "$prev_image" && echo "rolled back to ${prev_image:7:12}" >&2
fi
exit 1
