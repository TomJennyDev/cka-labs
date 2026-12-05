# Lời giải: SecurityContext không root, không leo quyền

```bash
k config set-context --current --namespace=ck-secctx
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: Pod
metadata: {name: secure}
spec:
  securityContext: {runAsUser: 1000, runAsGroup: 3000, fsGroup: 2000, runAsNonRoot: true}
  containers:
    - name: app
      image: busybox:1.36
      command: ["sleep", "3600"]
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities: {drop: [ALL]}
      volumeMounts: [{name: tmp, mountPath: /tmp}]
  volumes: [{name: tmp, emptyDir: {}}]
EOF
k wait --for=condition=Ready pod/secure --timeout=60s
k exec secure -- id                         # uid=1000 gid=3000 groups=2000,3000
k exec secure -- touch /x || echo "root fs chỉ đọc: đúng"
k exec secure -- touch /tmp/ok && echo "/tmp ghi được"
```
