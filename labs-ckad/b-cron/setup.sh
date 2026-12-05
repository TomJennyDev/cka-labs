#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · CronJob giữ lịch sử ngắn, không chạy chồng"
kubectl delete ns ck-cron --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-cron >/dev/null
kubectl config set-context --current --namespace=ck-cron >/dev/null
echo "Namespace mặc định giờ là ck-cron."
echo "Đề: labs-ckad/b-cron/README.md  ·  chấm: ./lab ckad check b-cron"
