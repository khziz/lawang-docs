"""
Hook MkDocs: menyuntikkan aset tampilan tanpa menyimpan file non-.md di docs/.

- assets/theme.css  -> disisipkan sebagai <style> sebelum </head>
- assets/sidebar.js -> disisipkan sebagai <script> sebelum </body>
- assets/images/*   -> disalin ke site_dir (dipakai theme.logo / favicon)
"""
import os
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")


def _read(name):
    with open(os.path.join(ASSETS, name), encoding="utf-8") as f:
        return f.read()


def on_post_page(output, page, config, **kwargs):
    css = _read("theme.css")
    js = _read("sidebar.js")

    style = "<style>\n" + css + "\n</style>\n"
    if "</head>" in output:
        output = output.replace("</head>", style + "</head>", 1)

    script = "<script>\n" + js + "\n</script>\n"
    if "</body>" in output:
        output = output.replace("</body>", script + "</body>", 1)

    return output


def on_post_build(config, **kwargs):
    source = os.path.join(ASSETS, "images")
    if not os.path.isdir(source):
        return

    target = os.path.join(config["site_dir"], "assets", "images")
    os.makedirs(target, exist_ok=True)
    for name in os.listdir(source):
        src = os.path.join(source, name)
        if os.path.isfile(src):
            shutil.copy2(src, os.path.join(target, name))
