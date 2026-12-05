# Lời giải: Sửa manifest dùng API đã bị gỡ

```bash
k config set-context --current --namespace=ck-api
k create deploy web --image=nginx:1.27 2>/dev/null || true
k api-resources | grep -i horizontalpodautoscalers     # APIVERSION: autoscaling/v2
cat > /opt/hpa-new.yaml <<'EOF'
apiVersion: autoscaling/v2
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
k apply -f /opt/hpa-new.yaml
```
