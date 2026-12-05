# Lời giải: Requests, limits và lớp QoS

```bash
k config set-context --current --namespace=ck-res
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: Pod
metadata: {name: g}
spec:
  containers:
    - name: g
      image: nginx:1.27
      resources: {requests: {cpu: 100m, memory: 128Mi}, limits: {cpu: 100m, memory: 128Mi}}
---
apiVersion: v1
kind: Pod
metadata: {name: b}
spec:
  containers:
    - name: b
      image: nginx:1.27
      resources: {requests: {cpu: 50m, memory: 64Mi}, limits: {memory: 256Mi}}
EOF
k get pod -o custom-columns=NAME:.metadata.name,QOS:.status.qosClass
```
