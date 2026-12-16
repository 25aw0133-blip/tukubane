// tukubane トップページ（プレーンJS）Figma 1218:2567
(function () {
  'use strict';

  // ---------- Slideshows: 4 slides, 3s interval (PC .hero / SP .sp-hero) ----------
  function initSlideshow(rootSel, slideSel, dotSel, pauseOnHover) {
    var root = document.querySelector(rootSel);
    if (!root) return;
    var slides = Array.prototype.slice.call(root.querySelectorAll(slideSel));
    var dots = Array.prototype.slice.call(root.querySelectorAll(dotSel));
    if (!slides.length) return;
    var active = 0;
    var timer = null;

    function show(i) {
      active = (i + slides.length) % slides.length;
      slides.forEach(function (sl, j) {
        sl.classList.toggle('active', j === active);
      });
      dots.forEach(function (d, j) {
        d.classList.toggle('active', j === active);
      });
    }

    function start() {
      stop();
      timer = setInterval(function () {
        show(active + 1);
      }, 3000);
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    dots.forEach(function (d, i) {
      d.addEventListener('click', function () {
        show(i);
        start();
      });
    });

    if (pauseOnHover) {
      root.addEventListener('mouseenter', stop);
      root.addEventListener('mouseleave', start);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });
    start();
  }

  initSlideshow('.hero', '.hero-slide', '.hero-dots button', false);
  initSlideshow('.sp-hero', '.sp-slide', '.sp-dots button', true);

  // ---------- FAQ accordion: click + to open with animation (Q and A shown), click - to close ----------
  var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));

  function close(item) {
    item.classList.remove('open');
    item.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
    item.querySelector('.faq-a').setAttribute('aria-hidden', 'true');
  }

  function open(item) {
    item.classList.add('open');
    item.querySelector('.faq-q').setAttribute('aria-expanded', 'true');
    item.querySelector('.faq-a').setAttribute('aria-hidden', 'false');
  }

  items.forEach(function (item) {
    item.querySelector('.faq-q').addEventListener('click', function () {
      if (item.classList.contains('open')) return;
      items.forEach(close);
      open(item);
    });
    item.querySelector('.faq-a .minus').addEventListener('click', function () {
      close(item);
    });
  });

  // ---------- To top ----------
  document.querySelectorAll('.to-top, .sp-totop').forEach(function (toTop) {
    toTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();

// 園での生活「1日の過ごし方」開閉（Figma 2095:538 展開バリアント）
(function () {
  var page = document.querySelector(".life-page");
  var btnOpen = document.getElementById("btnMoreRead");
  var btnClose = document.getElementById("btnCloseRead");
  var img1010 = document.getElementById("img1010");
  if (!page || !btnOpen || !btnClose) return;

  btnOpen.addEventListener("click", function () {
    page.classList.add("expanded");
    btnOpen.setAttribute("aria-expanded", "true");
    if (img1010) img1010.src = "../img/life-1011.png"; // 展開時はFigma展開バリアントの写真
  });

  btnClose.addEventListener("click", function () {
    page.classList.remove("expanded");
    btnOpen.setAttribute("aria-expanded", "false");
    if (img1010) img1010.src = "../img/life-1010.png";
    requestAnimationFrame(function () {
      window.scrollTo(0, 729);
    });
  });
})();

// トップページ「お知らせ」開閉（Figma 2672:499 Collapsed/Expanded）
(function () {
  var news = document.querySelector(".news");
  var btnMore = document.querySelector(".btn-more");
  var btnCloseNews = document.querySelector(".btn-close-news");
  if (!news || !btnMore || !btnCloseNews) return;

  btnMore.addEventListener("click", function () {
    news.classList.add("expanded");
    btnMore.setAttribute("aria-expanded", "true");
  });

  btnCloseNews.addEventListener("click", function () {
    news.classList.remove("expanded");
    btnMore.setAttribute("aria-expanded", "false");
    requestAnimationFrame(function () {
      news.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();

// 花をそよ風のように小さく揺らす（PCトップのヒーローと同じ揺れ）
(function () {
  function sway(selector, baseAngle) {
    var flowers = document.querySelectorAll(selector);
    if (!flowers.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var items = Array.prototype.map.call(flowers, function (el, i) {
      return {
        el: el,
        flip: el.classList.contains("right"),
        base: baseAngle(el),
        phase: i * 1.4,
        speed: 0.85 + i * 0.15
      };
    });

    function tick(t) {
      items.forEach(function (it) {
        var sec = t / 1000;
        var ang = it.base + Math.sin(sec * it.speed + it.phase) * 5.5;
        var lift = Math.sin(sec * it.speed * 0.9 + it.phase + 0.6) * 3;
        it.el.style.transform =
          (it.flip ? "scaleX(-1) " : "") +
          "rotate(" + ang.toFixed(2) + "deg) translateY(" + lift.toFixed(2) + "px)";
      });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  sway(".hero-flower", function () { return 0; });
  sway(".sp-about-branch", function (el) {
    return el.classList.contains("right") ? 15 : -15;
  });
  sway(".sp-life-branch", function (el) {
    return el.classList.contains("right") ? 15 : -15;
  });
  sway(".sp-life-hillbranch", function () { return 0; });
  sway(".sp-fac-branch", function () { return 0; });
  sway(".sp-adm-branch", function () { return 0; });
  sway(".sp-acc-branch", function () { return 0; });
})();

// スマートフォン用トップページ（Figma 571:156）
(function () {
  // 園での生活：1日の過ごし方「もっと読む」開閉
  var lifeBtn = document.getElementById("spLifeMoreBtn");
  var lifeMore = document.getElementById("spLifeMore");
  if (lifeBtn && lifeMore) {
    lifeBtn.addEventListener("click", function () {
      var open = lifeMore.classList.toggle("open");
      var day = document.querySelector(".sp-life-day");
      if (day) day.classList.toggle("open", open);
      lifeBtn.querySelector("span").textContent = open ? "閉じる" : "もっと読む";
      lifeBtn.classList.toggle("open", open);
      if (!open && day) {
        day.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // ハンバーガーメニュー
  var header = document.querySelector(".sp-header");
  var burger = document.querySelector(".sp-burger");
  if (header && burger) {
    var setMenu = function (open) {
      header.classList.toggle("nav-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("sp-menu-open", open);
    };
    burger.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"));
    });
    var navClose = header.querySelector(".sp-nav-close");
    if (navClose) {
      navClose.addEventListener("click", function () {
        setMenu(false);
      });
    }
    header.querySelectorAll(".sp-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        setMenu(false);
      });
    });
  }

  // お知らせ開閉（PC版と同じ開閉動作）
  var news = document.querySelector(".sp-news");
  var btnMore = document.querySelector(".sp-btn-more");
  var btnClose = document.querySelector(".sp-btn-close-news");
  if (news && btnMore && btnClose) {
    btnMore.addEventListener("click", function () {
      news.classList.add("expanded");
      btnMore.setAttribute("aria-expanded", "true");
    });
    btnClose.addEventListener("click", function () {
      news.classList.remove("expanded");
      btnMore.setAttribute("aria-expanded", "false");
      requestAnimationFrame(function () {
        news.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // FAQアコーディオン（1つだけ開く）
  var items = Array.prototype.slice.call(document.querySelectorAll(".sp-faq-item"));
  items.forEach(function (item) {
    var q = item.querySelector(".sp-faq-q");
    var a = item.querySelector(".sp-faq-a");
    if (!q || !a) return;
    // PC版と同じ：＋（質問）を押すと開き（開いている間は無反応）、答え内の−を押すと閉じる
    q.addEventListener("click", function () {
      if (item.classList.contains("open")) return;
      items.forEach(function (it) {
        it.classList.remove("open");
        it.querySelector(".sp-faq-a").hidden = true;
        it.querySelector(".sp-faq-q").setAttribute("aria-expanded", "false");
      });
      item.classList.add("open");
      a.hidden = false;
      q.setAttribute("aria-expanded", "true");
      // 開いた答えがリスト枠の下に隠れるため、枠内をスクロールして答え全体を見せる
      requestAnimationFrame(function () {
        a.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    });
    var minus = item.querySelector(".sp-faq-minus");
    if (minus) {
      minus.addEventListener("click", function () {
        item.classList.remove("open");
        a.hidden = true;
        q.setAttribute("aria-expanded", "false");
      });
    }
  });

  // ---------- Responsive: PC layout fits any window 481-1439px exactly ----------
  // PC pages are a fixed 1440px design. In a smaller computer/tablet window
  // the whole page is scaled down so it fits exactly (no cut-off sides).
  // Phones (<=480px) switch to the SP layout instead.
  function fitPC() {
    var w = window.innerWidth;
    if (w > 480 && w < 1440) {
      document.body.style.zoom = w / 1440;
    } else {
      document.body.style.zoom = "";
    }
  }
  window.addEventListener("resize", fitPC);
  fitPC();
})();

// ---------- お知らせをサーバー経由で microCMS から取得して表示 ----------
(function () {
  'use strict';

  var API_URL = "/api/news";

  var newsList = document.querySelector(".news-list, .sp-news-list");
  if (!newsList) return; // トップページ以外では何もしない

  function fmtDate(iso) {
    if (!iso) return "";
    // microCMSの日付はJSTの0時をUTCで返す（例：12月11日 → 12-10T15:00:00Z）ので、
    // そのまま日付部分を取ると1日前になる。JSTに直してから表示する。
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso).slice(0, 10).replace(/-/g, ".");
    var parts = new Intl.DateTimeFormat("ja-JP", {
      timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(d);
    var y, m, day;
    parts.forEach(function (pt) {
      if (pt.type === "year") y = pt.value;
      if (pt.type === "month") m = pt.value;
      if (pt.type === "day") day = pt.value;
    });
    return y + "." + m + "." + day;
  }

  function field(item, names) {
    for (var i = 0; i < names.length; i++) {
      var value = item[names[i]];
      if (value !== undefined && value !== null && value !== "") return value;
    }
    return "";
  }

  function displayValue(value) {
    if (Array.isArray(value)) return value.map(displayValue).filter(Boolean).join("、");
    if (value && typeof value === "object") return value.name || value.title || "";
    return value == null ? "" : String(value);
  }

  function normalizeItem(item) {
    var body = field(item, ["body", "content", "contents", "お知らせ内容"]);
    var images = normalizeImages(field(item, ["image", "images", "photo", "photos", "eyecatch", "thumbnail", "画像", "写真"]));
    if (typeof body === "string") {
      var bodyTemplate = document.createElement("template");
      bodyTemplate.innerHTML = body;
      var embeddedImages = Array.prototype.map.call(bodyTemplate.content.querySelectorAll("img"), function (img) {
        return { url: img.getAttribute("src"), alt: img.getAttribute("alt") || "" };
      });
      images = images.concat(normalizeImages(embeddedImages));
    }
    return {
      title: displayValue(field(item, ["title", "name", "タイトル", "お知らせタイトル"])),
      date: displayValue(field(item, ["date", "postedAt", "publishedAt", "createdAt", "投稿日"])),
      category: displayValue(field(item, ["category", "カテゴリー"])),
      body: body,
      images: images
    };
  }

  function normalizeImages(value) {
    var candidates = Array.isArray(value) ? value : [value];
    return candidates.map(function (image) {
      var source = typeof image === "string" ? image : image && (image.url || image.src);
      if (!source) return null;
      try {
        var url = new URL(source, window.location.href);
        if (url.protocol !== "https:" && url.origin !== window.location.origin) return null;
        return { url: url.href, alt: (image && (image.alt || image.name)) || "" };
      } catch (error) {
        return null;
      }
    }).filter(Boolean);
  }

  function safeBodyHtml(value) {
    var template = document.createElement("template");
    template.innerHTML = typeof value === "string" ? value : "";
    var allowed = { P: true, BR: true, STRONG: true, B: true, EM: true, I: true, UL: true, OL: true, LI: true, A: true };

    function clean(node) {
      if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent);
      if (node.nodeType !== Node.ELEMENT_NODE) return document.createDocumentFragment();
      if (!allowed[node.tagName]) {
        var plain = document.createDocumentFragment();
        Array.prototype.forEach.call(node.childNodes, function (child) { plain.appendChild(clean(child)); });
        return plain;
      }
      var element = document.createElement(node.tagName.toLowerCase());
      if (node.tagName === "A") {
        var href = node.getAttribute("href") || "";
        if (/^(https?:|mailto:)/i.test(href)) {
          element.setAttribute("href", href);
          element.setAttribute("rel", "noopener noreferrer");
          element.setAttribute("target", "_blank");
        }
      }
      Array.prototype.forEach.call(node.childNodes, function (child) { element.appendChild(clean(child)); });
      return element;
    }

    var output = document.createElement("div");
    Array.prototype.forEach.call(template.content.childNodes, function (node) { output.appendChild(clean(node)); });
    return output.innerHTML;
  }

  function showMessage(message) {
    [".news-row", ".sp-news-row"].forEach(function (selector) {
      var row = document.querySelector(selector);
      if (!row) return;
      row.textContent = message;
      row.classList.add("news-load-message");
    });
  }

  // 詳細モーダル（行を押すと本文が読める）
  var modal = null;
  function openModal(item) {
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "news-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = '<div class="news-modal-card">' +
        '<button type="button" class="news-modal-close" aria-label="閉じる">\u00d7</button>' +
        '<p class="news-modal-date"></p>' +
        '<h3 class="news-modal-title"></h3>' +
        '<div class="news-modal-body"></div>' +
        '<div class="news-modal-images"></div>' +
        '</div>';
      modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
      modal.querySelector(".news-modal-close").addEventListener("click", closeModal);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
      document.body.appendChild(modal);
    }
    modal.querySelector(".news-modal-date").textContent =
      fmtDate(item.date) + (item.category ? "　" + item.category : "");
    modal.querySelector(".news-modal-title").textContent = item.title || "";
    modal.querySelector(".news-modal-body").innerHTML = safeBodyHtml(item.body);
    var imageContainer = modal.querySelector(".news-modal-images");
    imageContainer.textContent = "";
    (item.images || []).forEach(function (image) {
      var img = document.createElement("img");
      img.src = image.url;
      img.alt = image.alt || item.title || "お知らせ画像";
      img.loading = "lazy";
      imageContainer.appendChild(img);
    });
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function fillRows(rowSel, items) {
    var rows = document.querySelectorAll(rowSel);
    Array.prototype.forEach.call(rows, function (row, i) {
      var item = items[i];
      if (!item) return;
      row.classList.add("filled");
      var date = document.createElement("span");
      date.className = "news-date";
      date.textContent = fmtDate(item.date);
      var title = document.createElement("span");
      title.className = "news-item-title";
      title.textContent = item.title || "";
      if (item.category) {
        var category = document.createElement("span");
        category.className = "news-category";
        category.textContent = item.category;
        row.appendChild(category);
      }
      row.appendChild(date);
      row.appendChild(title);
      if (item.title || item.body) row.addEventListener("click", function () { openModal(item); });
    });
  }

  fetch(API_URL)
    .then(function (res) {
      if (!res.ok) throw new Error("News API " + res.status);
      return res.json();
    })
    .then(function (data) {
      var items = ((data && data.contents) || []).map(normalizeItem);
      if (!items.length) {
        showMessage("現在、お知らせはありません。");
        document.querySelectorAll(".btn-more, .sp-btn-more").forEach(function (b) { b.style.display = "none"; });
        return;
      }
      fillRows(".news-row", items);
      fillRows(".sp-news-row", items);
      // 追加の行がないときは「もっと見る」を出さない
      if (items.length <= 4) {
        document.querySelectorAll(".btn-more, .sp-btn-more").forEach(function (b) {
          b.style.display = "none";
        });
      }
    })
    .catch(function (err) {
      console.warn("[news] microCMSの取得に失敗しました", err);
      showMessage("お知らせを読み込めませんでした。時間をおいて再度ご覧ください。");
    });
})();
