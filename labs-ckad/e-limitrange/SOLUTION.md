# Lời giải: LimitRange tự điền requests

```bash
k config set-context --current --namespace=ck-lr
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: LimitRange
metadata: {name: defaults}
spec:
  limits:
    - type: Container
      defaultRequest: {cpu: 100m, memory: 128Mi}
      default: {cpu: 200m, memory: 256Mi}
      max: {memory: 512Mi}
EOF
k run plain --image=nginx:1.27
k get pod plain -o jsonpath='{.spec.containers[0].resources}'
```
