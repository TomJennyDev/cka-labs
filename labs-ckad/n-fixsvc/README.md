# Service không có endpoint: sửa selector và targetPort

Domain: Service và mạng · 6 phút · namespace `ck-fix`

## Cách làm

```bash
./lab ckad start n-fixsvc   # dựng tình huống, đặt namespace ck-fix
# … làm bài …
./lab ckad check n-fixsvc   # chấm
./lab ckad reset n-fixsvc   # dọn
```

## Đề

Namespace ck-fix. Service api không trả lời. Pod của Deployment api có label app=api và nghe cổng 80.
Tìm hai chỗ sai trong Service rồi sửa để gọi http://api từ Pod khác được.

## Gợi ý

So sánh selector với label Pod (k get pod --show-labels) và targetPort với containerPort; xem EndpointSlice

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
k create deploy api -n ck-fix --image=nginx:1.27 --replicas=2
printf 'apiVersion: v1\nkind: Service\nmetadata: {name: api}\nspec:\n  selector: {app: api-v2}\n  ports: [{port: 80, targetPort: 8080}]\n' | k apply -n ck-fix -f -
```
