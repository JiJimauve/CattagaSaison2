#!/bin/bash

DIR=$(realpath $(dirname $0))

set -e

cd "$DIR/../../MC-Device"
chmod +x ./gradlew
./gradlew clean build --stacktrace
./gradlew -stop

