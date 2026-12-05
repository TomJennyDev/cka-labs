# Sửa manifest dùng API đã bị gỡ

Domain: Quan sát và bảo trì · 5 phút · namespace `ck-api`

## Cách làm

```bash
./lab ckad start o-deprec   # dựng tình huống, đặt namespace ck-api
# … làm bài …
./lab ckad check o-deprec   # chấm
./lab ckad reset o-deprec   # dọn
```

## Đề

File /opt/hpa-old.yaml dùng apiVersion autoscaling/v2beta2 cho HorizontalPodAutoscaler web (min 1, max 4, CPU 60%)
nên apply báo lỗi. Tìm apiVersion còn phục vụ, sửa file và áp vào namespace ck-api (Deployment web có sẵn).

## Gợi ý

k api-resources | grep -i horizontal; k explain hpa.spec.metrics --api-version=autoscaling/v2

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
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
```
