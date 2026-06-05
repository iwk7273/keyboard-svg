# Keyboard Legend SVG

自作キーキャップ用の英字・記号・修飾キー・矢印/キーボード記号をまとめたSVG素材集です。添付画像のキー配置に合わせた実キーセットSVGも含みます。

## ファイル

- `keyboard-legends.svg` - 英大文字、英小文字、記号、修飾キー、矢印/キーボード記号を収録した編集可能な素材一覧SVG。
- `keycap-set-lowercase.svg` - 添付画像のキー配置に合わせた小文字アルファベット版の製作用SVG。
- `keycap-set-uppercase.svg` - 添付画像のキー配置に合わせた大文字アルファベット版の製作用SVG。
- `keycap-set-original.svg` - 大文字アルファベット、オリジナルアイコン、親指キー2列を含む製作用SVG。
- `keycap-set.svg` - 互換用の小文字版SVG。内容は`keycap-set-lowercase.svg`と同じです。
- `generate-keyboard-legends.js` - 凡例を追加・変更したあとにSVGを再生成するためのスクリプト。
- `generate-keycap-set.js` - `keycap-set.svg`を再生成するためのスクリプト。
- `ONSHAPE.md` - Onshapeでキーキャップの刻印・押し出しに使うための手順。
- `THIRD_PARTY_NOTICES.md` - 使用している外部アイコンの情報。

## 使い方

1. 添付画像のキー配置で作る場合は`keycap-set-lowercase.svg`、`keycap-set-uppercase.svg`、または`keycap-set-original.svg`を開く。素材一覧から選ぶ場合は`keyboard-legends.svg`を開く。
2. `keyboard-legends.svg`では`#legend-art`から必要な凡例を選ぶ。キーセットSVGでは目的のキーの`key-legend`グループを選ぶ。
3. 最終出力前に`#guides`を非表示または削除する。水色の枠は位置合わせ用のガイドです。
4. 刻印、UV印刷、カッター用データにする場合は、最終サイズに合わせたあとでテキストをパス化する。

キーセットSVGの修飾キー・矢印・キーボード記号は、[Phosphor Icons](https://phosphoricons.com)のSVGパスを小さめに配置しています。

メインフォントはWindows標準の`Bahnschrift`です。細身でサイバー寄りの雰囲気が出ます。記号系は`Segoe UI Symbol`へフォールバックします。

## Onshapeで使う場合

Onshapeでスケッチとして扱う場合は、最終的にDXFまたはDWGに変換して取り込むのが安定します。SVGは編集元として使い、必要なキー単体をパス化してDXF化してください。詳しくは`ONSHAPE.md`を参照してください。

## 再生成

```powershell
node .\generate-keyboard-legends.js
node .\generate-keycap-set.js
```

シートの単位はmmです。
