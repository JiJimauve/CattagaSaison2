#!/bin/bash

DIR=$(realpath $(dirname $0))

set -e

cd "$DIR/../../$1"
chmod +x ./gradlew
./gradlew clean build --stacktrace
./gradlew -stop
