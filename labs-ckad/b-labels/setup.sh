#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Label, selector và annotation"
kubectl delete ns ck-labels --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-labels >/dev/null
kubectl config set-context --current --namespace=ck-labels >/dev/null
echo "Namespace mặc định giờ là ck-labels."
echo "Đề: labs-ckad/b-labels/README.md  ·  chấm: ./lab ckad check b-labels"
