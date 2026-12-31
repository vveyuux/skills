#!/usr/bin/env python3
"""Puts the local styles and scripts of a page into the page, so it is one file that works by itself.

    python3 one-file.py src/index.html index.html

Takes `<link rel="stylesheet" href="hifi.css">` and `import { dots } from './hifi.js'` in a module script. What is imported
goes into a function of its own, so its names never clash with those of the page. Links to other sites stay as they are.
"""
import re
import sys
from pathlib import Path


def one_file(page: Path) -> str:
    def near(name):
        return (page.parent / name).read_text(encoding='utf-8')

    def style(match):
        href = re.search(r'href="([^"]+)"', match[0])
        if 'stylesheet' not in match[0] or not href or re.match(r'(https?:)?//', href[1]):
            return match[0]
        return f'<style>\n{near(href[1])}</style>'

    def script(match):
        code = near(match[2])
        names = re.findall(r'^export (?:async )?(?:function|const|let|class) (\w+)', code, re.M)
        code = re.sub(r'^export ', '', code, flags=re.M).replace('</script', '<\\/script')
        wanted = match[1].replace(' as ', ': ')
        return f'const {wanted} = (() => {{\n{code}\nreturn {{ {", ".join(names)} }}\n}})();'

    html = page.read_text(encoding='utf-8')
    html = re.sub(r'<link\b[^>]*>', style, html)
    return re.sub(r"import (\{[^}]*\}) from ['\"](\.[^'\"]+)['\"];?", script, html)


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    made = one_file(Path(sys.argv[1]))
    Path(sys.argv[2]).write_text(made, encoding='utf-8')
    print(f'{sys.argv[2]}: {len(made.encode()) // 1024} KB')
