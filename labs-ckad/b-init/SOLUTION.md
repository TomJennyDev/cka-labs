# Lời giải: Init container chuẩn bị nội dung cho nginx

```bash
k config set-context --current --namespace=ck-multi
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: Pod
metadata: {name: web}
spec:
  initContainers:
    - name: prepare
      image: busybox:1.36
      command: ["sh", "-c", "echo 'Hello CKAD' > /work/index.html"]
      volumeMounts: [{name: html, mountPath: /work}]
  containers:
    - name: nginx
      image: nginx:1.27
      ports: [{containerPort: 80}]
      volumeMounts: [{name: html, mountPath: /usr/share/nginx/html}]
  volumes: [{name: html, emptyDir: {}}]
EOF
k wait --for=condition=Ready pod/web --timeout=90s
IP=$(k get pod web -o jsonpath='{.status.podIP}')
k run tmp --rm -i --restart=Never --image=busybox:1.36 -- wget -qO- -T 5 http://$IP
```
