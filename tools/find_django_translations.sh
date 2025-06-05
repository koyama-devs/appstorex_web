#!/bin/bash

echo "🔍 Tìm chuỗi dịch trong template Django..."

# Các thư mục cần bỏ qua
EXCLUDED_DIRS="--exclude-dir=venv --exclude-dir=migrations --exclude-dir=node_modules"

# Các file mở rộng muốn quét
FILE_TYPES="--include=*.html --include=*.txt"

# Biểu thức chính quy tìm {% trans "..." %}, {% translate "..." %}, {% blocktrans %}
PATTERN='{%\s*(trans|translate)\s+"[^"]+"|{%\s*blocktrans\s*%}'

# Thực hiện tìm kiếm
grep -rEn $PATTERN . $EXCLUDED_DIRS $FILE_TYPES

echo "✅ Hoàn tất."
