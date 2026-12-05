#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Job chạy 5 lần, 2 Pod song song, có hạn giờ"
kubectl delete ns ck-jobs --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-jobs >/dev/null
kubectl config set-context --current --namespace=ck-jobs >/dev/null
echo "Namespace mặc định giờ là ck-jobs."
echo "Đề: labs-ckad/b-job/README.md  ·  chấm: ./lab ckad check b-job"
