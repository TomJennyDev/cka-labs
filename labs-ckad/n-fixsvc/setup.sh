#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Service không có endpoint: sửa selector và targetPort"
kubectl delete ns ck-fix --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-fix >/dev/null
k create deploy api -n ck-fix --image=nginx:1.27 --replicas=2
printf 'apiVersion: v1\nkind: Service\nmetadata: {name: api}\nspec:\n  selector: {app: api-v2}\n  ports: [{port: 80, targetPort: 8080}]\n' | k apply -n ck-fix -f -
kubectl config set-context --current --namespace=ck-fix >/dev/null
echo "Namespace mặc định giờ là ck-fix."
echo "Đề: labs-ckad/n-fixsvc/README.md  ·  chấm: ./lab ckad check n-fixsvc"
