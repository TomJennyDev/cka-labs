# Sửa Deployment bị CrashLoopBackOff

Domain: Quan sát và bảo trì · 6 phút · namespace `ck-debug`

## Cách làm

```bash
./lab ckad start o-debug   # dựng tình huống, đặt namespace ck-debug
# … làm bài …
./lab ckad check o-debug   # chấm
./lab ckad reset o-debug   # dọn
```

## Đề

Namespace ck-debug. Deployment worker không lên: Pod CrashLoopBackOff.
Tìm nguyên nhân bằng describe và logs --previous, sửa để Pod chạy (lệnh đúng là sh -c 'sleep 3600').

## Gợi ý

Đọc Last State và Exit Code; k logs --previous; k edit hoặc k patch deploy

## Tình huống được dựng sẵn (start chạy giúp bạn)

```bash
k create deploy worker -n ck-debug --image=busybox:1.36 -- sh -c 'ls /notexist'
sleep 10
```
