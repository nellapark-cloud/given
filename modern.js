/* GIVEN MINISTRY — 2026-12 리디자인 공통 스크립트 */
(function(){
  // 스크롤 진행 막대
  var bar=document.getElementById('mProgress');
  if(!bar){bar=document.createElement('div');bar.className='m-progress';document.body.prepend(bar);}
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  // 페이지 첫 화면 장식(돌아가는 별 모양)
  var ph=document.querySelector('.page-header');
  if(ph&&!ph.querySelector('.m-deco')){
    ph.insertAdjacentHTML('beforeend','<svg class="m-deco" viewBox="0 0 140 140" aria-hidden="true"><defs><linearGradient id="mdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9A3F6C"/><stop offset=".6" stop-color="#E0829E"/><stop offset="1" stop-color="#F2A98C"/></linearGradient></defs><path d="M70 4c5 30 20 46 50 50-30 5-45 20-50 50-5-30-20-45-50-50 30-4 45-20 50-50z" fill="url(#mdg)"/><circle cx="118" cy="22" r="7" fill="#A98BD9"/><circle cx="24" cy="118" r="5" fill="#F4D27A"/></svg>');
  }

  // 지금 보고 있는 메뉴 표시
  var here=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('.nav-links a,.mobile-drawer a').forEach(function(a){
    var f=(a.getAttribute('href')||'').replace('./','').split('#')[0];
    if(f===here&&!a.classList.contains('nav-cta')&&!a.classList.contains('d-cta')){
      a.classList.add(a.closest('.mobile-drawer')?'d-active':'active');
    }
  });

  // 첫 화면 사진 살짝 따라 움직이기
  var col=document.getElementById('mCollage');
  if(col&&matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    var ps=col.querySelectorAll('.m-ph');
    col.parentElement.addEventListener('mousemove',function(e){
      var r=col.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      ps.forEach(function(p,i){var k=(i+1)*6;p.style.translate=(x*k)+'px '+(y*k)+'px';});
    });
  }
})();
