import os
import re

# Các đuôi file cần tìm
valid_extensions = [_(".html"), _(".txt")]

# Regex cho {% trans "..." %}, {% translate "..." %}, {% blocktrans %}
pattern = re.compile(r'{%\s*(trans|translate)\s+"[^"]+"|{%\s*blocktrans\s*%}')

# Các thư mục cần bỏ qua
exclude_dirs = {_("venv"), _("migrations"), _("node_modules"), _("__pycache__")}

for root, dirs, files in os.walk("."):
    dirs[:] = [d for d in dirs if d not in exclude_dirs]
    for file in files:
        if any(file.endswith(ext) for ext in valid_extensions):
            path = os.path.join(root, file)
            try:
                with open(path, encoding=_("utf-8")) as f:
                    for i, line in enumerate(f, start=1):
                        if pattern.search(line):
                            print(f"{path}:{i}: {line.strip()}")
            except UnicodeDecodeError:
                # Nếu UTF-8 lỗi thì thử lại với encoding khác hoặc bỏ qua
                try:
                    with open(path, encoding=_("utf-16")) as f:
                        for i, line in enumerate(f, start=1):
                            if pattern.search(line):
                                print(f"{path}:{i}: {line.strip()}")
                except Exception as e:
                    print(f"⚠️ Bỏ qua file không đọc được: {path} ({e})")
