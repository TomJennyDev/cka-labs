# Lời giải: Blue/green bằng cách đổi selector của Service

```bash
k config set-context --current --namespace=ck-bg
deploy() {   # $1 = blue|green, $2 = tag
cat <<EOF | k apply -f -
apiVersion: apps/v1
kind: Deployment
metadata: {name: shop-$1}
spec:
  replicas: 2
  selector: {matchLabels: {app: shop, version: $1}}
  template:
    metadata: {labels: {app: shop, version: $1}}
    spec: {containers: [{name: nginx, image: "nginx:$2"}]}
EOF
}
deploy blue 1.27
cat <<'EOF' | k apply -f -
apiVersion: v1
kind: Service
metadata: {name: shop}
spec:
  selector: {app: shop, version: blue}
  ports: [{port: 80, targetPort: 80}]
EOF
deploy green 1.28
k rollout status deploy/shop-green
k patch svc shop -p '{"spec":{"selector":{"app":"shop","version":"green"}}}'
k delete deploy shop-blue
k get endpointslices -l kubernetes.io/service-name=shop
```
