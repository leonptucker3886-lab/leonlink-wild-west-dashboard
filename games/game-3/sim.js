const {play}=require('./engine');const rng=Math.random;
const N=+process.argv[2]||100000;let bet=0,won=0,hits=0,fsT=0,trT=0,trW=0;for(let i=0;i<N;i++){const r=play(1,rng);bet+=20;won+=r.total;if(r.total>0)hits++;if(r.freeSpins)fsT++;if(r.train){trT++;trW+=r.trainWin;}}
console.log(JSON.stringify({spins:N,rtp:+(won/bet*100).toFixed(2),trainRtp:+(trW/bet*100).toFixed(2),hitRate:+(hits/N*100).toFixed(2),freeSpinTriggerPer:Math.round(N/fsT),trainTriggerPer:Math.round(N/trT)}));
