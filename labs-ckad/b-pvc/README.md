# PV tĩnh, PVC và Pod ghi dữ liệu

Domain: Thiết kế và build ứng dụng · 7 phút · namespace `ck-store`

## Cách làm

```bash
./lab ckad start b-pvc   # dựng tình huống, đặt namespace ck-store
# … làm bài …
./lab ckad check b-pvc   # chấm
./lab ckad reset b-pvc   # dọn
```

## Đề

Tạo PersistentVolume pv-ck (1Gi, ReadWriteOnce, storageClassName manual, hostPath /tmp/pv-ck).
Trong namespace ck-store tạo PVC data xin 500Mi cùng storageClassName, rồi Pod writer (busybox:1.36)
mount PVC ở /data và ghi "saved" vào /data/out.txt rồi ngủ.

## Gợi ý

PVC chỉ gắn với PV khi storageClassName, accessModes khớp và dung lượng PV ≥ yêu cầu
