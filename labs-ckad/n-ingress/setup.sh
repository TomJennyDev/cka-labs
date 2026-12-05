#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Ingress định tuyến theo host và path"
kubectl delete ns ck-ing --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-ing >/dev/null
k create svc clusterip app -n ck-ing --tcp=80:80
k create svc clusterip api -n ck-ing --tcp=8080:8080
kubectl config set-context --current --namespace=ck-ing >/dev/null
echo "Namespace mặc định giờ là ck-ing."
echo "Đề: labs-ckad/n-ingress/README.md  ·  chấm: ./lab ckad check n-ingress"
