#!/usr/bin/env python3
"""Check a brand pack against the design system's contrast rules.

Usage:
    python3 tools/check_brand.py                      # the neutral pack
    python3 tools/check_brand.py path/to/brand.css    # any pack

Reads tokens.css, then the pack (later declarations win, as in the browser),
resolves var(), light-dark() and color-mix(in srgb, ...) for light and dark,
and prints the WCAG contrast of every text/background pair the system relies on.
Exits 1 if a required pair fails.
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
KIT = os.path.dirname(HERE)
NAMED = {"white": (255, 255, 255, 1.0), "black": (0, 0, 0, 1.0), "transparent": (0, 0, 0, 0.0)}


def load(path, decls):
    css = re.sub(r"/\*.*?\*/", "", open(path, encoding="utf-8").read(), flags=re.S)
    for name, value in re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", css):
        decls[name] = value.strip()


def split_args(s):
    out, depth, cur = [], 0, ""
    for ch in s:
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        if ch == "," and depth == 0:
            out.append(cur.strip())
            cur = ""
        else:
            cur += ch
    out.append(cur.strip())
    return out


def inner(s, fn):
    assert s.startswith(fn + "(") and s.endswith(")"), s
    return s[len(fn) + 1:-1]


def color(expr, decls, mode, depth=0):
    """Resolve a CSS colour expression to (r, g, b, a)."""
    if depth > 40:
        raise ValueError("var() loop near " + expr)
    e = expr.strip()
    if e.startswith("var("):
        args = split_args(inner(e, "var"))
        name = args[0]
        if name in decls:
            return color(decls[name], decls, mode, depth + 1)
        if len(args) > 1:
            return color(",".join(args[1:]), decls, mode, depth + 1)
        raise KeyError(name + " is not defined")
    if e.startswith("light-dark("):
        a, b = split_args(inner(e, "light-dark"))
        return color(a if mode == "light" else b, decls, mode, depth + 1)
    if e.startswith("color-mix("):
        args = split_args(inner(e, "color-mix"))
        parts = []
        for a in args[1:]:
            m = re.match(r"^(.*?)(?:\s+([\d.]+)%)?$", a.strip(), flags=re.S)
            parts.append((color(m.group(1), decls, mode, depth + 1), float(m.group(2)) / 100 if m.group(2) else None))
        (c1, p1), (c2, p2) = parts
        if p1 is None and p2 is None:
            p1 = p2 = 0.5
        elif p1 is None:
            p1 = 1 - p2
        elif p2 is None:
            p2 = 1 - p1
        alpha = c1[3] * p1 + c2[3] * p2
        if alpha == 0:
            return (0, 0, 0, 0.0)
        rgb = tuple((c1[i] * c1[3] * p1 + c2[i] * c2[3] * p2) / alpha for i in range(3))
        return (*rgb, alpha)
    if e.startswith("#"):
        h = e[1:]
        if len(h) == 3:
            h = "".join(c * 2 for c in h)
        return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 1.0)
    if e.startswith("rgb"):
        n = [float(x) for x in re.findall(r"[\d.]+", e)]
        return (n[0], n[1], n[2], n[3] if len(n) > 3 else 1.0)
    if e in NAMED:
        return NAMED[e]
    raise ValueError("cannot read colour: " + e)


def over(fg, bg):
    a = fg[3]
    return tuple(fg[i] * a + bg[i] * (1 - a) for i in range(3)) + (1.0,)


def lum(c):
    def f(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2])


def ratio(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)


def hexs(c):
    return "#%02X%02X%02X" % tuple(round(x) for x in c[:3])


# (foreground, background, minimum ratio, what it is)
PAIRS = [
    ("--ink", "--bg", 4.5, "primary text on the page"),
    ("--ink-2", "--surface", 4.5, "body text on a card"),
    ("--muted", "--surface", 4.5, "secondary text on a card"),
    ("--muted", "--sunk", 4.5, "secondary text on an inset"),
    ("--faint", "--surface", 4.5, "meta text on a card"),
    ("--faint", "--sunk", 4.5, "meta text on an inset"),
    ("--on-accent", "--accent", 4.5, "primary button label"),
    ("--on-accent", "--accent-hover", 4.5, "primary button label, hover (light theme)"),
    ("--accent-text", "--surface", 4.5, "link on a card"),
    ("--accent-text", "--bg", 4.5, "link on the page"),
    ("--accent-text", "--accent-soft", 4.5, "selected nav item or row"),
    ("--info", "--info-bg", 4.5, "info chip"),
    ("--good", "--good-bg", 4.5, "success chip"),
    ("--warn", "--warn-bg", 4.5, "warning chip"),
    ("--danger", "--danger-bg", 4.5, "danger chip"),
    ("--on-danger", "--danger", 4.5, "delete button label (light theme)"),
    ("--on-ink", "--ink-fill", 4.5, "tooltip text"),
    ("--accent", "--surface", 3.0, "accent as a mark: checked box, focus, selected underline"),
    ("--c1", "--surface", 3.0, "first chart series"),
]
# Pairs that only apply in one theme.
ONLY = {"primary button label, hover (light theme)": "light", "delete button label (light theme)": "light"}


def main():
    pack = sys.argv[1] if len(sys.argv) > 1 else os.path.join(KIT, "brand", "packs", "neutral", "brand.css")
    decls = {}
    load(os.path.join(KIT, "tokens.css"), decls)
    load(pack, decls)
    print("Pack:", pack)
    failed = 0
    for mode in ("light", "dark"):
        surface = color("var(--surface)", decls, mode)
        print("\n%s theme   accent %s   link %s   soft %s" % (
            mode.upper(), hexs(over(color("var(--accent)", decls, mode), surface)),
            hexs(over(color("var(--accent-text)", decls, mode), surface)),
            hexs(over(color("var(--accent-soft)", decls, mode), surface))))
        for fg, bg, need, what in PAIRS:
            if ONLY.get(what, mode) != mode:
                continue
            b = over(color("var(%s)" % bg, decls, mode), surface)
            f = over(color("var(%s)" % fg, decls, mode), b)
            r = ratio(f, b)
            ok = r >= need
            failed += 0 if ok else 1
            print("  %s %5.2f (needs %.1f)  %-15s on %-15s %s" % ("ok  " if ok else "FAIL", r, need, fg, bg, what))
    print("\n%s" % ("All pairs pass." if not failed else "%d pair(s) fail. Adjust the pack (see the optional overrides in brand.css)." % failed))
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
