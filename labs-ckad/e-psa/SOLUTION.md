# Lời giải: Admission Pod Security: làm Pod hợp lệ với restricted

```bash
k label ns ck-psa pod-security.kubernetes.io/enforce=restricted --overwrite
k run test --image=busybox:1.36 -n ck-psa --dry-run=server -- sleep 3600 || true   # đọc danh sách trường thiếu
cat <<'EOF' | k apply -n ck-psa -f -
apiVersion: v1
kind: Pod
metadata: {name: hardened}
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 1000
    seccompProfile: {type: RuntimeDefault}
  containers:
    - name: app
      image: busybox:1.36
      command: ["sleep", "3600"]
      securityContext:
        allowPrivilegeEscalation: false
        capabilities: {drop: [ALL]}
EOF
```
