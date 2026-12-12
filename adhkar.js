// NOOR adhkar - data is in data/adhkar/adhkar.json, fallback text is in the page
async function loadAdhkar(){try{const r=await fetch('../data/adhkar/adhkar.json');const j=await r.json();console.log('adhkar loaded',j.length)}catch(e){}}
