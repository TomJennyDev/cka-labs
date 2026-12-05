# Pod tốn RAM nhất

Domain: Quan sát và bảo trì · 3 phút

## Cách làm

```bash
./lab ckad start o-top   # dựng tình huống
# … làm bài …
./lab ckad check o-top   # chấm
./lab ckad reset o-top   # dọn
```

## Đề

Tìm Pod dùng nhiều memory nhất trong toàn cluster và ghi "<namespace>/<tên>" vào /opt/top-mem.txt.

## Gợi ý

k top pod -A --sort-by=memory --no-headers
