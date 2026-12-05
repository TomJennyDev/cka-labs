# Lời giải: Kustomize base và overlay prod

```bash
mkdir -p /opt/kz/base /opt/kz/overlays/prod
k create deploy web --image=nginx:1.27 --dry-run=client -o yaml > /opt/kz/base/deployment.yaml
cat > /opt/kz/base/kustomization.yaml <<'EOF'
resources: [deployment.yaml]
EOF
cat > /opt/kz/overlays/prod/kustomization.yaml <<'EOF'
resources: [../../base]
namespace: ck-kz
namePrefix: prod-
replicas: [{name: web, count: 3}]
images: [{name: nginx, newTag: "1.28"}]
configMapGenerator: [{name: web-cfg, literals: [MODE=prod]}]
EOF
k kustomize /opt/kz/overlays/prod      # xem trước
k apply -k /opt/kz/overlays/prod
```
