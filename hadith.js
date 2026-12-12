// NOOR hadith - data in data/hadith/hadith.json
async function loadHadith(){try{const r=await fetch('../data/hadith/hadith.json');const j=await r.json();console.log('hadith loaded',j.length)}catch(e){}}
