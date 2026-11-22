#!/bin/sh
# Source this (". devops/scripts/ci-stack-env.sh") in every CI step that starts,
# tests or tears down the docker-compose stack. It gives the job its own stack
# on the runner host's shared Docker daemon:
#
#   COMPOSE_PROJECT_NAME     scopes network, volumes and `down` to this job
#   RDMS_STACK_SUFFIX        job-unique container names (compose file appends it)
#   RDMS_REST_RUNTIME_IMAGE  the REST image this job built (build-rest-image.sh)
#   RDMS_REST_PORT, OPEN_API_PORT, RDMS_ETP_PORT, RDMS_POSTGRES_HOST_PORT
#                            job-unique host ports; the REST and ETP servers
#                            listen on the same numbers, so the tests (which read
#                            RDMS_REST_PORT / RDMS_ETP_PORT) need no translation
#
# Without this, two jobs on one host fight over fixed names and ports:
# `up --force-recreate` replaces the other job's containers, publishing fails
# with "port is already allocated", and `down` in one job kills the other's
# stack mid-test. Exported variables win over config.default.env (env-cmd
# --no-override) and over the job's `variables:`.
#
# after_script runs in a fresh shell, so it must source this file again.

: "${CI_JOB_ID:?ci-stack-env.sh is for GitLab CI jobs}"

export COMPOSE_PROJECT_NAME="rddms-ci-${CI_JOB_ID}"
export RDMS_STACK_SUFFIX="-ci-${CI_JOB_ID}"
export RDMS_REST_RUNTIME_IMAGE="osdu-reservoir-rest-api:ci-${CI_JOB_ID}"

# Three consecutive ports in 10000-27999, derived from the job id so that two
# jobs on one host get disjoint ports; the range stays below the kernel's
# ephemeral ports.
_rddms_port_base=$((10000 + (CI_JOB_ID % 6000) * 3))
export RDMS_REST_PORT="${_rddms_port_base}"
export OPEN_API_PORT="${_rddms_port_base}"
export RDMS_ETP_PORT="$((_rddms_port_base + 1))"
export RDMS_POSTGRES_HOST_PORT="$((_rddms_port_base + 2))"
unset _rddms_port_base

echo "CI stack: project ${COMPOSE_PROJECT_NAME}, REST :${RDMS_REST_PORT}, ETP :${RDMS_ETP_PORT}, PostgreSQL :${RDMS_POSTGRES_HOST_PORT}, image ${RDMS_REST_RUNTIME_IMAGE}"
