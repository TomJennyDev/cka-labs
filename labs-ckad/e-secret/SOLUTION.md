# Lời giải: Secret qua volume chỉ đọc và một biến môi trường

```bash
k config set-context --current --namespace=ck-sec
k create secret generic db --from-literal=username=admin --from-literal=password=s3cr3t
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: Pod
metadata: {name: db-client}
spec:
  containers:
    - name: c
      image: busybox:1.36
      command: ["sleep", "3600"]
      env:
        - name: DB_USER
          valueFrom: {secretKeyRef: {name: db, key: username}}
      volumeMounts: [{name: db, mountPath: /etc/db, readOnly: true}]
  volumes: [{name: db, secret: {secretName: db}}]
EOF
k get secret db -o jsonpath='{.data.password}' | base64 -d; echo
```
