(function(){
  var FILMS=[
    {t:'«إعلانك مش مجرد صورة.. إعلانك حكاية»', d:'إعلان البراند — ٢٣ ثانية.', s:'assets/media/hekaya.mp4', p:'assets/posters/hekaya.jpg'},
    {t:'إعلان الفرخة', d:'إعلان كوميدي — ٣١ ثانية.', s:'assets/media/farkha.mp4', p:'assets/posters/farkha.jpg'},
    {t:'إعلان أسماء ناصر / محكمة الشعر', d:'فكرة درامية كوميدية — ٤٩ ثانية.', s:'assets/media/asmaa.mp4', p:'assets/posters/asmaa.jpg'},
    {t:'إعلان FIONKAT', d:'ثلاث عوالم في إعلان واحد — ٣٠ ثانية.', s:'assets/media/fionkat-new.mp4', p:'assets/posters/fionkat-new.jpg'},
    {t:'إعلان عرون', d:'إعلان كامل — ٥٩ ثانية.', s:'assets/media/aron.mp4', p:'assets/posters/aron.jpg'},
    {t:'فرخة كرتونية قصيرة', d:'موشن كرتوني — ٧ ثواني.', s:'assets/media/chick.mp4', p:'assets/posters/chick.jpg'},
    {t:'تيزر DEDE', d:'تيزر إطلاق — ١٩ ثانية.', s:'assets/media/dede.mp4', p:'assets/posters/dede.jpg'},
    {t:'جولة على كتالوج نيجار', d:'شرح الكتالوج — دقيقة و٢٧ ثانية.', s:'assets/media/nejar-tour.mp4', p:'assets/posters/nejar-tour.jpg'},
    {t:'إعلان نيجار (الشرطة في الشعر)', d:'إعلان — ٥٨ ثانية.', s:'assets/media/nejar-ad.mp4', p:'assets/posters/nejar-ad.jpg'},
    {t:'كارتون قصير: التلاجة اللي بتتكلم', d:'موشن كرتوني 3D — ٨٢ ثانية.', s:'assets/media/cartoon-fridge.mp4', p:'assets/posters/cartoon-fridge.jpg'}
  ];
  var LAND=[
    {t:'أرض ٨٠٦ م² في الحصن', d:'فيديو أرض لقطة ١ — ٤٩.٦ ثانية.', s:'assets/media/luqta-v8.mp4', p:'assets/posters/luqta-v8.jpg'},
    {t:'إطلالة على جبل الشيخ', d:'فيديو أرض لقطة ٢ — ٤١.٤ ثانية.', s:'assets/media/luqta-old.mp4', p:'assets/posters/luqta-old.jpg'}
  ];
  function section(title){
    var s=document.createElement('section'); s.className='file-group';
    if(title){ var h=document.createElement('h2'); h.className='file-group-heading'; h.textContent=title; s.appendChild(h); }
    return s;
  }
  function film(f){
    var s=document.createElement('section'); s.className='file-group';
    var h=document.createElement('h2'); h.className='file-group-heading'; h.textContent=f.t; s.appendChild(h);
    var v=document.createElement('video');
    v.className='portfolio-film'; v.controls=true; v.setAttribute('playsinline','');
    v.preload='none'; v.poster=f.p; v.setAttribute('aria-label',f.t); v.setAttribute('dir','ltr');
    v.src=f.s; s.appendChild(v);
    var box=document.createElement('div'); box.className='file-text';
    var p=document.createElement('p'); p.className='file-p'; p.textContent=f.d; box.appendChild(p);
    s.appendChild(box);
    return s;
  }
  function run(){
    var root=document.getElementById('root'); if(!root) return;
    if(root.querySelector('[data-portfolio-added]')) return;
    var sections=[].slice.call(root.querySelectorAll('section.file-group'));
    var anchor=null;
    sections.forEach(function(s){ var h=s.querySelector('h2'); if(h && h.textContent.trim()==='خدماتنا') anchor=s; });
    if(!anchor) anchor=sections[sections.length-1]||null;
    var frag=document.createDocumentFragment();
    var head=section('شغل جديد'); head.setAttribute('data-portfolio-added','1');
    frag.appendChild(head);
    FILMS.forEach(function(f){ frag.appendChild(film(f)); });
    var land=section('شغل العقارات'); land.setAttribute('data-portfolio-added','1');
    frag.appendChild(land);
    LAND.forEach(function(f){ frag.appendChild(film(f)); });
    var more=document.createElement('section'); more.className='file-group'; more.setAttribute('data-portfolio-added','1');
    var box=document.createElement('div'); box.className='file-text';
    var p=document.createElement('p'); p.className='file-p';
    var a=document.createElement('a'); a.href='portfolio/'; a.textContent='شوف البورتفوليو كامل';
    p.appendChild(a);
    box.appendChild(p); more.appendChild(box); frag.appendChild(more);
    if(anchor && anchor.parentNode) anchor.parentNode.insertBefore(frag, anchor);
    else root.appendChild(frag);
  }
  var tries=0;
  var timer=setInterval(function(){ run(); if(++tries>40 || document.querySelector('[data-portfolio-added]')) clearInterval(timer); },250);
  document.addEventListener('DOMContentLoaded',run);
})();
