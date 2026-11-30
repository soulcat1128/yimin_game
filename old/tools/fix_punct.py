# 把夾在中文之間的半形標點換成全形,讓字距視覺一致
# 全形字元用 unicode escape 寫死,避免編輯器/編碼問題
import io, re, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

CJK = "一-鿿、。「」『』⋯"  # 中文、。「」『』⋯

RULES = [
    # : 前後都是中文才換(避免動到 物件key:"值" 的程式冒號)
    (re.compile(rf"(?<=[{CJK}]):(?=[{CJK}])"), "："),   # :
    (re.compile(rf"(?<=[{CJK}]),(?=[{CJK}])"), "，"),   # ,
    (re.compile(rf"(?<=[{CJK}])!"), "！"),              # !
    (re.compile(rf"(?<=[{CJK}])\?"), "？"),             # ?
]

for path in sys.argv[1:]:
    with open(path, encoding="utf-8") as f:
        src = f.read()
    out = src
    total = 0
    for pat, rep in RULES:
        out, n = pat.subn(rep, out)
        total += n
    if out != src:
        with open(path, "w", encoding="utf-8", newline="") as f:
            f.write(out)
    print(f"{path}: {total} replaced")
