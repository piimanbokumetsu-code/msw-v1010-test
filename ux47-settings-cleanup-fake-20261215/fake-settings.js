/* UX47 fictional, view-only Settings test. NO real app, storage, patients, PIN or backup functionality. */
var screen='settings';
const row=(label,detail,id)=>
 '<div class="settings-row"><div><b>'+label+'</b><small>'+detail+'</small></div>'+
 (id==null?'':'<button type="button" class="btn secondary" id="'+id+'" disabled>表示のみ</button>')+'</div>';
const panel=(heading,inner,id)=>
 '<div class="panel"'+(id?' id="'+id+'"':'')+'><h3>'+heading+'</h3>'+inner+'</div>';
async function renderSettings(){
const items=[
 panel('データ移行',row('患者CSVを読み込む','必要時のCSV取り込み','impP')+
 row('ベッド照合（保存なし）','以前の照合用','auditP')+
 row('初回49人のベッド照合基準を確定','過去の移行作業で使用','confirmBedBaseline')+
 row('薬剤CSVを読み込む','必要時のマスター取込','impD')),
 panel('全件入れ替え（危険：現在の記録を全消去）',row('患者CSVで全件入れ替え','本番では停止中の旧操作','replaceP')),
 panel('退院患者の保存','<p class="notice">退院患者の記録は引き続き保持します。</p>'),
 panel('セキュリティ',row('自動ロック','無操作時に暗証画面へ戻ります。',null)+
 '<div class="settings-row"><label>自動ロック時間　<select id="autolock" disabled><option>5分</option></select></label></div>'+
 row('暗証を変更','現在の暗証を確認して変更','changePin')),
 panel('必要時のみ：手動バックアップ',row('暗号化バックアップ','従来の写真付き.mswdb形式（120MB上限）。機能は残します。','backup')+
 row('ファイルへの保存確認','実物を確認する操作','backupVerified')+
 row('バックアップ復元','復元機能は維持する','restore')),
 panel('端末保存',row('保存領域','使用容量と端末の保存状態','persist')),
 panel('配信・端末の診断（導入候補）',row('環境を診断','過去の環境確認用','runEnvDiagnostics')),
 panel('ソフト本体の復旧（患者データとは別）',row('復旧手順を表示','必要時の再設置案内','recoverGuide')),
 panel('初期化',row('この端末のMSW-DBを全消去','実行すると危険な操作','resetAll')),
 panel('薬情だけの軽量バックアップ（試験機能 RX047）',row('薬情だけを暗号化保存','実務で確認済みの薬情バックアップ','rx047Export')+
 row('薬情だけを復元','薬情専用バックアップの復元','rx047Import'),'rx047Panel'),
 panel('写真なし患者情報の軽量バックアップ（試験機能 PTB01）',row('患者文字情報だけを暗号化保存','写真なしの軽量患者バックアップ','ptb01Export')+
 row('患者文字情報だけを復元','専用形式から復元','ptb01Import'),'ptb01Panel'),
 '<div class="panel" id="ptb02Panel">'+row('保存済みバックアップを検査（PTB02）','.mswptファイルの内容を変更せず検査','ptb02Verify')+'</div>',
 '<div class="panel"><p class="notice">MSW-DB 実務試用版 Ver.架空表示 / 在院 架空人数</p></div>'
];
document.getElementById('main').innerHTML=
 '<div class="hero"><div><h1>設定</h1><p>UX47の表示構成確認（架空画面・すべて操作不可）</p></div></div>'+items.join('');
}
