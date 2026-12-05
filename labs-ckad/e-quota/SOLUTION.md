# Lời giải: ResourceQuota chặn Pod quá tay

```bash
k config set-context --current --namespace=ck-quota
k create quota team --hard=requests.cpu=1,requests.memory=1Gi,limits.cpu=2,limits.memory=2Gi,pods=3
pod() {   # $1 tên, $2 req cpu, $3 req mem, $4 lim cpu, $5 lim mem
cat <<EOF | k apply -f -
apiVersion: v1
kind: Pod
metadata: {name: $1}
spec:
  containers:
    - name: $1
      image: nginx:1.27
      resources: {requests: {cpu: "$2", memory: $3}, limits: {cpu: "$4", memory: $5}}
EOF
}
pod big 2 1Gi 3 2Gi || echo "bị từ chối: exceeded quota"
pod small 500m 512Mi 1 1Gi
k describe quota team
```
