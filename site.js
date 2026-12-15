(function(){
var films=document.querySelectorAll('.globe video');
if(!films.length)return;
var still=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
function run(el,on){
  if(on&&!(still&&still.matches)){var p=el.play();if(p&&p.catch)p.catch(function(){});}
  else{el.pause();}
}
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(list){list.forEach(function(e){run(e.target,e.isIntersecting);});});
  films.forEach(function(el){io.observe(el);});
}
if(still&&still.addEventListener){still.addEventListener('change',function(){films.forEach(function(el){run(el,true);});});}
})();
