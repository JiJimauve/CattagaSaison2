#!/bin/bash

DIR=$(realpath $(dirname $0))

set -e

lftp -u $MC_SFTP_USER,$MC_SFTP_PASSWORD sftp://games.dremixam.com:2022 <<EOF
set sftp:auto-confirm yes
mirror -R --verbose --ignore-time --parallel=4 $1 /$2
bye
EOF
