# Lời giải: Adapter đổi định dạng đầu ra

```bash
k config set-context --current --namespace=ck-multi
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: Pod
metadata: {name: metrics}
spec:
  containers:
    - name: app
      image: busybox:1.36
      command: ["sh", "-c", "while true; do echo cpu=$((RANDOM%100)),mem=512 >> /var/log/raw.log; sleep 3; done"]
      volumeMounts: [{name: logs, mountPath: /var/log}]
    - name: adapter
      image: busybox:1.36
      command: ["sh", "-c", "tail -F /var/log/raw.log | awk -F'[=,]' '{print \"CPU \" $2 \"% MEM \" $4 \"Mi\"; fflush()}'"]
      volumeMounts: [{name: logs, mountPath: /var/log}]
  volumes: [{name: logs, emptyDir: {}}]
EOF
sleep 8; k logs metrics -c adapter --tail=2
```
