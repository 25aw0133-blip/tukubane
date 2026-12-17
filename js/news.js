// WordPressサイトのURL（例: https://example.jp）を設定してください。
var WORDPRESS_SITE_URL = "http://localhost/wordpress-cms";

(function () {
	"use strict";

	var lists = [
		{ selector: ".news-list", rowClass: "news-row", more: ".btn-more", close: ".btn-close-news" },
		{ selector: ".sp-news-list", rowClass: "sp-news-row", more: ".sp-btn-more", close: ".sp-btn-close-news" }
	];
	var initialCount = 4;

	function setMessage(list, message, className) {
		var status = document.createElement("p");
		status.className = className;
		status.setAttribute("role", "status");
		status.textContent = message;
		list.replaceChildren(status);
	}

	function getPlainTitle(title) {
		var parser = new DOMParser();
		return parser.parseFromString(title || "", "text/html").body.textContent.trim();
	}

	function formatDate(value) {
		var match = /^([0-9]{4})-([0-9]{2})-([0-9]{2})/.exec(value || "");
		return match ? match[1] + "." + match[2] + "." + match[3] : "";
	}

	function createRow(post, index, rowClass) {
		var row = document.createElement("div");
		row.className = rowClass + (index >= initialCount ? " extra" : "");
		if (index === 0 && rowClass === "news-row") row.classList.add("first");

		var date = document.createElement("time");
		date.className = "news-date";
		date.dateTime = post.date || "";
		date.textContent = formatDate(post.date);
		row.appendChild(date);

		var link = document.createElement("a");
		link.className = "news-link";
		link.href = post.link;
		link.textContent = getPlainTitle(post.title && post.title.rendered);
		row.appendChild(link);
		return row;
	}

	function renderPosts(posts) {
		lists.forEach(function (config) {
			var list = document.querySelector(config.selector);
			if (!list) return;
			list.replaceChildren();
			var moreButton = document.querySelector(config.more);
			var closeButton = document.querySelector(config.close);

			if (!posts.length) {
				setMessage(list, "現在、お知らせはありません。", "news-empty");
				if (moreButton) moreButton.style.display = "none";
				if (closeButton) closeButton.style.display = "none";
				return;
			}

			posts.forEach(function (post, index) {
				list.appendChild(createRow(post, index, config.rowClass));
			});

			var hasMore = posts.length > initialCount;
			if (moreButton) moreButton.style.display = hasMore ? "" : "none";
			if (closeButton) closeButton.style.removeProperty("display");
		});
	}

	function renderError(message) {
		lists.forEach(function (config) {
			var list = document.querySelector(config.selector);
			if (list) setMessage(list, message, "news-empty");
			var moreButton = document.querySelector(config.more);
			var closeButton = document.querySelector(config.close);
			if (moreButton) moreButton.style.display = "none";
			if (closeButton) closeButton.style.display = "none";
		});
	}

	if (!WORDPRESS_SITE_URL.trim()) {
		renderError("お知らせを表示するには、js/news.jsにWordPressサイトのURLを設定してください。");
		return;
	}

	var siteUrl = WORDPRESS_SITE_URL.trim().replace(/\/+$/, "https://tukubane.ed.jp");
	var endpoint = siteUrl + "/wp-json/wp/v2/posts?per_page=9&_fields=date,link,title";

	fetch(endpoint, { headers: { Accept: "application/json" } })
		.then(function (response) {
			if (!response.ok) throw new Error("WordPress API returned " + response.status);
			return response.json();
		})
		.then(function (posts) {
			if (!Array.isArray(posts)) throw new Error("Unexpected WordPress API response");
			var validPosts = posts.filter(function (post) {
				return post && post.title && post.link && /^https?:\/\//i.test(post.link);
			});
			renderPosts(validPosts);
		})
		.catch(function (error) {
			console.error("お知らせの読み込みに失敗しました。", error);
			renderError("お知らせを読み込めませんでした。時間をおいて再度ご確認ください。");
		});
})();
