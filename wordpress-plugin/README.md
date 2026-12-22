# WordPress Instagram写真フィード

トップページのInstagram写真を、WordPress管理画面から更新できるようにする小さなプラグインです。

## WordPressへの設置

このXAMPP環境のWordPressにもプラグインファイルを配置済みです。WordPress管理画面の「プラグイン」から「つくばね幼稚園 Instagram写真」を有効化してください。

別のWordPress環境へ反映する場合は、このフォルダー `tukubane-instagram-feed` をそのWordPressの `wp-content/plugins/` にコピーし、管理画面から有効化します。

有効化後、管理画面に追加される「Instagram写真」から投稿を作成します。タイトルとアイキャッチ画像を設定して公開してください。日付が新しいものから最大4枚がトップページに表示され、デスクトップには先頭3枚、スマートフォンには最大4枚を表示します。

## サイトURL設定

フロントエンドは `js/news.js` の `WORDPRESS_SITE_URL` を共有して利用します。値はWordPressをインストールしたサイトのURL（例: `https://example.jp/wp`）にしてください。現在のお知らせ取得に使っている設定をそのまま使用します。

WordPressを別ドメインで運用する場合は、WordPress側のCORS設定でこのWebサイトからの公開REST API GETリクエストを許可してください。

## 既存写真について

WordPress APIに写真が登録されている場合にだけ表示を差し替えます。APIが利用できない場合や写真がない場合は、HTMLに設定されている既存写真をそのまま表示します。
