# Lời giải: Kustomize sinh Secret và patch env vào Deployment

```bash
mkdir -p /opt/kz2 && cd /opt/kz2
k create deploy api --image=nginx:1.27 --dry-run=client -o yaml > deployment.yaml
cat > kustomization.yaml <<'EOF'
namespace: ck-kz2
resources: [deployment.yaml]
secretGenerator:
  - name: api-secret
    literals: [DB_PASS=s3cr3t]
patches:
  - target: {kind: Deployment, name: api}
    patch: |-
      - op: add
        path: /spec/template/spec/containers/0/env
        value:
          - name: DB_PASS
            valueFrom: {secretKeyRef: {name: api-secret, key: DB_PASS}}
EOF
k kustomize . | grep -A3 secretKeyRef      # tên đã có hậu tố hash
k apply -k .
```
