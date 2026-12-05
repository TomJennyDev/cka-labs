# Lời giải: Dùng CustomResourceDefinition

```bash
cat <<'EOF' | k apply -f -
apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata: {name: backups.stable.example.com}
spec:
  group: stable.example.com
  scope: Namespaced
  names: {plural: backups, singular: backup, kind: Backup, shortNames: [bk]}
  versions:
    - name: v1
      served: true
      storage: true
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              required: [schedule, target]
              properties:
                schedule: {type: string}
                target: {type: string}
EOF
k wait --for=condition=Established crd/backups.stable.example.com
cat <<'EOF' | k apply -n ck-crd -f -
apiVersion: stable.example.com/v1
kind: Backup
metadata: {name: nightly}
spec: {schedule: "0 2 * * *", target: db}
EOF
k get bk -n ck-crd; k explain backup.spec
```
