#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · DaemonSet chạy trên mọi node, kể cả control plane"
kubectl delete ns ck-ds --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-ds >/dev/null
kubectl config set-context --current --namespace=ck-ds >/dev/null
echo "Namespace mặc định giờ là ck-ds."
echo "Đề: labs-ckad/b-ds/README.md  ·  chấm: ./lab ckad check b-ds"
