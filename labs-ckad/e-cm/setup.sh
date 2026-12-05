#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · ConfigMap qua env, envFrom và volume"
kubectl delete ns ck-cfg --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-cfg >/dev/null
kubectl config set-context --current --namespace=ck-cfg >/dev/null
echo "Namespace mặc định giờ là ck-cfg."
echo "Đề: labs-ckad/e-cm/README.md  ·  chấm: ./lab ckad check e-cm"
