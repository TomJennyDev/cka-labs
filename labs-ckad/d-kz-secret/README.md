# Kustomize sinh Secret và patch env vào Deployment

Domain: Triển khai ứng dụng · 7 phút · namespace `ck-kz2`

## Cách làm

```bash
./lab ckad start d-kz-secret   # dựng tình huống, đặt namespace ck-kz2
# … làm bài …
./lab ckad check d-kz-secret   # chấm
./lab ckad reset d-kz-secret   # dọn
```

## Đề

Thư mục /opt/kz2 chứa deployment.yaml (Deployment api, nginx:1.27, container nginx).
Viết kustomization.yaml sinh Secret api-secret từ DB_PASS=s3cr3t và patch Deployment
để container nginx nhận biến DB_PASS từ Secret đó. Áp vào namespace ck-kz2.

## Gợi ý

secretGenerator; patches với target kind Deployment; tên Secret được tự thêm hậu tố hash và tự sửa ở chỗ tham chiếu

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
mkd /opt/kz2
k create deploy api --image=nginx:1.27 --dry-run=client -o yaml > /opt/kz2/deployment.yaml
```
