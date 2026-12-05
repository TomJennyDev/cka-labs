# Lời giải: Pod tốn RAM nhất

```bash
k top pod -A --sort-by=memory --no-headers | head -1 | awk '{print $1"/"$2}' > /opt/top-mem.txt
cat /opt/top-mem.txt
```
