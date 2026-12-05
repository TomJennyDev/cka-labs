# Lời giải: Sidecar đọc log qua emptyDir (sidecar kiểu mới)

```bash
k config set-context --current --namespace=ck-multi
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: Pod
metadata: {name: app}
spec:
  initContainers:
    - name: log-tail
      image: busybox:1.36
      restartPolicy: Always
      command: ["sh", "-c", "tail -F /var/log/app/app.log"]
      volumeMounts: [{name: logs, mountPath: /var/log/app}]
  containers:
    - name: app
      image: busybox:1.36
      command: ["sh", "-c", "while true; do date >> /var/log/app/app.log; sleep 2; done"]
      volumeMounts: [{name: logs, mountPath: /var/log/app}]
  volumes: [{name: logs, emptyDir: {}}]
EOF
k wait --for=condition=Ready pod/app --timeout=90s
sleep 5; k logs app -c log-tail --tail=3
```
