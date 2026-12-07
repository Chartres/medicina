#!/usr/bin/env bash
# Merge on green: the hub script reads every check bucket (see flywheel scripts/land.sh).
exec ~/my-git/flywheel/scripts/land.sh "$@"
