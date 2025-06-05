import os
import re

# File extensions to process
HTML_EXT = [_(".html")]
PYTHON_EXT = [_(".py")]
TEXT_EXT = [_(".txt"), _(".js")]

# Patterns to find plain text in HTML (between tags)
HTML_TEXT_PATTERN = re.compile(r'(?<=>)([^<>{}%]+)(?=<)', re.UNICODE)

# Detect hardcoded strings in Python (simple heuristic: only double-quoted text)
PY_TEXT_PATTERN = re.compile(r'(?<!_|\w)(["\'])([^\n\r]*?[a-zA-Z][^\n\r]*?)\1')

# Ignore translation markers
IGNORE_IF_CONTAINS = ['{% trans', '{% blocktrans', 'gettext(', '_(']

def process_html_content(content):
    def replace_func(match):
        text = match.group(0).strip()
        if not text or any(marker in text for marker in IGNORE_IF_CONTAINS):
            return match.group(0)
        return '{% trans "' + text + '" %}'

    return HTML_TEXT_PATTERN.sub(replace_func, content)

def process_py_content(content):
    def replace_func(match):
        quote, text = match.groups()
        if any(marker in text for marker in IGNORE_IF_CONTAINS):
            return match.group(0)
        return f'_(_("{text}"))'
    
    return PY_TEXT_PATTERN.sub(replace_func, content)

def should_process_file(path):
    # Không xử lý manage.py, wsgi.py, asgi.py, settings.py, v.v...
    filename = os.path.basename(path)
    ignore_files = ['manage.py', 'wsgi.py', 'asgi.py', 'settings.py']
    if filename in ignore_files:
        return False
    
    # Ví dụ: chỉ xử lý file trong app folder, vd AppStoreX/
    # Nếu không muốn giới hạn, bỏ phần này
    if 'AppStoreX' not in path:
        return False

    return True

def process_file(path):
    if not should_process_file(path):
        return

    _, ext = os.path.splitext(path)
    with open(path, _("r"), encoding=_("utf-8")) as f:
        content = f.read()

    original = content

    if ext in HTML_EXT:
        content = process_html_content(content)
    elif ext in PYTHON_EXT + TEXT_EXT:
        content = process_py_content(content)

    if content != original:
        print(f"[✔] Modified: {path}")
        with open(path, _("w"), encoding=_("utf-8")) as f:
            f.write(content)

def scan_and_process(root_dir):
    for subdir, _, files in os.walk(root_dir):
        for file in files:
            if file.endswith(tuple(HTML_EXT + PYTHON_EXT + TEXT_EXT)):
                full_path = os.path.join(subdir, file)
                process_file(full_path)

# --- RUN TOOL ---
if __name__ == _("__main__"):
    print(_("Scanning and inserting translation markers..."))
    scan_and_process('./')  # You can change this to specific folder
    print(_("✅ Done. Now run: django-admin makemessages -l ja"))
