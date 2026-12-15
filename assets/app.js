function fit(){var w=document.documentElement.clientWidth,d=document.querySelector('.desk'),m=document.querySelector('.mob-wrap');
 document.documentElement.style.setProperty('--dw',Math.max(1440,w)+'px');
 if(w>=900){d.style.zoom=Math.min(1,w/1440);m.style.zoom=1}else{m.style.zoom=Math.min(w/390,1.5);d.style.zoom=1}}
fit();addEventListener('resize',fit);
 (function(){
  document.querySelectorAll('.desk > div > section, .mob-wrap > .mob > section').forEach(function(sc){
   if(sc.id==='book'||sc.id==='m-book')return;
   sc.style.paddingBottom=(parseFloat(getComputedStyle(sc).paddingBottom)+50)+'px';
  });
  document.querySelectorAll('header[id="hero"],header[id="m-hero"]').forEach(function(h){
   h.style.height=(parseFloat(getComputedStyle(h).height)+50)+'px';
   [].forEach.call(h.children,function(el){
    if(el.style.bottom&&!el.style.top){el.style.bottom=(parseFloat(el.style.bottom)+50)+'px'}
   });
   var cut=h.querySelector('img[style*="brightness"]');
   if(cut){if(h.id!=='hero'){cut.style.left='160px';cut.style.top='366px';cut.style.width='80.8px'}}
  });
  (function(){var hero=document.getElementById('hero'),cut=hero&&hero.querySelector('img[style*="brightness"]');if(!cut)return;
   function place(){var W=hero.offsetWidth,H=hero.offsetHeight,sc=Math.max(W/1350,H/768),ox=(W-1350*sc)/2,oy=(H-768*sc)/2;
    cut.style.left=(643*sc+ox)+'px';cut.style.top=(339*sc+oy)+'px';cut.style.width=(74.9*sc)+'px'}
   var scr=hero.querySelector('.hero-script');
   function place2(){if(scr)scr.style.left=(655+(hero.offsetWidth-1440)/2)+'px'}
   place();place2();addEventListener('resize',place2);addEventListener('load',place2);
   place();addEventListener('resize',place);addEventListener('load',place);if(window.ResizeObserver)new ResizeObserver(place).observe(hero)})();
  function alignLabels(){document.querySelectorAll('footer').forEach(function(f){
   var labs=[].slice.call(f.querySelectorAll('.lab[style*="margin-bottom"],.mlab[style*="margin-bottom"]'));
   if(!labs.length)return;
   labs.forEach(function(l){l.style.minHeight=''});
   var rows={};
   labs.forEach(function(l){if(l.offsetParent===null)return;var k=Math.round(l.getBoundingClientRect().top/6);(rows[k]=rows[k]||[]).push(l)});
   Object.keys(rows).forEach(function(k){var r=rows[k],m=Math.max.apply(null,r.map(function(l){return l.offsetHeight}));r.forEach(function(l){l.style.minHeight=m+'px'})});
  })}
  var LI='https://www.linkedin.com/in/burenkonastya/';
  document.querySelectorAll('a.btn,a.mbtn,a.mbk').forEach(function(a){a.setAttribute('href',LI);a.setAttribute('target','_blank');a.setAttribute('rel','noopener noreferrer')});
  document.querySelectorAll('button.btn,button.mbtn').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();window.open(LI,'_blank','noopener')})});
  document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault()})});
  alignLabels();addEventListener('resize',alignLabels);addEventListener('load',alignLabels);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(alignLabels);
  document.querySelectorAll('.mob details.mm').forEach(function(d){
   d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){d.removeAttribute('open')})});
   document.addEventListener('click',function(e){if(d.hasAttribute('open')&&!d.contains(e.target))d.removeAttribute('open')});
  });
 })();

 (function(){
  var sel=['#tours','#m-tours','#how','#m-how','#authors','#m-authors','#reviews','#m-reviews','#stories','#m-stories'].map(function(x){return x+' img[alt]:not([alt=""])'}).join(',');
  document.querySelectorAll(sel).forEach(function(img){
   if(img.parentNode.classList.contains('zw'))return;
   var w=document.createElement('span'),st=img.style;
   w.className='zw';
   w.style.marginTop=st.marginTop;w.style.marginBottom=st.marginBottom;
   if(getComputedStyle(img.parentNode).display==='flex'){w.style.flex=getComputedStyle(img).flex;w.style.minWidth='0';}
   st.marginTop='0';st.marginBottom='0';
   img.parentNode.insertBefore(w,img);w.appendChild(img);
  });
 })();

 (function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var groups=[];
  document.querySelectorAll('.desk > div, .mob-wrap > .mob').forEach(function(wrap){
   var els=[].filter.call(wrap.children,function(e){return /^(HEADER|SECTION|FOOTER)$/.test(e.tagName)});
   groups.push({wrap:wrap,els:els,root:wrap.closest('.desk,.mob-wrap')});
  });
  groups.forEach(function(g){g.els.forEach(function(el,i){
   var last=i===g.els.length-1;
   el.style.setProperty('position',last?'relative':'sticky','important');
   el.style.zIndex=String(i+1);
   if(i>0){
    el.style.borderRadius='48px 48px 0 0';
    el.style.boxShadow='0 -24px 60px rgba(8,20,14,.22)';
    var bg=getComputedStyle(el).backgroundColor;
    if(bg==='rgba(0, 0, 0, 0)'||bg==='transparent')el.style.backgroundColor='#F3F2E7';
   }
  })});
  function layout(){groups.forEach(function(g){
   if(g.root.offsetParent===null)return;
   var vh=window.innerHeight/(parseFloat(g.root.style.zoom)||1);
   g.els.forEach(function(el,i){
    if(i===g.els.length-1)return;
    var h=el.offsetHeight;
    el.style.top=Math.min(0,vh-h)+'px';
   });
  })}
  addEventListener('resize',layout);addEventListener('load',layout);
  if('ResizeObserver' in window){var ro=new ResizeObserver(layout);groups.forEach(function(g){g.els.forEach(function(el){ro.observe(el)})})}
  document.addEventListener('toggle',layout,true);
  layout();
  document.addEventListener('click',function(e){
   var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
   var id=a.getAttribute('href').slice(1),top=null;
   if(!id){top=0}else{
    var t=document.getElementById(id);if(!t)return;
    groups.forEach(function(g){
     var idx=g.els.indexOf(t);if(idx<0||g.root.offsetParent===null)return;
     var z=parseFloat(g.root.style.zoom)||1,sum=0;
     for(var k=0;k<idx;k++)sum+=g.els[k].offsetHeight;
     top=sum*z;
    });
   }
   if(top===null)return;
   e.preventDefault();window.scrollTo({top:top,behavior:'smooth'});
  });
 })();

(function(){
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.classList.add('on');io.unobserve(el);setTimeout(function(){el.style.setProperty('--d','0s')},1600)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null;
 function rev(sel,cls,step,hov){
  var all=document.querySelectorAll(sel),cnt=new Map();
  all.forEach(function(el){
   var p=el.parentNode,i=cnt.get(p)||0;cnt.set(p,i+1);
   el.classList.add(cls);if(hov)el.classList.add('a-hov');
   el.style.setProperty('--d',(Math.min(i,6)*step).toFixed(2)+'s');
   io?io.observe(el):el.classList.add('on');
  });
 }
 /* hero */
 document.querySelectorAll('header').forEach(function(h){
  var bg=h.querySelector(':scope > img');if(bg)bg.classList.add('h-bg');
  var nav=h.querySelector('.nav')||h.querySelector(':scope > div[style*="backdrop"]');if(nav)nav.classList.add('h-nav');
  var big=h.querySelector('.hero-big')||h.querySelector('h1');if(big)big.classList.add('h-big');
  var cut=h.querySelector(':scope > img[style*="filter"]');if(cut)cut.classList.add('h-cut');
  var sc=h.querySelector('.hero-script')||h.querySelector(':scope > div[aria-hidden]');if(sc)sc.classList.add('h-script');
  var d=1.5;h.querySelectorAll(':scope > div,:scope > .w').forEach(function(el){
   var st=el.getAttribute('style')||'';
   if(/z-index:\s*3/.test(st)&&!el.classList.contains('h-script')&&!/aria-hidden/.test(el.outerHTML.slice(0,80))){el.classList.add('h-up');el.style.setProperty('--d',d+'s');d+=.25}
  });
 });
 /* заголовки секцій */
 rev('section .lab:not([style]), section .mlab:not([style])','a-in',.08);
 rev('section h2','a-in',.08);
 rev('section h2 + p','a-in',.1);
 /* про нас */
 rev('#next-section img, #m-next-section img','a-in',.15);
 rev('#next-section .ln, #m-next-section .mln','a-in',.1);
 /* тури */
 rev('#tours .w > div, #m-tours .mpad > div','a-in',.14);
 /* як це працює */
 rev('#how div[style*="align-items:flex-end"] > div, #m-how div[style*="grid-template-columns"] > div','a-in',.14);
 rev('#how div[style*="align-items:flex-end"] > img, #m-how div[style*="grid-template-columns"] > img','a-fade',0);
 /* автори, відгуки, журнал */
 rev('#authors div[style*="display:flex"] > div, #m-authors div[style*="grid-template-columns"] > div','a-in',.12);
 rev('.rv, .mrv','a-in',.12);
 rev('#stories div[style*="display:flex"] > div, #m-stories .mpad > div:nth-child(2) > div','a-in',.14);
 /* FAQ */
 rev('#faq details, #m-faq details','a-in',.08);
 /* фінальний блок і футер */
 rev('#book > div:last-child, #m-book > div:last-child','a-in',0);
 rev('footer h2, footer form, footer .w > div, footer .mpad > *','a-in',.1);
})();
document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){var hp=f.querySelector('.hp');if(hp&&hp.value){e.preventDefault();e.stopImmediatePropagation()}},true)});
