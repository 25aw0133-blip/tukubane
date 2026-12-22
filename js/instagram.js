// Instagram写真はWordPressの「Instagram写真」投稿から取得します。
(function () {
  "use strict";

  var desktopGallery = document.querySelector(".insta-photos");
  var mobileGallery = document.querySelector(".sp-insta-photos");
  if (!desktopGallery && !mobileGallery) return;

  var configuredUrl = typeof WORDPRESS_SITE_URL === "string" ? WORDPRESS_SITE_URL.trim() : "";
  if (!configuredUrl) {
    console.warn("Instagram写真: WordPressサイトURLが設定されていません。現在の写真を表示します。");
    return;
  }

  var siteUrl = configuredUrl.replace(/\/+$/, "");
  var endpoint = siteUrl + "/?rest_route=/wp/v2/tukubane-instagram&per_page=4&orderby=date&order=desc&_embed=1";

  function getPhoto(post) {
    var media = post && post._embedded && post._embedded["wp:featuredmedia"];
    var image = media && media[0];
    var source = image && image.source_url;
    if (!source || !/^https?:\/\//i.test(source)) return null;

    return {
      src: source,
      alt: (image.alt_text || "").trim() || getTitle(post)
    };
  }

  function getTitle(post) {
    var title = post && post.title && post.title.rendered;
    if (!title) return "つくばね幼稚園のInstagram写真";
    var parser = new DOMParser();
    return parser.parseFromString(title, "text/html").body.textContent.trim() || "つくばね幼稚園のInstagram写真";
  }

  function createImage(photo, index, mobile) {
    var image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    if (!mobile) image.className = index === 1 ? "r21" : "r30";
    return image;
  }

  fetch(endpoint, { headers: { Accept: "application/json" } })
    .then(function (response) {
      if (!response.ok) throw new Error("WordPress API returned " + response.status);
      return response.json();
    })
    .then(function (posts) {
      if (!Array.isArray(posts)) throw new Error("Unexpected WordPress API response");
      var photos = posts.map(getPhoto).filter(Boolean).slice(0, 4);
      // APIに写真が登録されていない場合や取得に失敗した場合は、既存写真を残します。
      if (!photos.length) return;

      if (desktopGallery) {
        desktopGallery.replaceChildren();
        photos.slice(0, 3).forEach(function (photo, index) {
          desktopGallery.appendChild(createImage(photo, index, false));
        });
      }
      if (mobileGallery) {
        mobileGallery.replaceChildren();
        photos.forEach(function (photo, index) {
          mobileGallery.appendChild(createImage(photo, index, true));
        });
      }
    })
    .catch(function (error) {
      // WordPressが一時的に利用できなくても、HTML内の既存写真を表示します。
      console.warn("Instagram写真をWordPressから取得できませんでした。現在の写真を表示します。", error);
    });
})();
