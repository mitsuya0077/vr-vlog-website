# VR Vlog — Official Website

VR Vlogの公式案内サイトです。

- 撮影・ログ結合・動画編集・アバター選択の案内
- 無料機能とVR Vlog Proの提供条件、[特定商取引法に基づく表記](https://vrvlog.fun/commerce/)、サポート、プライバシーポリシー
- PC・タブレット・スマートフォンに対応
- [エクスポーター公式ページ](https://vrvlog.fun/exporter/)：VCC／ALCOMへの導入とVRM書き出しの案内
- [使い方の動画](https://vrvlog.fun/guide/)：エクスポーターの導入からアバターの読み込みまで

App Storeの[VR Vlog公式ページ](https://apps.apple.com/jp/app/vr-vlog/id6789953414)へ、トップページの公式バッジとナビゲーションから移動できます。

公開URL: <https://vrvlog.fun/>

アプリ本体のソースコードや認証情報は、この公開リポジトリには含まれません。

Repository: <https://github.com/mitsuya0077/vr-vlog-website>

This repository contains only the official website. It is separate from the
VR Vlog iOS application and the lilToon VRM exporter.

## Hosting

`https://vrvlog.fun/` and `https://www.vrvlog.fun/` are served by Cloudflare
Pages (project `vr-vlog-website`) through its Git integration. Every push to
`main` runs `npm run build:pages && python3 scripts/verify-localization.py`
with `NODE_VERSION=22` and publishes `out/`; preview deployments are off.
Cloudflare reads the generated `out/_redirects` as redirect rules, so that file
is not served itself. GitHub Pages is not used. The former
`https://mitsuya0077.github.io/vr-vlog-website/` URLs are forwarded to this site
by the legacy personal Pages repository (`mitsuya0077/mitsuya0077.github.io`).

## Exporter publication

`public/exporter/` is the generated official Exporter site and VPM listing.
The Exporter repository’s reviewed `Build VPM Listing` publication synchronizes
this subtree after canonical publication using a credential restricted to this
repository and the legacy personal Pages repository. Normal website builds
include the tracked subtree. Do not edit release-derived files here independently;
update the Exporter website source. The synchronization preserves concurrent
changes outside this subtree and verifies all three public JSON endpoints.

## VR Vlog for VRChat terms and privacy policy

`/vrchat/terms/` and `/vrchat/privacy/` show the VR Vlog for VRChat documents,
which are written in Google Docs. After updating either document, run
`python3 scripts/import-vrchat-legal.py` (Python 3.10+, network access to
docs.google.com) to regenerate `data/vrchat-legal-documents.json`, review the
diff, and publish it with the site. The script stops if the generated text does
not match the document's plain-text export.

## Web measurement and acquisition checks

The [website measurement plan](docs/web-measurement.md) defines website-only
metrics and the remaining Google setup. After `npm run build:pages`, run
`python3 scripts/verify-acquisition.py out` (Python 3.10+) to check canonical
URLs, store/test/guide/VPM routes, robots and sitemap without network access.
This check does not enable analytics or measure installations and app usage.
