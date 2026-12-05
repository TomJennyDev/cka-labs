# Lời giải: NetworkPolicy chỉ cho Pod có nhãn truy cập database

```bash
k config set-context --current --namespace=ck-np
k run db --image=nginx:1.27 -l app=db --port=80
cat <<'EOF' | k apply -f -
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: {name: db-allow}
spec:
  podSelector: {matchLabels: {app: db}}
  policyTypes: [Ingress]
  ingress:
    - from: [{podSelector: {matchLabels: {access: granted}}}]
      ports: [{protocol: TCP, port: 80}]
EOF
k wait --for=condition=Ready pod/db --timeout=60s
IP=$(k get pod db -o jsonpath='{.status.podIP}')
k run ok --rm -i --restart=Never --image=busybox:1.36 -l access=granted -- wget -qO- -T 3 http://$IP | head -2
k run no --rm -i --restart=Never --image=busybox:1.36 -- wget -qO- -T 3 http://$IP || echo "bị chặn: đúng"
```
