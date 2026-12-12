// NOOR storage helpers
function noorGet(k,d){try{return localStorage.getItem(k)??d}catch(e){return d}}
function noorSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
