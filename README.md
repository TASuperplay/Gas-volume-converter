# ガス流量 単位換算 PWA

NmL/min、Nm³/h、kmol/h、MMSCFDを相互換算する静的PWAです。基準温度と基準圧力（絶対圧）を変更できます。

## GitHub Pagesで公開する手順

1. GitHubで新規リポジトリを作成します。例: `gas-unit-converter-pwa`
2. このZIPを展開し、ZIP内の全ファイルをリポジトリ直下へアップロードします。
3. GitHubのリポジトリで `Settings` → `Pages` を開きます。
4. `Build and deployment` の Source を `Deploy from a branch` にします。
5. Branchを `main`、Folderを `/(root)` にして `Save` します。
6. 数分後に表示されるGitHub PagesのURLを開きます。

## iPhoneへの追加

Safariで公開URLを開き、共有ボタン → `ホーム画面に追加` を選びます。

## 換算基準

理想気体式 `Vm = RT/P` を使用します。圧力はkPa absoluteです。体積流量単位は、すべて画面で指定した同一の基準温度・基準圧力に基づくものとして扱います。

## キャッシュ更新

コードを更新した場合、`sw.js` の `CACHE` 名を `gas-unit-converter-v1.0.1` などへ変更してください。古いPWAが表示される場合は、SafariのWebサイトデータまたはホーム画面の旧アプリを削除して再追加してください。
