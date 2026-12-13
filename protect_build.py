#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
国钰文化传媒 · 全站前端代码多维混淆加密打包器 (protect_build.py)
读取受服务端 403 保护的 src/ 目录源码：
  - src/index.source.html  -> 加密 DOM 结构并生成防扒生产级 index.html
  - src/styles.source.css  -> 剥离注释压缩并加密注入至生产头部，生成防窥探 styles.css
  - src/app.source.js      -> 24字节动态滚动密钥异或 + 24分片乱序编码生成 app.js
"""

import base64
import os
import random
import re
import secrets

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SRC_HTML_PATH = os.path.join(BASE_DIR, "src", "index.source.html")
SRC_CSS_PATH = os.path.join(BASE_DIR, "src", "styles.source.css")
SRC_JS_PATH = os.path.join(BASE_DIR, "src", "app.source.js")

OUT_HTML_PATH = os.path.join(BASE_DIR, "index.html")
OUT_CSS_PATH = os.path.join(BASE_DIR, "styles.css")
OUT_JS_PATH = os.path.join(BASE_DIR, "app.js")


def minify_css_safe(css_text: str) -> str:
    """安全剥离所有 CSS 注释与多余空白，保留后代伪类选择器空格与 calc() 运算符空格。"""
    no_comments = re.sub(r"/\*[\s\S]*?\*/", "", css_text)
    collapsed = re.sub(r"\s+", " ", no_comments)
    collapsed = re.sub(r"\s*([{};,])\s*", r"\1", collapsed)
    collapsed = re.sub(r":\s+", ":", collapsed)
    collapsed = collapsed.replace(";}", "}")
    return collapsed.strip()


def compact_html_safe(html_text: str) -> str:
    """剥离全部 HTML 注释与多余缩进，保留跨行属性间的单空格分隔。"""
    no_comments = re.sub(r"<!--[\s\S]*?-->", "", html_text)
    lines = [ln.strip() for ln in no_comments.splitlines() if ln.strip()]
    return " ".join(lines)


def build_encrypted_decoder_iife(plain_text: str, mount_action_js: str, guard_tag: str, num_chunks: int = 24) -> str:
    """
    使用独立 24 字节随机密钥 + 位置滚动混淆因子 ((i * 31) & 0xFF) 对 UTF-8 字节流加密，
    切分为 num_chunks 段 Base64 分片并随机乱序排列，生成自解码闭包装载器。
    """
    raw_bytes = plain_text.encode("utf-8")
    key = secrets.token_bytes(24)
    klen = len(key)
    xored = bytes(b ^ key[i % klen] ^ ((i * 31) & 0xFF) for i, b in enumerate(raw_bytes))
    b64_str = base64.b64encode(xored).decode("ascii")

    chunk_size = max(1, (len(b64_str) + num_chunks - 1) // num_chunks)
    chunks = [b64_str[i : i + chunk_size] for i in range(0, len(b64_str), chunk_size)]

    indices = list(range(len(chunks)))
    shuffled_pairs = list(zip(indices, chunks))
    random.shuffle(shuffled_pairs)

    shuffled_chunks = [pair[1] for pair in shuffled_pairs]
    restore_map = [0] * len(chunks)
    for shuf_idx, (orig_idx, _) in enumerate(shuffled_pairs):
        restore_map[orig_idx] = shuf_idx

    key_js = ",".join(str(b) for b in key)
    chunks_js = ",".join(f'"{c}"' for c in shuffled_chunks)
    map_js = ",".join(str(i) for i in restore_map)

    return (
        f"/*{guard_tag}*/"
        "!function(){"
        f"var _0xk=[{key_js}],_0xc=[{chunks_js}],_0xm=[{map_js}],_0xs='';"
        "for(var _0xi=0;_0xi<_0xm.length;_0xi++){_0xs+=_0xc[_0xm[_0xi]];}"
        "var _0xb=atob(_0xs),_0xl=_0xb.length,_0xu=new Uint8Array(_0xl),_0xkl=_0xk.length;"
        "for(var _0xj=0;_0xj<_0xl;_0xj++){_0xu[_0xj]=_0xb.charCodeAt(_0xj)^_0xk[_0xj%_0xkl]^((_0xj*31)&255);}"
        "var _0xd=new TextDecoder('utf-8').decode(_0xu);"
        f"{mount_action_js}"
        "}();"
    )


def build_all_protected_assets() -> None:
    # 1. 加密打包 app.js
    with open(SRC_JS_PATH, "r", encoding="utf-8") as f:
        js_source = f.read()

    js_bundle = (
        build_encrypted_decoder_iife(
            js_source,
            "(new Function(_0xd))();",
            "Protected by Guoyu JS Guard",
            num_chunks=24,
        )
        + "\n"
    )
    with open(OUT_JS_PATH, "w", encoding="utf-8") as f:
        f.write(js_bundle)

    # 2. 压缩并加密打包 CSS，对外 styles.css 仅输出防闪白黑金底色壳
    with open(SRC_CSS_PATH, "r", encoding="utf-8") as f:
        css_source = f.read()

    minified_css = minify_css_safe(css_source)
    css_guard_script = build_encrypted_decoder_iife(
        minified_css,
        "var _st=document.createElement('style');_st.setAttribute('data-gy-guard','1');_st.textContent=_0xd;document.head.appendChild(_st);",
        "Protected by Guoyu CSS Guard",
        num_chunks=24,
    )

    css_stub = "/*Protected by Guoyu Style Guard*/html,body{margin:0;background:#0a0908;color:#f6efe4;min-height:100%}\n"
    with open(OUT_CSS_PATH, "w", encoding="utf-8") as f:
        f.write(css_stub)

    # 3. 剥离注释并加密打包 index.html 的完整 DOM 结构
    with open(SRC_HTML_PATH, "r", encoding="utf-8") as f:
        html_source = f.read()

    head_match = re.search(r"<head[^>]*>([\s\S]*?)</head>", html_source, re.IGNORECASE)
    body_match = re.search(r"<body[^>]*>([\s\S]*?)</body>", html_source, re.IGNORECASE)
    if not head_match or not body_match:
        raise RuntimeError("Invalid HTML structure in src/index.source.html")

    head_inner = compact_html_safe(head_match.group(1))
    body_raw = body_match.group(1)
    # 移除末尾外部脚本引用，改由加密 DOM 同步挂载完成后执行
    body_without_app_script = re.sub(
        r'<script\s+src=["\']app\.js["\']\s*>\s*</script>',
        "",
        body_raw,
        flags=re.IGNORECASE,
    )
    compact_body_dom = compact_html_safe(body_without_app_script)

    dom_guard_script = build_encrypted_decoder_iife(
        compact_body_dom,
        "var _sc=document.currentScript;if(_sc){_sc.insertAdjacentHTML('beforebegin',_0xd);_sc.remove();}else{document.body.insertAdjacentHTML('afterbegin',_0xd);}",
        "Protected by Guoyu DOM Guard",
        num_chunks=24,
    )

    protected_html = (
        "<!DOCTYPE html>"
        '<html lang="zh-CN">'
        f"<head>{head_inner}<script>{css_guard_script}</script></head>"
        "<body>"
        "<noscript>请启用浏览器 JavaScript 以浏览陕西国钰演艺有限公司官方网站。</noscript>"
        f"<script>{dom_guard_script}</script>"
        '<script src="app.js"></script>'
        "</body></html>\n"
    )

    with open(OUT_HTML_PATH, "w", encoding="utf-8") as f:
        f.write(protected_html)

    print(f"[Guoyu Guard] JS  encrypted: {len(js_source.encode('utf-8'))}B -> app.js ({len(js_bundle)}B)")
    print(f"[Guoyu Guard] CSS encrypted: {len(css_source.encode('utf-8'))}B -> inline head guard + styles.css stub ({len(css_stub)}B)")
    print(f"[Guoyu Guard] DOM encrypted: {len(html_source.encode('utf-8'))}B -> index.html ({len(protected_html)}B)")


if __name__ == "__main__":
    build_all_protected_assets()
