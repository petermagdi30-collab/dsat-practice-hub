(function(){var r=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function run(){var e=document.querySelectorAll('.reveal:not(.in)');
if(r||!('IntersectionObserver'in window)){for(var i=0;i<e.length;i++)e[i].classList.add('in');return}
var o=new IntersectionObserver(function(x){x.forEach(function(y){if(y.isIntersecting){y.target.classList.add('in');o.unobserve(y.target)}})},{threshold:.08});
for(var j=0;j<e.length;j++)o.observe(e[j])}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.dsatReveal=run})();
