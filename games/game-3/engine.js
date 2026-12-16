// Wild West Slots - core engine (5x3, 20 lines, 10 symbols). Play money only.
const SYMBOLS=['TEN','JACK','QUEEN','KING','ACE','BOOTS','REVOLVER','HORSE','SHERIFF','WILD'];
// SCATTER (gold nugget) triggers Gold Strike free spins; added as symbol index 10 for bonus.
const SCAT='NUGGET';
const STRIP_WEIGHTS={TEN:9,JACK:9,QUEEN:8,KING:7,ACE:7,BOOTS:5,REVOLVER:4,HORSE:4,SHERIFF:2,WILD:2,NUGGET:2};
const PAY_BASE={TEN:[0,0,5,10,25],JACK:[0,0,5,10,25],QUEEN:[0,0,5,15,30],KING:[0,0,5,15,40],ACE:[0,0,10,20,50],
BOOTS:[0,0,15,40,100],REVOLVER:[0,0,20,50,150],HORSE:[0,0,25,60,200],SHERIFF:[0,2,40,120,500],WILD:[0,2,50,150,1000]};
const PAY_SCALE=2.55;const PAY=Object.fromEntries(Object.entries(PAY_BASE).map(([k,v])=>[k,v.map(x=>Math.round(x*PAY_SCALE))]));
const LINES=[[1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[0,1,1,1,0],
[2,1,1,1,2],[1,0,1,0,1],[1,2,1,2,1],[0,1,0,1,0],[2,1,2,1,2],[1,1,0,1,1],[1,1,2,1,1],[0,2,0,2,0],[2,0,2,0,2],[0,2,2,2,0]];
const BAG=[];for(const[s,w]of Object.entries(STRIP_WEIGHTS))for(let i=0;i<w;i++)BAG.push(s);
function spin(rng=Math.random){const g=[];for(let r=0;r<5;r++){const c=[];for(let y=0;y<3;y++)c.push(BAG[Math.floor(rng()*BAG.length)]);g.push(c);}return g;}
function evaluate(g,lineBet){let win=0;const hits=[];
 LINES.forEach((L,i)=>{const seq=L.map((y,r)=>g[r][y]);let base=seq.find(s=>s!=='WILD');if(base===SCAT)return;if(!base)base='WILD';
  let n=0;for(const s of seq){if(s===base||s==='WILD')n++;else break;}
  let p=PAY[base][n-1]||0; if(base!=='WILD'){let w=0;for(const s of seq){if(s==='WILD')w++;else break;} p=Math.max(p,PAY.WILD[w-1]||0);}
  if(p){win+=p*lineBet;hits.push({line:i,count:n,sym:base,pay:p*lineBet});}});
 const sc=g.flat().filter(s=>s===SCAT).length; return {win,hits,scatters:sc,freeSpins:sc>=3?(sc===3?8:sc===4?12:20):0};}
// Train Robbery: SHERIFF on reels 1,3,5 -> pick a car, prize x total bet
const TRAIN_PRIZES=[5,10,10,15,20,25,50];
function trainTriggered(g){return g[0].includes('SHERIFF')&&g[2].includes('SHERIFF')&&g[4].includes('SHERIFF');}
function play(lineBet,rng){const g=spin(rng);const e=evaluate(g,lineBet);let total=e.win;let fs=e.freeSpins;
 while(fs>0){fs--;const r=evaluate(spin(rng),lineBet);total+=r.win*2;fs+=r.freeSpins;} // Gold Strike: x2 multiplier, retrigger
 const train=trainTriggered(g);let trainWin=0;if(train){trainWin=TRAIN_PRIZES[Math.floor((rng||Math.random)()*TRAIN_PRIZES.length)]*lineBet*LINES.length;total+=trainWin;}
 return {grid:g,...e,train,trainWin,total};}
if(typeof module!=='undefined')module.exports={SYMBOLS,PAY,LINES,TRAIN_PRIZES,spin,evaluate,play,trainTriggered};
