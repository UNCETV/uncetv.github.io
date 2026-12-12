UNCETV 网站文件说明

上传本文件夹内的全部文件到 GitHub 仓库根目录。

文件：
- index.html：首页
- government.html：政府要闻
- society.html：社会新闻
- world.html：国际新闻
- announcements.html：公告（对应“政府公告”类别）
- about.html：关于 UNCETV
- article.html：新闻详情页模板
- style.css：全站外观
- articles.js：新闻资料库；以后添加新闻主要修改这里
- site.js：负责显示新闻、栏目筛选和详情页载入

如何添加新闻：
1. 打开 articles.js。
2. 找到 const NEWS = [ ... ]。
3. 在数组中添加一个新闻对象，示例格式如下：

{
  id: "first-report",
  category: "政府要闻",
  title: "新闻标题",
  summary: "新闻摘要",
  content: `新闻正文第一段。

新闻正文第二段。`
}

4. 多条新闻之间用英文逗号分隔。
5. id 不能重复；category 请使用：
   政府要闻、社会新闻、国际新闻、专题报道、政府公告、媒体发布
6. 保存并上传后，网站首页和对应栏目页会自动更新。

注意：
- 不要删除文件之间的相对路径关系。
- GitHub Pages 仓库根目录必须包含 index.html。
- 本项目不包含新闻日期字段，也不会显示日期。
