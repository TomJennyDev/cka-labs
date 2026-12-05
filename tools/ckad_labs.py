"""Sinh labs-ckad/<id>/ cho từng bài CKAD trong src/ckad/exercises.yaml.

Mỗi bài có:
  setup.sh    tạo lại namespace sạch, dựng tình huống ban đầu (nếu đề cần), đặt namespace mặc định
  check.sh    chạy script chấm, in Đạt / Chưa đạt
  reset.sh    xóa namespace, file và release mà bài tạo ra
  README.md   đề, gợi ý
  SOLUTION.md lời giải
Được gọi từ tools/build.py; dùng qua ./lab ckad <lệnh> <id>.
"""
import os
import shutil

HDR = """#!/usr/bin/env bash
# Sinh tự động từ src/ckad/exercises.yaml bởi tools/build.py. Đừng sửa tay.
set -eo pipefail
shopt -s expand_aliases
alias k=kubectl
S=""; [ "$(id -u)" = 0 ] || S=sudo
mkd() { $S mkdir -p "$1"; $S chown "$(id -u):$(id -g)" "$1"; }
"""


def check_body(src):
    """Dòng bắt đầu bằng '! ' nghĩa là lệnh đó phải thất bại."""
    out = []
    for line in src.strip().splitlines():
        s = line.strip()
        out.append("if " + s[2:] + "; then exit 1; fi" if s.startswith("! ") else line)
    return "\n".join(out)


def build(root, exercises, domains):
    base = os.path.join(root, "labs-ckad")
    shutil.rmtree(base, ignore_errors=True)
    os.makedirs(base)
    dname = {d["id"]: d.get("vi") or d.get("t") or d["id"] for d in domains}
    index = ["# Bài tập CKAD", "", "Dùng: `./lab ckad start <id>` → làm bài → `./lab ckad check <id>` → `./lab ckad reset <id>`.", "",
             "| id | Domain | Bài | Phút | Namespace |", "|---|---|---|---|---|"]
    for e in exercises:
        d = os.path.join(base, e["id"])
        os.makedirs(d)
        ns = e.get("ns") or ""
        wd = e.get("workdir") or ""
        setup = [HDR, 'echo "▶ CKAD · ' + e["title"].replace('"', "'") + '"']
        if ns:
            setup.append("kubectl delete ns " + ns + " --ignore-not-found --wait=true >/dev/null")
            setup.append("kubectl create ns " + ns + " >/dev/null")
        if wd:
            setup.append("$S rm -rf " + wd)
        if e.get("cleanup"):
            setup.append("{ " + e["cleanup"].strip() + "; } >/dev/null 2>&1 || true")
        if e.get("setup"):
            setup.append(e["setup"].rstrip())
        if ns:
            setup.append("kubectl config set-context --current --namespace=" + ns + " >/dev/null")
            setup.append('echo "Namespace mặc định giờ là ' + ns + '."')
        setup.append('echo "Đề: labs-ckad/' + e["id"] + '/README.md  ·  chấm: ./lab ckad check ' + e["id"] + '"')
        write(os.path.join(d, "setup.sh"), "\n".join(setup) + "\n")
        chk = HDR.replace("set -eo pipefail", "set -o pipefail") + (
            'log=$(mktemp)\n(\nset -e\n' + check_body(e["check"]) + '\n) >"$log" 2>&1\nrc=$?\n'
            'if [ $rc -eq 0 ]; then echo "✔ Đạt: ' + e["title"].replace('"', "'") + '"\n'
            'else echo "✘ Chưa đạt (mã $rc). Vài dòng cuối của bước chấm:"; tail -5 "$log"; fi\nrm -f "$log"\nexit $rc\n')
        write(os.path.join(d, "check.sh"), chk)
        reset = [HDR]
        if ns:
            reset.append("kubectl delete ns " + ns + " --ignore-not-found --wait=false >/dev/null")
        if wd:
            reset.append("$S rm -rf " + wd)
        if e.get("cleanup"):
            reset.append("{ " + e["cleanup"].strip() + "; } >/dev/null 2>&1 || true")
        if "ck-helm" in (e.get("setup") or ""):
            reset.append("kubectl delete ns ck-helm --ignore-not-found --wait=false >/dev/null")
        reset.append("kubectl config set-context --current --namespace=default >/dev/null")
        reset.append('echo "Đã dọn bài ' + e["id"] + '."')
        write(os.path.join(d, "reset.sh"), "\n".join(reset) + "\n")
        readme = ["# " + e["title"], "", "Domain: " + dname.get(e["d"], e["d"]) + " · " + str(e["mins"]) + " phút" + (" · namespace `" + ns + "`" if ns else ""), "",
                  "## Cách làm", "", "```bash", "./lab ckad start " + e["id"] + "   # dựng tình huống" + (", đặt namespace " + ns if ns else ""), "# … làm bài …",
                  "./lab ckad check " + e["id"] + "   # chấm", "./lab ckad reset " + e["id"] + "   # dọn", "```", "", "## Đề", "", e["task"].strip(), "",
                  "## Gợi ý", "", e["hint"].strip(), ""]
        if e.get("setup"):
            readme += ["## Tình huống được dựng sẵn (start chạy giúp bạn)", "", "```bash", e["setup"].strip(), "```", ""]
        write(os.path.join(d, "README.md"), "\n".join(readme))
        write(os.path.join(d, "SOLUTION.md"), "# Lời giải: " + e["title"] + "\n\n```bash\n" + e["sol"].strip() + "\n```\n")
        index.append("| `" + e["id"] + "` | " + dname.get(e["d"], e["d"]) + " | " + e["title"] + " | " + str(e["mins"]) + " | " + (ns or "–") + " |")
    write(os.path.join(base, "README.md"), "\n".join(index) + "\n")
    for f in ("setup.sh", "check.sh", "reset.sh"):
        for e in exercises:
            os.chmod(os.path.join(base, e["id"], f), 0o755)


def write(path, text):
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
