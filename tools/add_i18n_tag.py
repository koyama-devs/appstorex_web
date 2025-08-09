import os

# Các thư mục nên bỏ qua (thư viện bên thứ ba hoặc môi trường ảo)
SKIP_DIRS = ['venv', '.venv', 'env', 'site-packages', '__pycache__']

def should_add_i18n(content):
    return ('{% trans' in content or '{% blocktrans' in content) and '{% load i18n %}' not in content

def insert_i18n_tag(content):
    lines = content.split('\n')
    for i, line in enumerate(lines):
        if line.strip().startswith('{%') or line.strip().startswith('<!DOCTYPE') or line.strip().startswith('<html'):
            lines.insert(i, '{% load i18n %}')
            return '\n'.join(lines)
    # Nếu không tìm được vị trí, thêm đầu file
    return '{% load i18n %}\n' + content

def process_html_files(base_dir):
    modified_files = []
    for root, dirs, files in os.walk(base_dir):
        # Bỏ qua thư mục không mong muốn
        if any(skip in root for skip in SKIP_DIRS):
            continue
        for file in files:
            if file.endswith('.html'):
                path = os.path.join(root, file)
                try:
                    with open(path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    if should_add_i18n(content):
                        new_content = insert_i18n_tag(content)
                        with open(path, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        modified_files.append(path)
                except Exception as e:
                    print(f"Lỗi khi xử lý {path}: {e}")
    return modified_files

if __name__ == '__main__':
    # Quét thư mục cha của "tools"
    current_dir = os.path.dirname(os.path.abspath(__file__))
    base_project_dir = os.path.abspath(os.path.join(current_dir, '..'))
    modified = process_html_files(base_project_dir)
    print(f"Đã cập nhật {len(modified)} file:")
    for f in modified:
        print(f" - {f}")
