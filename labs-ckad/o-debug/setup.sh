#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Sửa Deployment bị CrashLoopBackOff"
kubectl delete ns ck-debug --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-debug >/dev/null
k create deploy worker -n ck-debug --image=busybox:1.36 -- sh -c 'ls /notexist'
sleep 10
kubectl config set-context --current --namespace=ck-debug >/dev/null
echo "Namespace mặc định giờ là ck-debug."
echo "Đề: labs-ckad/o-debug/README.md  ·  chấm: ./lab ckad check o-debug"
