#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }

echo "▶ CKAD · Sửa manifest dùng API đã bị gỡ"
kubectl delete ns ck-api --ignore-not-found --wait=true >/dev/null
kubectl create ns ck-api >/dev/null
k create deploy web -n ck-api --image=nginx:1.27
cat > /tmp/hpa-old.yaml <<'EOF'
apiVersion: autoscaling/v2beta2
kind: HorizontalPodAutoscaler
metadata: {name: web}
spec:
  scaleTargetRef: {apiVersion: apps/v1, kind: Deployment, name: web}
  minReplicas: 1
  maxReplicas: 4
  metrics:
    - type: Resource
      resource: {name: cpu, target: {type: Utilization, averageUtilization: 60}}
EOF
$S cp /tmp/hpa-old.yaml /opt/hpa-old.yaml
kubectl config set-context --current --namespace=ck-api >/dev/null
echo "Namespace mặc định giờ là ck-api."
echo "Đề: labs-ckad/o-deprec/README.md  ·  chấm: ./lab ckad check o-deprec"
