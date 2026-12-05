#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · LimitRange tự điền requests"
kubectl delete ns ck-lr --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-lr >/dev/null
kubectl config set-context --current --namespace=ck-lr >/dev/null
echo "Namespace mặc định giờ là ck-lr."
echo "Đề: labs-ckad/e-limitrange/README.md  ·  chấm: ./lab ckad check e-limitrange"
