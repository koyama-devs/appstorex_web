import os
import re

# Chỉ xử lý file .html
HTML_EXT = [".html"]

# Pattern tìm text giữa các thẻ HTML
HTML_TEXT_PATTERN = re.compile(r'(?<=>)([^<>{}%]+)(?=<)', re.UNICODE)

# Bỏ qua những đoạn đã được dịch hoặc đánh dấu dịch
IGNORE_IF_CONTAINS = ['{% trans', '{% blocktrans', 'gettext(', '_(']

def process_html_content(content):
    def replace_func(match):
        text = match.group(0).strip()
        if not text:
            return match.group(0)
        # Bỏ qua nếu đã có dấu hiệu dịch rồi
        if any(marker in text for marker in IGNORE_IF_CONTAINS):
            return match.group(0)
        return '{% trans "' + text + '" %}'
    return HTML_TEXT_PATTERN.sub(replace_func, content)

def should_process_file(path):
    filename = os.path.basename(path)
    ignore_files = ['manage.py', 'wsgi.py', 'asgi.py', 'settings.py']
    if filename in ignore_files:
        return False
    # Ví dụ bạn có thể thêm điều kiện nếu muốn
    return True

def process_file(path):
    if not should_process_file(path):
        return

    _, ext = os.path.splitext(path)
    if ext not in HTML_EXT:
        return

    try:
        with open(path, "r", encoding="utf-8") as f:
            content = f.read()
    except UnicodeDecodeError:
        # Bỏ qua file không đọc được utf-8
        return

    original = content
    content = process_html_content(content)

    if content != original:
        print(f"[✔] Modified: {path}")
        with open(path, "w", encoding="utf-8") as f:
            f.write(content)

def scan_and_process(root_dir):
    for subdir, _, files in os.walk(root_dir):
        for file in files:
            full_path = os.path.join(subdir, file)
            process_file(full_path)

if __name__ == "__main__":
    print("Start scanning for .html files and inserting translation markers...")
    scan_and_process("../")  # Đường dẫn đến thư mục gốc dự án của bạn
    print("Done.")
