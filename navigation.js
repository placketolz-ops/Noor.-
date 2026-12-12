// NOOR navigation - highlights active link
(function(){const cur=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('nav a,.bottomnav a').forEach(a=>{if(a.getAttribute('href')&&a.getAttribute('href').endsWith(cur))a.classList.add('active')})})();
