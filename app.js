
// NOOR - app.js - theme + helpers + boot
const $=s=>document.querySelector(s);
function toggleTheme(){document.body.classList.toggle('light');localStorage.setItem('noor-theme',document.body.classList.contains('light')?'light':'dark')}
if(localStorage.getItem('noor-theme')==='light')document.body.classList.add('light');
document.addEventListener('DOMContentLoaded',()=>{ if(typeof loadVerse==='function')loadVerse(); if(typeof loadPrayer==='function')loadPrayer(); if(typeof loadLast==='function')loadLast(); });
