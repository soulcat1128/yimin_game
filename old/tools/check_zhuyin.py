# 檢查遊戲顯示字串中,是否有字不在注音字典 ZY 裡(會漏注音)
import io, re, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

CJK = re.compile(r"[一-鿿]")
BOPO = re.compile(r"^[ㄅ-ㄯ˙ˊˇˋ]+$")  # 純注音的字串(字典的值)

def zy_keys(src):
    m = re.search(r"const ZY = \{(.*?)\};", src, re.S)
    body = m.group(1)
    return set(re.findall(r"([一-鿿])\s*:", body))

def display_strings(src):
    # 去掉 ZY 字典本體與註解,再取所有雙引號字串
    src = re.sub(r"const ZY = \{.*?\};", "", src, flags=re.S)
    src = re.sub(r"//[^\n]*", "", src)
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    strs = re.findall(r'"([^"\n]*)"', src)
    return [s for s in strs if CJK.search(s) and not BOPO.match(s)]

def check(js_path, extra_strings=()):
    src = open(js_path, encoding="utf-8").read()
    keys = zy_keys(src)
    missing = {}
    for s in list(display_strings(src)) + list(extra_strings):
        for ch in s:
            if CJK.match(ch) and ch not in keys:
                missing.setdefault(ch, s)
    print(f"{js_path}: dict={len(keys)} chars")
    if missing:
        for ch, s in sorted(missing.items()):
            print(f"  缺 [{ch}]  出自: {s}")
    else:
        print("  OK,沒有缺字")
    return missing

# lobby 的顯示字串還包含 index.html 的 data-z 屬性
html = open("index.html", encoding="utf-8").read()
dataz = re.findall(r'data-z="([^"]*)"', html)

bad = {}
bad.update(check("lobby.js", dataz))
bad.update(check("spring-ensemble/game.js"))
bad.update(check("weiqi/game.js"))
sys.exit(1 if bad else 0)
