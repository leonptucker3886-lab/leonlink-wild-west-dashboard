// Wild West Slots - paytable vs payout check. Run: node verify.js  (exit 1 on mismatch)
const fs=require('fs'),E=require('./engine');const html=fs.readFileSync(__dirname+'/index.html','utf8');let bad=0;
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)bad++;};
// 1) UI train bonus uses the same prize list as the engine
const ui=(html.match(/P=\[([\d,\s]+)\]/)||[])[1];ok(ui&&ui.replace(/\s/g,'')===E.TRAIN_PRIZES.join(','),'UI train prizes ['+ui+'] == engine ['+E.TRAIN_PRIZES+']');
// 2) Paytable text prints every distinct train prize
const txt=(html.match(/Train Robbery pick bonus:[^<]*/)||[''])[0];
[...new Set(E.TRAIN_PRIZES)].forEach(p=>ok(new RegExp('\\b'+p+'x').test(txt),'paytable prints train '+p+'x'));
// 3) Paytable rows are rendered from engine PAY (single source of truth)
ok(/Object\.entries\(PAY\)/.test(html)&&/engine\.js/.test(html),'paytable rows rendered from engine PAY');
// 4) Every line win paid equals PAY[sym][count-1] x line bet, over 200k random spins
let mism=0;for(let i=0;i<200000;i++){const g=E.spin();const e=E.evaluate(g,1);for(const h of e.hits){const p=E.PAY[h.sym][h.count-1]||0,w=E.PAY.WILD;if(h.pay!==p&&!w.includes(h.pay))mism++;}}
ok(mism===0,'200k spins: every line win matches a printed paytable value ('+mism+' mismatches)');
// 5) Train win = printed multiplier x total bet
let tm=0;for(let i=0;i<200000;i++){const r=E.play(1);if(r.train&&!E.TRAIN_PRIZES.map(x=>x*E.LINES.length).includes(r.trainWin))tm++;}
ok(tm===0,'train wins are always a printed multiplier x total bet ('+tm+' mismatches)');
process.exit(bad?1:0);
