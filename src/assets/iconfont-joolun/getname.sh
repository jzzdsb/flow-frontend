#!/bin/bash
# 获取 iconfont 文件中的类名
# 指定 CSS 文件路径
css_file="iconfont.css"

# 使用正则表达式匹配类名
class_names=$(grep -o '\.[[:alnum:]_-]\+' "$css_file")

# 创建 JSON 数组
json_array="["
for class_name in $class_names; do
  json_array+="\"$class_name\","
done

# 移除最后一个逗号
json_array="${json_array%,}"

# 完成 JSON 数组
json_array+="]"

# 保存为 JSON 文件
output_file="output.json"
echo "$json_array" > "$output_file"

echo "类名已保存到 $output_file 文件中！"
