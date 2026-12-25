# CLAUDE.md

## GitHub の接続(プッシュできないとき)

ユーザーから「プッシュするための認証ページ」「接続認証の URL」などを聞かれたら、毎回次の 2 つをそのまま案内する。

- GitHub アカウントの接続・再接続: https://claude.ai/connect-github
- Claude GitHub App のインストール(リポジトリに App が入っていないとき。組織のオーナー権限が必要なことがある): https://github.com/apps/claude/installations/select_target

## このリポジトリ

- ゲーム名は「オフサイドトラップ」(英語: Offside Trap)。リポジトリ名は offside。ビルド不要のブラウザゲーム。`index.html` を開けば動く。質感・構成は techgymjp/corner-kick と同じ
- テスト用フックは `window.Offside`(README の「ファイル」を参照)。ブラウザ版だけに入れ、アプリ用のビルドでは web-only の目印で取り除く(iOS の Guideline 5.6 対策)
- Web 版は GitHub Pages: https://techgymjp.github.io/offside/ (`.github/workflows/pages.yml`)。シェアボタンで共有する URL もこれ(`game.js` の `SHARE_URL`)。共有文(`share.text`)には全言語で `#techgym` を入れる
- 前に使っていた Vercel(`vercel.json`)のプロジェクトは消さない。Google Play・AdMob に登録した URL(ウェブサイト・プライバシーポリシー・app-ads.txt)が Vercel を指していることがあるため
- JS・CSS(`lang/*.js` を含む)を変えたら、`index.html` の読み込みの `?v=番号` を 1 つ上げる(ブラウザに古いファイルが残って、変更が反映されないのを防ぐ)

## 画面の作り(必ず守る)

- トップページ(タイトル画面)とは別に、操作説明の画面を用意する。トップページには細かい説明文を並べない(スマホでは文字が小さくなって読めない)
- トップページは、題名・キャッチコピー・ベスト記録・「タップでキックオフ」などを大きな文字で出し、下に「操作説明」(と「ルール」)のボタンを置く
- 操作説明の画面は大きな文字で書き、見出しの横に「プレイする」「タイトルに戻る」を置く(スクロールしなくても押せるように)
- このゲームでは、操作説明は `#howto`、オフサイドのルールは `#rules`(どちらも `index.html` の `.page`)
- Android アプリでは、操作説明の画面にもバナー広告を出し、そこから「タイトルに戻る」ときと「プレイする」ときは全画面広告を出す

## 多言語対応(必ず守る)

ゲームは 15 言語に対応している: ja・en・es(中南米)・pt(ブラジル)・de・fr・it・ko・zh-TW(繁体字)・id・ru・vi・tr・th・ar。端末の言語で自動で選び(対応していない言語は英語)、タイトル画面左下の 🌐(`#langPick`)と URL の `?lang=` で切り替えられる。

- 画面に出す文字(キャンバスの描画・HTML・シェア文・成績画像・ルールの説明)は、すべて `lang/<言語>.js` の**全 15 言語**にキーを追加して `t('キー')` で出す。日本語や英語を直接コードに書かない。言語の選び方は `i18n.js`
- HTML の要素は `data-i18n`(文字)/ `data-i18n-html`(太字つきの文)/ `data-i18n-href`(リンク先)/ `data-i18n-aria`(読み上げ名)で翻訳する
- 追加・変更したら `node scripts/check-i18n.js` を通す(キー・`{n}` などの差し込み・`<b>` の数がそろっているか、ja 以外に日本語が入っていないか)
- 直訳ではなく、その国のサッカーで使う自然な言葉にする。宗教を連想させる表現は使わない。「マーク」ボタンの言葉(`btn.mark`)は、説明文でも同じ言葉を使う
- ar は右から左(`dir="rtl"`)。数字の「1 / 10」や英語の部分は `\u2066 … \u2069` で囲む(順番が逆にならないように)
- 言語によって長さがちがうので、変えたら全言語でスクリーンショットを撮り、はみ出し・重なり・文字の欠け(タイ語・アラビア語・韓国語・中国語)を確認する
- Android のアプリ名は `android/app/src/main/res/values-<言語>/strings.xml`(インドネシア語は `values-in`)、iOS は `ios/App/App/<言語>.lproj/InfoPlist.strings`
- ストア画像は `fastlane/metadata/android/<ロケール>/images/`(各言語のゲーム画面で撮る)
- README も日本語の説明に加えて、末尾の「English」の節を更新する

## English summary

This game supports 15 languages (auto-selected from the device language, English otherwise; switchable on the title screen or with `?lang=`). Every user-facing string must be added to all files in `lang/` and shown via `t('key')`; never hard-code text. Run `node scripts/check-i18n.js`, check every language on screen for overflow (Arabic is RTL), and keep the README's English section up to date.

## Android アプリ

- 構成は techgymjp/jet-fighter の `docs/ANDROID_PORTING.md` と techgymjp/corner-kick と同じ(Capacitor 8)。パッケージ名は `jp.techgym.offside`
- ビルドは GitHub Actions(`.github/workflows/android.yml`)。クラウドの Claude Code では Android SDK を入れられない
- 動作確認用 APK のリリース画面: https://github.com/techgymjp/offside/releases/tag/android-latest (QR: `docs/apk-qr.png`)
- 広告は `ads.js`(本番の広告ユニット ID は `UNITS.production`)、AdMob のアプリ ID は `android/app/src/main/res/values/strings.xml` の `admob_app_id`
- 広告を出す場面: バナーはタイトル(操作説明・ルールのページを含む)・ポーズ・結果画面だけ、全画面広告はプレイを始めるとき・「もう一度」「タイトルへ」・操作説明/ルールのページから「タイトルに戻る」・「再開」のたび、リワード広告は失点したプレーのやり直し(1 ゲーム 5 回)
- 署名鍵(upload.jks)やパスワードは、チャットに貼らない・コミットしない(GitHub Secrets に入れる)

## iOS アプリ

- 構成は techgymjp/jet-fighter の iOS 版と同じ(`ios/`、Swift Package Manager)。Bundle ID は `jp.techgym.offside`
- Mac での作業手順は `docs/IOS_BUILD.md`。クラウドの Claude Code ではビルドできないので、GitHub Actions を使う: `.github/workflows/ios.yml` は署名なしのビルド確認、`.github/workflows/ios-release.yml` は本番の広告でビルドして TestFlight にアップロード(ビルド番号は Actions の実行回数 + 100。Secrets 5 つ)
- 広告ユニットは `ads.js` の `UNITS.ios`、AdMob のアプリ ID は `ios/App/App/Info.plist` の `GADApplicationIdentifier`
- App Store 用の画像は `docs/store/ios/`(スクリーンショットは 2622×1206。6.9 インチは受け付けられない)
- 初回の審査では実機(iPhone)での操作の画面録画を求められる。提出前に TestFlight で入れて撮っておく
- ブラウザ版だけの部分(Google Play へのリンクなど)は目印で囲む(HTML は `<!-- web-only -->` … `<!-- /web-only -->`、JS は `// web-only:start` … `// web-only:end`、CSS は `/* web-only:start */` … `/* web-only:end */`)。アプリ用のビルド `npm run build:app`(APP_BUILD=1。android:sync / ios:sync / ios:release と GitHub Actions はこちら)が `www/` から取り除き、`play.google.com` などが残っていたらビルドを止める。アプリに「ほかのストアへのリンク」や「アプリでだけ隠すコード」が入っていると、iOS の審査で「審査中に隠した機能」(Guideline 5.6)としてリジェクトされることがある。Web 版(GitHub Pages。`.github/workflows/pages.yml` が `npm run build` → `www/` を公開)は取り除かずにリンクを残す
- 端末・日付・地域などで出し分ける機能は、アプリには入れない(入れるなら審査メモで説明する)

## アイコン（2026-12-23 に刷新済み）
- アプリとストアのアイコンは、小さくても見やすい新しい絵に変えた。前の絵に戻さない。
- 作業を始める前に、既定ブランチの最新の状態を取り込む。古いブランチのアイコン画像で上書きしない。
- アイコンの元画像：このリポジトリでは `docs/store/icon-512.png`、`assets/icon-only.png`、`assets/icon-background.png`、`android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_background.png`（ストア用 512×512 と、アダプティブアイコンの背景用の1枚絵。前景 ic_launcher_foreground は透明、monochrome は使わない）。原本は techgymjp/play-publisher の `store/icons-20261223/store/offside.png`（512×512）と `store/icons-20261223/app/offside.png`（432×432、背景用）。アイコンやストア用の画像を作り直すときは、必ずこの元画像を使う。
- 前のアイコンの控えは、techgymjp/play-publisher の `store/icons-backup/`（ブランチ `claude/magical-albattani-2b4u6f`。main には未反映）にある。
