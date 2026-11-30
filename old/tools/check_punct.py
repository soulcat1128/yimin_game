import io, re, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

for p in ["lobby.js", "spring-ensemble/game.js", "weiqi/game.js"]:
    s = open(p, encoding="utf-8").read()
    half_bang = re.findall(r"[一-鿿]!", s)
    full_bang = re.findall(r"[一-鿿]！", s)
    half_comma = re.findall(r"[一-鿿],", s)
    full_comma = re.findall(r"[一-鿿]，", s)
    half_colon_cjk = re.findall(r"[一-鿿]:[一-鿿「]", s)
    half_q = re.findall(r"[一-鿿]\?", s)
    print(p)
    print("  half ! :", len(half_bang), half_bang[:5])
    print("  full ! :", len(full_bang))
    print("  half , :", len(half_comma), half_comma[:5])
    print("  full , :", len(full_comma))
    print("  half ? :", len(half_q), half_q)
    print("  half : (cjk:cjk):", len(half_colon_cjk), half_colon_cjk[:5])
