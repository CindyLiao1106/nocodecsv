#!/usr/bin/env python3
"""verify_payment_entity_terms.py —— 收款主体一致性闸门(确定性,可复跑)

背景(2026-09-24 夜班 N34):
    客户在 PayPal 托管结账页看到的商户是海口美兰泉鑫商贸行(merchant MQXBBY26QXAUS),
    而 nocodecsv.com 的 Terms/Privacy 全文没有任何运营主体名称 —— 主体信息缺失。
    台账 U10 要「写明收款主体」。改完条款后,靠肉眼比 HTML 不可靠 → 本闸门替代肉眼。

判据(全部为"必须存在/必须不存在"型,可反向测试):
    A. terms / privacy 都必须出现运营主体名(中文法定名 + 英文译名)
    B. 两份都必须明确写出 merchant of record / 收款主体语义
    C. privacy 里【不许】出现已废弃的支付方 Lemon Squeezy
    D. terms 里必须出现 refund 承诺(7 days)+ 退款路径
    E. 节编号连续(terms 1..13 / privacy 1..8)且不跳号不重号

用法:
    /opt/data/cadenv/bin/python3 scripts/verify_payment_entity_terms.py            # 查源码
    /opt/data/cadenv/bin/python3 scripts/verify_payment_entity_terms.py --live     # 查线上
    /opt/data/cadenv/bin/python3 scripts/verify_payment_entity_terms.py --reverse-test

退出码:0 = 全部通过;1 = 有未通过项(逐条点名)
"""
from __future__ import annotations

import re
import subprocess
import sys
import urllib.request

ENTITY_CN = "海口美兰泉鑫商贸行"
ENTITY_EN = "Haikou Meilan Quanxin Trading Firm"
DEPRECATED = ["Lemon Squeezy"]

SRC = "src/app"
LIVE = {"terms": "https://nocodecsv.com/terms", "privacy": "https://nocodecsv.com/privacy"}


def read_src(name: str) -> str:
    with open(f"{SRC}/{name}/page.tsx", encoding="utf-8") as fh:
        return fh.read()


def read_live(name: str) -> str:
    req = urllib.request.Request(LIVE[name], headers={"User-Agent": "Mozilla/5.0 (verify)"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        raw = resp.read().decode("utf-8", "ignore")
    # 去掉 script/style,再剥标签,得到可见文本
    raw = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", raw, flags=re.S | re.I)
    return re.sub(r"<[^>]+>", " ", raw)


def visible(text: str) -> str:
    """源码 → 可见文本(剥标签;保留 JSX 里的纯文本)"""
    t = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", text, flags=re.S | re.I)
    t = re.sub(r"<[^>]+>", " ", t)
    return re.sub(r"\s+", " ", t)


def h2_numbers(text: str) -> list[int]:
    nums = [int(n) for n in re.findall(r"<h2>\s*(\d+)\.", text)]
    return nums


def check(label: str, ok: bool, detail: str, failures: list[str]) -> None:
    print(f"  {'✅' if ok else '❌'} {label}" + (f" — {detail}" if detail else ""))
    if not ok:
        failures.append(f"{label}: {detail}")


def run(getter) -> int:
    failures: list[str] = []
    terms_raw, privacy_raw = getter("terms"), getter("privacy")
    terms, privacy = visible(terms_raw), visible(privacy_raw)

    print("\nA. 运营主体名必须出现(两份都要)")
    for name, txt in (("terms", terms), ("privacy", privacy)):
        check(f"{name} 含中文法定名「{ENTITY_CN}」", ENTITY_CN in txt, "", failures)
        check(f"{name} 含英文译名", ENTITY_EN in txt, "", failures)

    print("\nB. 必须明确『收款主体』语义"+ "")
    for name, txt in (("terms", terms), ("privacy", privacy)):
        check(
            f"{name} 说明 merchant of record / 收款主体",
            re.search(r"merchant of record|seller of record", txt, re.I) is not None,
            "",
            failures,
        )
    check(
        "terms 说明客户看到的收款方可能是本主体",
        re.search(r"appears on your payment receipt|name is what appears", terms, re.I) is not None,
        "",
        failures,
    )

    print("\nC. 不许出现已废弃的支付方")
    for dep in DEPRECATED:
        check(f"privacy 不含「{dep}」", dep not in privacy, f"命中 {privacy.count(dep)} 次", failures)
        check(f"terms 不含「{dep}」", dep not in terms, f"命中 {terms.count(dep)} 次", failures)

    print("\nD. 退款承诺必须写明")
    check("terms 含 7 天退款", re.search(r"7 days", terms) is not None, "", failures)
    check(
        "terms 说明退款路径(同 PayPal 账户退回)",
        re.search(r"same\s+PayPal account", terms, re.I) is not None,
        "",
        failures,
    )
    check(
        "terms 说明取消与退款的区别(消掉 no partial refunds 的误读)",
        re.search(r"does not by itself refund", terms, re.I) is not None,
        "",
        failures,
    )

    print("\nE. 节编号连续(不跳号、不重号)")
    for name, raw in (("terms", terms_raw), ("privacy", privacy_raw)):
        nums = h2_numbers(raw)
        ok = bool(nums) and nums == list(range(1, len(nums) + 1))
        check(f"{name} 节编号 1..{len(nums) or '?'}", ok, f"实测 {nums}", failures)

    print("\nF. 交叉一致性(收款主体必须同时出现在两份文件里,不能只改一份)")
    check(
        "terms 与 privacy 提到的主体名一致",
        ENTITY_CN in terms and ENTITY_CN in privacy,
        "",
        failures,
    )

    print()
    if failures:
        print(f"❌ 闸门未通过:{len(failures)} 项")
        for f in failures:
            print(f"   · {f}")
        return 1
    print("✅ 闸门通过:收款主体一致性 6 组断言全部满足")
    return 0


def reverse_test() -> int:
    """反向测试:注入已知坏例,闸门必须报错(证明判据不是空转)"""
    print("=== 反向测试:注入坏例,闸门必须 exit 1 ===")
    import os
    import tempfile
    import shutil

    tmp = tempfile.mkdtemp(prefix="n34_reverse_")
    try:
        shutil.copytree(SRC, f"{tmp}/src/app")
        os.chdir(tmp)
        bad = {
            "terms": read_src("terms").replace(ENTITY_CN, "REDACTED FIRM"),
            "privacy": read_src("privacy").replace(ENTITY_CN, "REDACTED FIRM").replace(
                "<strong>PayPal</strong>", "<strong>PayPal / Lemon Squeezy</strong>"
            ),
        }
        for name, text in bad.items():
            with open(f"{tmp}/src/app/{name}/page.tsx", "w", encoding="utf-8") as fh:
                fh.write(text)
        rc = run(read_src)
        print(f"\n反向测试:坏例下的退出码 = {rc}  {'✅ 期望 1' if rc == 1 else '❌ 必须为 1,判据空转!'}")
        return 0 if rc == 1 else 1
    finally:
        os.chdir("/opt/data/cad_work/nocodecsv_workspace")
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    if "--reverse-test" in sys.argv or "--reversetest" in sys.argv:
        sys.exit(reverse_test())
    if "--live" in sys.argv:
        print("=== 线上实测(nocodecsv.com)===")
        sys.exit(run(read_live))
    print("=== 源码判定(nocodecsv_workspace)===")
    sys.exit(run(read_src))
