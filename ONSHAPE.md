# Onshape Workflow

この素材集をOnshapeでキーキャップ作成に使うための手順です。

## 結論

Onshapeでキーキャップ形状に凡例を刻印・押し出しする場合、最終的には`DXF`または`DWG`としてスケッチに挿入するのが安定します。

`keyboard-legends.svg`は素材一覧、`keycap-set-lowercase.svg`と`keycap-set-uppercase.svg`は添付画像に合わせた製作用レイアウトとして使います。OnshapeにSVGをアップロードすることはできますが、スケッチエンティティとして挿入する本命形式ではありません。

## 推奨フロー

1. 添付画像のキー配置で作る場合は`keycap-set-lowercase.svg`または`keycap-set-uppercase.svg`をInkscapeやIllustratorで開く。素材から選ぶ場合は`keyboard-legends.svg`を開く。
2. 必要なキー単体の凡例を選ぶ。`keyboard-legends.svg`では`#legend-art`、キーセットSVGでは対象キーの`key-legend`グループを使う。
3. 1uキーなら18mm四方の作業枠に配置する。
4. テキストをパス化する。
   - Inkscape: `Path > Object to Path`
   - Illustrator: `Type > Create Outlines`
5. DXFとして保存する。
   - 単位はmm。
   - Onshape側で扱いやすいように、キー1個につき1ファイルにする。
6. OnshapeのPart Studioでキーキャップ上面に新規スケッチを作る。
7. Sketch toolbarの`Insert DXF or DWG`でDXFを挿入する。
8. 挿入時に単位をmmにする。
9. 位置とサイズを合わせる。
10. `Extrude remove`で浅く彫る、または`Extrude add`で浮き出しにする。

## Onshape内だけで完結する場合

英数字や短いラベルだけなら、OnshapeのSketch Textでも作れます。この場合は外部SVG/DXFは不要です。ただし、フォントの見た目はOnshapeで選べるフォントに依存します。

この素材集の`Bahnschrift`ベースの見た目を保ちたい場合は、外部ツールでパス化してDXF化してください。

## キー単体ファイルの考え方

Onshapeに取り込むときは、一覧SVGやセットSVGをそのまま使うより、以下のようなキー単体DXFに分ける方が扱いやすいです。

```text
onshape/
  A.dxf
  Esc.dxf
  Enter.dxf
  BT_CLR.dxf
  Lower.dxf
  Raise.dxf
```

必要になったら、`generate-keyboard-legends.js`にキー単体SVGを一括出力する処理を追加し、それをDXF化する運用にできます。

現在のキーセットSVGは、小文字アルファベット版と大文字アルファベット版に分けています。修飾キー・矢印・キーボード記号は[Phosphor Icons](https://phosphoricons.com)のSVGパスを使い、キー上で小さめに配置しています。特定アイコンだけで彫りたい場合は、DXF化前に不要な要素を削除してください。

## 寸法メモ

- この素材集はmm基準です。
- 1uキーの配置目安は`18mm x 18mm`です。
- 一般的な刻印なら、文字高さは3.5mmから6mm程度を起点に調整します。
- 彫り込み深さは製造方法によって変わりますが、3DプリントやCNCの試作では0.2mmから0.5mm程度でテストするのが無難です。
