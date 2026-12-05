# Kustomize base và overlay prod

Domain: Triển khai ứng dụng · 8 phút · namespace `ck-kz`

## Cách làm

```bash
./lab ckad start d-kustomize   # dựng tình huống, đặt namespace ck-kz
# … làm bài …
./lab ckad check d-kustomize   # chấm
./lab ckad reset d-kustomize   # dọn
```

## Đề

Trong thư mục /opt/kz có base gồm Deployment web (nginx:1.27, 1 replica).
Tạo overlay /opt/kz/overlays/prod: namespace ck-kz, tiền tố tên prod-, 3 replicas, image nginx:1.28,
thêm ConfigMap web-cfg sinh ra từ MODE=prod. Áp overlay lên cluster.

## Gợi ý

kustomization.yaml: resources, namespace, namePrefix, replicas, images, configMapGenerator; k apply -k

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
mkd /opt/kz/base
k create deploy web --image=nginx:1.27 --dry-run=client -o yaml > /opt/kz/base/deployment.yaml
echo 'resources: [deployment.yaml]' > /opt/kz/base/kustomization.yaml
```
