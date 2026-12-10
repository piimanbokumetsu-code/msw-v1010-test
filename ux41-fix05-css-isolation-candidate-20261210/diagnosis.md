# UX41 FIX05 — 静的コード調査・テスト用修正案（2026-12-10）

このファイルは架空テストリポジトリ内の検討記録。**本番には反映しない。** PR #74 は変更しない。

## ユーザーによる確定事項
- 本番では「主治医」「病名」入力時の上下のブレが継続。
- FIX03・FIX04は架空iPad Safariで①②ともにブレが再現しなかった。
- 再現していないテストに基づいて修正成功と判断しない。

## 確認済みソース
- 本番 `styles.css` の `#modal .sheetbody.basic-fixed-body`: `overflow-y:hidden`。
- 同じCSSの `#modal .sheetbody.basic-fixed-body:focus-within`: `overflow-y:auto`。
- 本番 `ux33-round-layout.css`: 基本タブ二列化、`.basic-information` を内部スクロール可能にする。
- 本番 `ux41-basic-input-stability.css`: 主治医・病名のみ `font-size:16px`、高さ38px固定。
- 保留中のPR #74では文字サイズ13pxへの変更と `:focus-within` overflow上書きを同時に行う。

## コードから導かれる仮説（未確定）
親要素 `#tabbody` の `overflow-y` が入力フォーカスに応じて hidden→auto に切り替わるため、iPad Safariの仮想キーボード表示時にスクロールコンテナが変化する可能性がある。再現が未成功のため、直接原因とは断定しない。

## 分離した検証候補
`candidate.css` は本番の文字サイズ16pxや高さ38pxには触らず、UX33の二列基本タブ、画面幅691px以上だけで親 `overflow-y:hidden` を維持する。内側の `.basic-information` はスクロール可能。機能は削らずCSSだけに限定する。

## 追加の検証条件
1. 同一幅・同一拡大状態・同一架空レイアウトで「本番CSSのみ」「+ candidate.css」の計測結果を区別する。
2. 入力フォーカス時のcomputed overflow、入力欄の `getBoundingClientRect()`、`scrollTop`、`visualViewport` を測定する。
3. 静的コード確認でDOMとCSS優先順位が一致するか検査する。
4. 実機で本番症状が再現できない限り、「FIX05有効」とは判定しない。確認済みテストを無駄に反復しない。
5. 本番変更は、架空実機合格とユーザーの明示的承認後のみ。

## 安全条件
実患者・処方データを架空環境へコピーしない。IndexedDB、PIN、保存形式、service worker、写真、音声、印刷を変更しない。本番main、PR #74には触れない。
