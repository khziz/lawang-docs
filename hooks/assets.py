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


def _inject(output):
    css = _read("theme.css")
    js = _read("sidebar.js")

    style = "<style>\n" + css + "\n</style>\n"
    if "</head>" in output and style not in output:
        output = output.replace("</head>", style + "</head>", 1)

    script = "<script>\n" + js + "\n</script>\n"
    if "</body>" in output and script not in output:
        output = output.replace("</body>", script + "</body>", 1)

    return output


def on_post_page(output, page, config, **kwargs):
    return _inject(output)


def on_post_build(config, **kwargs):
    source = os.path.join(ASSETS, "images")
    if os.path.isdir(source):
        target = os.path.join(config["site_dir"], "assets", "images")
        os.makedirs(target, exist_ok=True)
        for name in os.listdir(source):
            src = os.path.join(source, name)
            if os.path.isfile(src):
                shutil.copy2(src, os.path.join(target, name))

    # Halaman template statis seperti 404.html tidak melewati on_post_page,
    # jadi injeksi CSS/JS dilakukan di sini agar tampilannya tetap konsisten.
    path_404 = os.path.join(config["site_dir"], "404.html")
    if os.path.isfile(path_404):
        with open(path_404, encoding="utf-8") as f:
            html = f.read()
        injected = _inject(html)
        if injected != html:
            with open(path_404, "w", encoding="utf-8") as f:
                f.write(injected)
