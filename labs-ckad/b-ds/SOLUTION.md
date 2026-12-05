# Lời giải: DaemonSet chạy trên mọi node, kể cả control plane

```bash
k config set-context --current --namespace=ck-ds
k create deploy node-agent --image=busybox:1.36 --dry-run=client -o yaml -- sleep 3600 > ds.yaml
# vim ds.yaml: kind: DaemonSet, xóa replicas, strategy, status; thêm tolerations. Kết quả:
cat > ds.yaml <<'EOF'
apiVersion: apps/v1
kind: DaemonSet
metadata: {name: node-agent, labels: {app: node-agent}}
spec:
  selector: {matchLabels: {app: node-agent}}
  template:
    metadata: {labels: {app: node-agent}}
    spec:
      tolerations:
        - {key: node-role.kubernetes.io/control-plane, operator: Exists, effect: NoSchedule}
      containers:
        - name: busybox
          image: busybox:1.36
          command: ["sleep", "3600"]
EOF
k apply -f ds.yaml
k rollout status ds/node-agent
k get pod -o wide
```
