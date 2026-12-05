#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Tìm Pod có liveness probe đang hỏng"
kubectl delete ns ck-probe2 --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-probe2 >/dev/null
k run ok1 --image=nginx:1.27 -n ck-probe2
printf 'apiVersion: v1\nkind: Pod\nmetadata: {name: sick}\nspec:\n  containers:\n    - name: sick\n      image: nginx:1.27\n      livenessProbe: {httpGet: {path: /healthz, port: 80}, periodSeconds: 3, failureThreshold: 1}\n' | k apply -n ck-probe2 -f -
sleep 15
kubectl config set-context --current --namespace=ck-probe2 >/dev/null
echo "Namespace mặc định giờ là ck-probe2."
echo "Đề: labs-ckad/o-findprobe/README.md  ·  chấm: ./lab ckad check o-findprobe"
