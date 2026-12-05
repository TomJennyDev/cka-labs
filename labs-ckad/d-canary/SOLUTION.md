# Lời giải: Canary 20% bằng số replicas

```bash
k config set-context --current --namespace=ck-canary
deploy() {   # $1 = track, $2 = tag, $3 = replicas
cat <<EOF | k apply -f -
apiVersion: apps/v1
kind: Deployment
metadata: {name: api-$1}
spec:
  replicas: $3
  selector: {matchLabels: {app: api, track: $1}}
  template:
    metadata: {labels: {app: api, track: $1}}
    spec: {containers: [{name: nginx, image: "nginx:$2"}]}
EOF
}
deploy stable 1.27 4
deploy canary 1.28 1
k create svc clusterip api --tcp=80:80     # selector mặc định app=api
k get endpointslices -l kubernetes.io/service-name=api -o wide
```
