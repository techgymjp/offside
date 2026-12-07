# Guideline 5.6(Developer Code of Conduct)への返信メモ

App Store Connect の「App Review」への返信(Resolution Center)に、英語の文を貼る。
新しいビルドを選び直して再提出し、実機(iPhone)の画面録画を添付する。日本語訳は確認用。

## 返信(英語)

Hello App Review Team,

Thank you for your feedback. We reviewed the app bundle and found code that could reasonably look like hidden functionality, and we have removed it.

What we found
- Offside Trap is also available as a free web game. The app was built from the same source files, so the bundle contained code used only by the web version: a link to the Google Play store page, and code that kept that link hidden inside the app.
- The bundle also contained developer test functions used only for automated testing in a web browser (for example, jumping directly to a specific scene).
These were never reachable by users of the app, but we understand they could look like features hidden during review.

What we changed (build [ビルド番号])
- The iOS build now removes all web-only code at build time, including the store link, the code that hid it, and the developer test functions. Our build fails automatically if any of it remains.
- The app does not change its behavior based on date, region, device, or remote configuration. It has no server-side switches, and it loads no remote code. The app works the same during and after review.

The app contains only the game itself: the title screen, the How to Play and Offside Rules pages, gameplay, and results. Ads are shown through Google AdMob (banner, interstitial, and an optional rewarded video to replay a conceded play), with App Tracking Transparency.

We have attached a screen recording of the app running on an iPhone. Please let us know if anything else needs clarification.

Best regards,
TECH GYM

## 日本語訳(確認用)

審査ありがとうございます。アプリの中身を調べたところ、隠した機能に見えるおそれのあるコードが見つかったので、取り除きました。

見つかったもの
- オフサイドトラップは、無料の Web ゲームとしても公開しています。アプリは同じファイルから作っていたため、Web 版だけで使うコード(Google Play のページへのリンクと、それをアプリの中で隠すコード)が入っていました。
- 自動テストのためにブラウザでだけ使う開発用の関数(特定の場面へ直接移るなど)も入っていました。
どれもアプリの利用者が使えるものではありませんでしたが、審査中に隠した機能に見えることは理解しました。

変更したこと(ビルド [ビルド番号])
- iOS 版のビルドでは、Web 版だけのコード(ストアへのリンク、それを隠すコード、開発用の関数)をすべて取り除くようにしました。残っていたらビルドが自動で失敗します。
- アプリは、日付・地域・端末・リモートの設定で動きを変えません。サーバー側の切り替えもなく、外部のコードも読み込みません。審査中と審査後で同じように動きます。

アプリの中身はゲームだけです(タイトル画面、操作説明とオフサイドのルールのページ、プレー、結果)。広告は Google AdMob(バナー、全画面、失点したプレーをやり直すための任意のリワード動画)で、App Tracking Transparency に対応しています。

iPhone の実機で動かしている画面録画を添付します。

TECH GYM
