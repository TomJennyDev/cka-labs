# Lời giải: PV tĩnh, PVC và Pod ghi dữ liệu

```bash
k config set-context --current --namespace=ck-store
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: PersistentVolume
metadata: {name: pv-ck}
spec:
  capacity: {storage: 1Gi}
  accessModes: [ReadWriteOnce]
  storageClassName: manual
  hostPath: {path: /tmp/pv-ck}
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata: {name: data}
spec:
  accessModes: [ReadWriteOnce]
  storageClassName: manual
  resources: {requests: {storage: 500Mi}}
---
apiVersion: v1
kind: Pod
metadata: {name: writer}
spec:
  containers:
    - name: writer
      image: busybox:1.36
      command: ["sh", "-c", "echo saved > /data/out.txt && sleep 3600"]
      volumeMounts: [{name: data, mountPath: /data}]
  volumes: [{name: data, persistentVolumeClaim: {claimName: data}}]
EOF
k get pv pv-ck; k get pvc data
k wait --for=condition=Ready pod/writer --timeout=90s && k exec writer -- cat /data/out.txt
```
