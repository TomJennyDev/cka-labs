# Lời giải: Đủ ba loại probe

```bash
k config set-context --current --namespace=ck-probe
k run web --image=nginx:1.27 --port=80 --dry-run=client -o yaml > web.yaml
# vim web.yaml, thêm ba khối probe vào container:
cat > web.yaml <<'EOF'
apiVersion: v1
kind: Pod
metadata: {name: web, labels: {run: web}}
spec:
  containers:
    - name: web
      image: nginx:1.27
      ports: [{containerPort: 80}]
      startupProbe: {tcpSocket: {port: 80}, failureThreshold: 30, periodSeconds: 2}
      readinessProbe: {httpGet: {path: /, port: 80}, periodSeconds: 5}
      livenessProbe:
        exec: {command: ["ls", "/usr/share/nginx/html"]}
        initialDelaySeconds: 5
        periodSeconds: 10
EOF
k apply -f web.yaml
k wait --for=condition=Ready pod/web --timeout=90s
k describe pod web | grep -E 'Liveness|Readiness|Startup'
```
