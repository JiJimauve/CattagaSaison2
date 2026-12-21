#!/bin/bash

DIR=$(realpath $(dirname $0))

set -e

rm -r "$DIR/../../packwiz/modpack/kubejs/"*
cp -R "$DIR/../../server-volume/kubejs/"* "$DIR/../../packwiz/modpack/kubejs/"

echo "Kubejs files installed in modpack"

echo "Modpack type: $1"
if [[ "$1" == "client" ]]; then
  rm -r "$DIR/../../packwiz/modpack/kubejs/server_scripts"
  echo "Removed server scripts"
fi

if [[ "$1" == "server" ]]; then
  rm -r "$DIR/../../packwiz/modpack/kubejs/client_scripts"
  echo "Removed client scripts"
fi
