import os
import chardet

# Định nghĩa loại file cần chuyển
extensions = (_(".html"), _(".py"), _(".txt"))
excluded_dirs = {_("venv"), _("migrations"), _("node_modules"), _("__pycache__")}

def detect_encoding(filepath):
    with open(filepath, _("rb")) as f:
        raw_data = f.read()
    result = chardet.detect(raw_data)
    return result[_("encoding")]

def convert_to_utf8(filepath):
    try:
        original_encoding = detect_encoding(filepath)
        if not original_encoding or original_encoding.lower() == _("utf-8"):
            return  # Không cần chuyển

        with open(filepath, _("r"), encoding=original_encoding, errors=_("ignore")) as f:
            content = f.read()
        with open(filepath, _("w"), encoding=_("utf-8")) as f:
            f.write(content)
        print(f"✅ Converted: {filepath} ({original_encoding} → utf-8)")
    except Exception as e:
        print(f"⚠️ Error converting {filepath}: {e}")

for root, dirs, files in os.walk("."):
    dirs[:] = [d for d in dirs if d not in excluded_dirs]
    for file in files:
        if file.endswith(extensions):
            convert_to_utf8(os.path.join(root, file))
