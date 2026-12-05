# Chặn egress nhưng vẫn cho DNS

Domain: Service và mạng · 6 phút · namespace `ck-np2`

## Cách làm

```bash
./lab ckad start n-egress   # dựng tình huống, đặt namespace ck-np2
# … làm bài …
./lab ckad check n-egress   # chấm
./lab ckad reset n-egress   # dọn
```

## Đề

Namespace ck-np2. Tạo NetworkPolicy lockdown áp cho mọi Pod: chặn mọi egress, chỉ cho DNS (UDP và TCP 53)
tới Pod kube-dns trong kube-system và HTTP cổng 80 tới Pod có label app=api trong cùng namespace.

## Gợi ý

namespaceSelector kubernetes.io/metadata.name: kube-system VÀ podSelector k8s-app: kube-dns trong cùng một phần tử to
