# Lời giải: ConfigMap qua env, envFrom và volume

```bash
k config set-context --current --namespace=ck-cfg
k create cm app-cfg --from-literal=MODE=dev --from-literal=LEVEL=info
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: Pod
metadata: {name: cfg}
spec:
  containers:
    - name: cfg
      image: busybox:1.36
      command: ["sleep", "3600"]
      env:
        - name: APP_MODE
          valueFrom: {configMapKeyRef: {name: app-cfg, key: MODE}}
      envFrom: [{configMapRef: {name: app-cfg}}]
      volumeMounts: [{name: cfg, mountPath: /etc/app}]
  volumes: [{name: cfg, configMap: {name: app-cfg}}]
EOF
k wait --for=condition=Ready pod/cfg --timeout=60s
k exec cfg -- sh -c 'echo $APP_MODE $LEVEL; cat /etc/app/MODE'
```
