# Dùng CustomResourceDefinition

Domain: Môi trường, cấu hình và bảo mật · 6 phút · namespace `ck-crd`

## Cách làm

```bash
./lab ckad start e-crd   # dựng tình huống, đặt namespace ck-crd
# … làm bài …
./lab ckad check e-crd   # chấm
./lab ckad reset e-crd   # dọn
```

## Đề

Tạo CRD backups.stable.example.com (kind Backup, scope Namespaced, version v1, spec có schedule: string, target: string, cả hai bắt buộc).
Tạo object nightly trong ck-crd với schedule "0 2 * * *", target db, rồi liệt kê bằng kubectl.

## Gợi ý

openAPIV3Schema bắt buộc; k api-resources --api-group=stable.example.com; k explain backup.spec
