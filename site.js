/* 全站脚本：自动标记当前导航，并显示新闻内容。 */

/* 根据当前页面文件名，给对应导航添加高亮效果。 */
const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach(link => {
  if (link.getAttribute("href") === currentPage) link.classList.add("active");
});

/* 把新闻对象变成可点击的新闻卡片。 */
function makeCard(news) {
  return `
    <article class="card">
      <div class="category">${news.category}</div>
      <a class="article-title" href="article.html?id=${encodeURIComponent(news.id)}">${news.title}</a>
      <p class="summary">${news.summary}</p>
    </article>`;
}

/* 首页：显示最新新闻和最新消息。 */
const homeCards = document.querySelector("#home-news");
if (homeCards) {
  const latest = NEWS.slice().reverse().slice(0, 4);
  homeCards.innerHTML = latest.length
    ? latest.map(makeCard).join("")
    : '<div class="empty">目前还没有发布新闻。添加新闻后，这里会自动显示。</div>';
}
const latestList = document.querySelector("#latest-news");
if (latestList) {
  const latest = NEWS.slice().reverse().slice(0, 5);
  latestList.innerHTML = latest.length
    ? latest.map(n => `<li><a href="article.html?id=${encodeURIComponent(n.id)}">${n.title}</a></li>`).join("")
    : '<li class="empty">暂无最新消息。</li>';
}

/* 栏目页：按页面上 data-category 指定的栏目筛选新闻。 */
document.querySelectorAll("[data-category]").forEach(container => {
  const category = container.dataset.category;
  const items = NEWS.filter(n => n.category === category).reverse();
  container.innerHTML = items.length
    ? items.map(makeCard).join("")
    : '<div class="empty">该栏目目前还没有发布新闻。</div>';
});

/* 新闻详情页：通过 article.html?id=新闻编号 找到对应新闻。 */
const articleTarget = document.querySelector("#article-detail");
if (articleTarget) {
  const id = new URLSearchParams(location.search).get("id");
  const news = NEWS.find(item => item.id === id);
  if (news) {
    articleTarget.innerHTML = `
      <div class="category">${news.category}</div>
      <h1>${news.title}</h1>
      <p class="summary">${news.summary}</p>
      <div class="article-content">${news.content}</div>`;
    document.title = `${news.title}｜UNCETV`;
  } else {
    articleTarget.innerHTML = `
      <h1>暂未找到这篇新闻</h1>
      <p class="summary">请检查新闻链接，或返回栏目页查看其他内容。</p>`;
  }
}
