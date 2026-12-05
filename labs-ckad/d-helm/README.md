# Cài, nâng cấp và quay lại release Helm

Domain: Triển khai ứng dụng · 7 phút

## Cách làm

```bash
./lab ckad start d-helm   # dựng tình huống
# … làm bài …
./lab ckad check d-helm   # chấm
./lab ckad reset d-helm   # dọn
```

## Đề

Thêm repo podinfo (https://stefanprodan.github.io/podinfo). Cài chart podinfo/podinfo thành release web
trong namespace web (tạo mới) với replicaCount=2. Nâng cấp release đặt replicaCount=3,
xem lịch sử, quay lại revision 1, cuối cùng liệt kê mọi release kể cả đang lỗi trên toàn cluster.

## Gợi ý

helm repo add/update, helm install -n --create-namespace --set, helm upgrade, helm history, helm rollback, helm list -A --all
