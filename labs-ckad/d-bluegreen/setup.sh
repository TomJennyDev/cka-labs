#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Blue/green bằng cách đổi selector của Service"
kubectl delete ns ck-bg --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-bg >/dev/null
kubectl config set-context --current --namespace=ck-bg >/dev/null
echo "Namespace mặc định giờ là ck-bg."
echo "Đề: labs-ckad/d-bluegreen/README.md  ·  chấm: ./lab ckad check d-bluegreen"
