var BRANDS = [
  {img:'https://www.datocms-assets.com/143982/1731783965-cotopaxi.jpg',      name:'Cotopaxi',      sz:'tall'},
  {img:'https://www.datocms-assets.com/143982/1739724401-we-ar4.png',         name:'WE-AR4',        sz:'med'},
  {img:'https://www.datocms-assets.com/143982/1731784015-happy-earth.jpg',    name:'Happy Earth',   sz:'tall'},
  {img:'https://www.datocms-assets.com/143982/1731783826-baukjen.jpg',        name:'Baukjen',       sz:'short'},
  {img:'https://www.datocms-assets.com/143982/1731782895-eileen-fisher.jpg',  name:'Eileen Fisher', sz:'med'},
  {img:'https://www.datocms-assets.com/143982/1731783777-asket.jpg',          name:'Asket',         sz:'short'},
  {img:'https://www.datocms-assets.com/143982/1731784081-toad-and-co.jpg',    name:'Toad&Co',       sz:'tall'},
  {img:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw9647d80e/images/hi-res/22770_INBK.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef', name:'Patagonia', sz:'med'},
  {img:'https://www.taylorstitch.com/cdn/shop/files/instock_m_q423_Cotton_Hemp_Long_Sleeve_Tee_Heathered_Oat_005.jpg?crop=center&format=pjpg&height=2000&v=1698424702&width=1600', name:'Taylor Stitch', sz:'short'},
  {img:'https://www.datocms-assets.com/143982/1731783777-asket.jpg',          name:'Asket',         sz:'med'},
];

var CAROUSEL = [
  {img:'https://www.datocms-assets.com/143982/1731784015-happy-earth.jpg',   name:'Happy Earth'},
  {img:'https://www.datocms-assets.com/143982/1731783777-asket.jpg',         name:'Asket'},
  {img:'https://www.datocms-assets.com/143982/1731784081-toad-and-co.jpg',   name:'Toad&amp;Co'},
  {img:'https://www.datocms-assets.com/143982/1731783965-cotopaxi.jpg',      name:'Cotopaxi'},
  {img:'https://www.datocms-assets.com/143982/1739724401-we-ar4.png',        name:'WE-AR4'},
  {img:'https://www.datocms-assets.com/143982/1731782895-eileen-fisher.jpg', name:'Eileen Fisher'},
  {img:'https://www.datocms-assets.com/143982/1731783826-baukjen.jpg',       name:'Baukjen'},
];

/* ═══════════════════════════════════
   LOADER – 3 triggers, never freezes
═══════════════════════════════════ */
(function(){
  // Always return to top on page load/refresh
  if('scrollRestoration' in history){ history.scrollRestoration='manual'; }
  window.scrollTo(0, 0);

  var done=false;
  function dismiss(){
    if(done)return; done=true;
    var l=document.getElementById('ld');
    l.classList.add('out');
    document.body.classList.remove('lk');
    window.scrollTo(0, 0);
    setTimeout(buildHero,100);
  }
  document.addEventListener('DOMContentLoaded',function(){setTimeout(dismiss,1300)});
  window.addEventListener('load',function(){setTimeout(dismiss,300)});
  setTimeout(dismiss,3200);
})();

/* ═══════════════════════════════════
   HERO – build dual scrolling columns
═══════════════════════════════════ */
function mkCard(b){
  var el=document.createElement('a');
  el.href='#'; el.className='bc '+b.sz;
  el.innerHTML='<img src="'+b.img+'" alt="'+b.name+'" loading="eager">'
    +'<span class="bc-name">'+b.name+'</span>'
    +'<span class="bc-disc">Discover</span>';
  return el;
}
function buildHero(){
  var cA=document.getElementById('colA');
  var cB=document.getElementById('colB');
  // column A: indices 0,2,4,6,8  column B: 1,3,5,7,9(→0)
  var setA=[BRANDS[0],BRANDS[2],BRANDS[4],BRANDS[6],BRANDS[8]];
  var setB=[BRANDS[1],BRANDS[3],BRANDS[5],BRANDS[7],BRANDS[9]||BRANDS[0]];
  // double-fill for seamless CSS loop
  setA.concat(setA).forEach(function(b){cA.appendChild(mkCard(b))});
  setB.concat(setB).forEach(function(b){cB.appendChild(mkCard(b))});

  // columns built — pause button handled separately
}

/* ═══════════════════════════════════
   CAROUSEL – build + duplicate
═══════════════════════════════════ */
document.addEventListener('DOMContentLoaded',function(){
  var t=document.getElementById('cTrack');
  var all=CAROUSEL.concat(CAROUSEL);
  all.forEach(function(b){
    var el=document.createElement('div');
    el.className='c-card';
    el.innerHTML='<img src="'+b.img+'" alt="'+b.name+'" loading="lazy">'
      +'<div class="c-over"><span class="c-name">'+b.name+'</span>'
      +'<a href="#" class="c-btn">Discover</a></div>';
    t.appendChild(el);
  });
});

/* ═══════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function(){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting && e.boundingClientRect.top > 0){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  },{threshold:0.05, rootMargin:'0px 0px -24px 0px'});
  document.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
});

/* ═══════════════════════════════════
   PAGINATION
═══════════════════════════════════ */
var pgState = {};
function pgNav(id, dir) {
  var track = document.getElementById('track-' + id);
  var countEl = document.getElementById('pg-' + id);
  if (!track) return;
  var cards = track.querySelectorAll('.pc');
  var perPage = 4;
  var total = Math.ceil(cards.length / perPage);
  if (!pgState[id]) pgState[id] = 1;
  pgState[id] = Math.max(1, Math.min(total, pgState[id] + dir));
  var page = pgState[id];
  var cardW = cards[0] ? cards[0].offsetWidth + 14 : 0;
  track.scrollTo({ left: (page - 1) * perPage * cardW, behavior: 'smooth' });
  if (countEl) countEl.textContent = page + '/' + total;
}

// Sync all pg-count displays on load
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('[id^="pg-"]').forEach(function(el){
    var id = el.id.replace('pg-','');
    var track = document.getElementById('track-' + id);
    if(!track) return;
    var total = Math.ceil(track.querySelectorAll('.pc').length / 4);
    el.textContent = '1/' + (total || 1);
    pgState[id] = 1;
  });
});


/* ═══════════════════════════════════
   BOTTOM NAV ACTIVE STATE
═══════════════════════════════════ */
document.addEventListener('DOMContentLoaded',function(){
  var btn=document.getElementById('pauseBtn');
  if(!btn)return;
  var paused=false;
  btn.addEventListener('click',function(){
    paused=!paused;
    var hr=document.getElementById('heroRight');
    hr.classList.toggle('paused',paused);
    btn.innerHTML=paused
      ?'<svg width="12" height="14" viewBox="0 0 12 14" fill="white"><polygon points="0,0 12,7 0,14"/></svg>'
      :'<span class="pb"></span><span class="pb"></span>';
    btn.setAttribute('aria-label', paused ? 'Play' : 'Pause');
  });
});
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('.bnav').forEach(function(btn){
    btn.addEventListener('click',function(){
      // Skip if this is the Search button — modal logic handles its active state
      if(btn.getAttribute('aria-label') === 'Search') return;
      document.querySelectorAll('.bnav').forEach(function(b){b.classList.remove('on')});
      this.classList.add('on');
    });
  });
});
/* ═══════════════════════════════════
   SEARCH MODAL DATA
═══════════════════════════════════ */
var SM_DATA = {
  products: [
    {brand:'WE-AR4',  name:'Convertible Mini Shirt Dress - Women\'s', price:'$450', img:'https://www.datocms-assets.com/143982/1739724401-we-ar4.png',                                                                                                                                                    href:'#'},
    {brand:'Patagonia',name:'Merino Performance Crew Tee - Men\'s',   price:'$69',  img:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw9647d80e/images/hi-res/22770_INBK.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef', href:'#'},
    {brand:'Patagonia',name:'Fitz Roy Label Trad Cap - Men\'s',        price:'$39',  img:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw9647d80e/images/hi-res/22770_INBK.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef', href:'#'},
    {brand:'Cotopaxi', name:'Fuego Down Hooded Jacket - Women\'s',     price:'$280', img:'https://www.datocms-assets.com/143982/1731783965-cotopaxi.jpg',                                                                                                                             href:'#'},
    {brand:'Eileen Fisher',name:'Organic Cotton Turtleneck Sweater',   price:'$198', img:'https://www.datocms-assets.com/143982/1731782895-eileen-fisher.jpg',                                                                                                                        href:'#'},
    {brand:'Asket',    name:'The Merino Turtleneck - Unisex',          price:'$115', img:'https://www.datocms-assets.com/143982/1731783777-asket.jpg',                                                                                                                                href:'#'},
  ],
  brands: [
    {name:'Happy Earth', sub:'Brand', href:'/shop'},
    {name:'Aday',        sub:'Brand', href:'/shop'},
    {name:'Tentree',     sub:'Brand', href:'/shop'},
    {name:'Eileen Fisher',sub:'Brand',href:'/shop'},
    {name:'Cotopaxi',    sub:'Brand', href:'/shop'},
    {name:'Patagonia',   sub:'Brand', href:'/shop'},
  ],
  articles: [
    {name:'Harvest and Mill Sustainability Report', sub:'Article', href:'#'},
    {name:'About Us',   sub:'Article', href:'#'},
    {name:'Dictionary', sub:'Article', href:'#'},
    {name:'Home',       sub:'Article', href:'/home'},
  ],
  collections: [
    {name:"Women's Recycled Polyester Shorts",     sub:'Collection', href:'/shop?gender=womens&cat=bottoms'},
    {name:"Women's Fair Trade Shirts & Tops",      sub:'Collection', href:'/shop?gender=womens&cat=tops'},
    {name:"Men's Sustainable Swim Shorts & Trunks",sub:'Collection', href:'/shop?gender=mens&cat=bottoms'},
    {name:"Men's Sustainable Hoodless Sweatshirts",sub:'Collection', href:'/shop?gender=mens&cat=hoodies'},
  ]
};

/* ═══════════════════════════════════
   SEARCH MODAL LOGIC
═══════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function(){
  var modal   = document.getElementById('searchModal');
  var input   = document.getElementById('smInput');
  var clearBtn= document.getElementById('smClear');
  var closeBtn= document.getElementById('smClose');
  var results = document.getElementById('smResults');
  var tabs    = document.querySelectorAll('.sm-tab');
  var activeTab = 'all';
  var searchBtn = document.getElementById('searchBnav') || document.querySelector('.bnav[aria-label="Search"]');

  // Guard: abort if critical elements missing
  if(!modal || !input || !closeBtn || !results) return;

  function openModal(){
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    // Set Search button active
    document.querySelectorAll('.bnav').forEach(function(b){ b.classList.remove('on'); });
    var searchNavBtn = document.querySelector('.bnav[aria-label="Search"]');
    if(searchNavBtn) searchNavBtn.classList.add('on');
    setTimeout(function(){input.focus()},100);
  }
  function closeModal(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
    // Always remove active from Search button and restore Home
    document.querySelectorAll('.bnav').forEach(function(b){ b.classList.remove('on'); });
    var homeBtn = document.querySelector('.bnav[aria-label="Home"]');
    if(homeBtn) homeBtn.classList.add('on');
  }

  if(searchBtn) searchBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e){if(e.target===modal)closeModal()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});

  input.addEventListener('input', function(){
    if(clearBtn) clearBtn.style.display = input.value ? '' : 'none';
    renderResults();
  });
  if(clearBtn) clearBtn.addEventListener('click',function(){
    input.value=''; clearBtn.style.display='none';
    input.focus(); renderResults();
  });

  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      tabs.forEach(function(t){t.classList.remove('active')});
      tab.classList.add('active');
      activeTab = tab.dataset.tab;
      renderResults();
    });
  });

  function iconProduct(){
    return '<div class="sm-row-icon"><svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/></svg></div>';
  }
  function iconArticle(){
    return '<div class="sm-row-icon"><svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/></svg></div>';
  }
  function iconCollection(){
    return '<div class="sm-row-icon"><svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>';
  }

  function filter(arr, q){
    if(!q) return arr;
    q = q.toLowerCase();
    return arr.filter(function(x){ return (x.name||'').toLowerCase().includes(q)||(x.brand||'').toLowerCase().includes(q) });
  }

  function renderSection(tab){
    var q = input.value.trim();
    var html = '';
    if(tab==='products'||tab==='all'){
      filter(SM_DATA.products, q).forEach(function(p){
        html += '<a class="sm-row" href="'+(p.href||'#')+'">'
          +'<img class="sm-row-img" src="'+p.img+'" alt="'+p.name+'" loading="lazy" onerror="this.style.display=\'none\'">'
          +'<div class="sm-row-meta">'
          +'<div class="sm-row-brand">'+p.brand+'</div>'
          +'<div class="sm-row-name">'+p.name+'</div>'
          +'</div>'
          +'<div class="sm-row-price">'+p.price+'</div>'
          +'</a>';
      });
    }
    if(tab==='brands'||tab==='all'){
      filter(SM_DATA.brands, q).forEach(function(b){
        html += '<a class="sm-row" href="'+(b.href||'/shop')+'">'+iconProduct()
          +'<div class="sm-row-meta">'
          +'<div class="sm-row-name">'+b.name+'</div>'
          +'<div class="sm-row-sub">'+b.sub+'</div>'
          +'</div></a>';
      });
    }
    if(tab==='articles'||tab==='all'){
      filter(SM_DATA.articles, q).forEach(function(a){
        html += '<a class="sm-row" href="'+(a.href||'#')+'">'+iconArticle()
          +'<div class="sm-row-meta">'
          +'<div class="sm-row-name">'+a.name+'</div>'
          +'<div class="sm-row-sub">'+a.sub+'</div>'
          +'</div></a>';
      });
    }
    if(tab==='collections'||tab==='all'){
      filter(SM_DATA.collections, q).forEach(function(c){
        html += '<a class="sm-row" href="'+(c.href||'/shop')+'">'+iconCollection()
          +'<div class="sm-row-meta">'
          +'<div class="sm-row-name">'+c.name+'</div>'
          +'<div class="sm-row-sub">'+c.sub+'</div>'
          +'</div></a>';
      });
    }
    return html || '<div class="sm-empty">No results found</div>';
  }

  function renderResults(){
    results.innerHTML = renderSection(activeTab);
  }

  // Initial render
  renderResults();
});

/* ═══════════════════════════════════
   APPLY SLIDE-TEXT HOVER TO ALL TEAL PILL BUTTONS
═══════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function(){
  var selectors = [
    '.gender-hd-browse',
    '.cat-lnk',
    '.reports-btn-fill'
  ];
  selectors.forEach(function(sel){
    document.querySelectorAll(sel).forEach(function(btn){
      // Find the text node (first child that is a text node)
      var nodes = Array.from(btn.childNodes);
      var textNode = nodes.find(function(n){ return n.nodeType === 3 && n.textContent.trim(); });
      if(!textNode) return;
      var text = textNode.textContent.trim();
      // Wrap in .btn-txt with two spans
      var wrap = document.createElement('span');
      wrap.className = 'btn-txt';
      wrap.innerHTML = '<span>'+text+'</span><span>'+text+'</span>';
      btn.replaceChild(wrap, textNode);
    });
  });
});

/* ═══════════════════════════════════
   PRODUCT CARD – HOVER IMAGE SWAP
   Injects a second image (.pc-img-hover) into each .pc card.
   Uses data-img2 attribute on .pc if present,
   otherwise falls back to alternate view from same URL.
═══════════════════════════════════ */
(function(){
  // Map of primary image src substrings → hover image URLs
  // Key = unique part of src URL, Value = hover image URL
  var IMG2_MAP = [
    // Women's Coats
    { k:'26851_PIBL', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw8b7a0d65/images/hi-res/26851_PIBL_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'20625_ORTN', v:'https://eu.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw0b8f9f02/images/hi-res/20625_ORTN_LAY1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'RBM0123-THECBOMBER', v:'https://www.we-ar4.com/cdn/shop/products/RBM0123-THECBOMBER_MINT_BACK.jpg?v=1713974197&width=800' },
    { k:'Legacy-Trench-Lifestyle2', v:'https://www.thisisaday.com/cdn/shop/files/Legacy-Trench-Lifestyle1_1400x.jpg?v=1694117065' },
    { k:'21025_PNGR', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dwb4c3d2f1/images/hi-res/21025_PNGR_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'S5AKR-C2046M-211-ALT2', v:'https://www.eileenfisher.com/dw/image/v2/BGKB_PRD/on/demandware.static/-/Sites-ef-main-catalog/default/dw1c4e55a3/images/S5AKR-C2046M-211-ALT1.jpg?sw=525&sh=700&sfrm=png&q=100' },
    { k:'28442_BLK', v:'https://eu.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dwd3f88b32/images/hi-res/28442_BLK_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'OT40066', v:'https://www.baukjen.com/cdn/shop/files/OT40066DARKOLIVE_Back.jpg?v=1734020700&width=800' },
    { k:'JK40121', v:'https://www.baukjen.com/cdn/shop/files/JK40121Khaki_back.jpg?v=1738160577&width=800' },
    // Women's Dresses
    { k:'75220_PIBL', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw6e1e2b63/images/hi-res/75220_PIBL_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'Cabo_RJC_20', v:'https://www.thisisaday.com/cdn/shop/files/ADay_Cabo_RJC_22_550x550.jpg?v=1712190613' },
    { k:'LIGHTHOUSE-DRESS', v:'https://www.we-ar4.com/cdn/shop/files/RDR0177-THE-LIGHTHOUSE-DRESS-C13CC-410_NAVY_LIFESTYLE-4.jpg?v=1707260872&width=800' },
    { k:'Cabo_RJC_30', v:'https://www.thisisaday.com/cdn/shop/files/ADay_Cabo_RJC_32_1400x.jpg?v=1717707152' },
    { k:'CHARTER-DRESS', v:'https://www.we-ar4.com/cdn/shop/files/RDR0191-THE-CHARTER-DRESS-C14NT-300_KHAKI-GREEN_LIFESTYLE-1.jpg?v=1713972179&width=750' },
    { k:'Cabo_RJC_42', v:'https://www.thisisaday.com/cdn/shop/files/ADay_Cabo_RJC_44_1400x.jpg?v=1717087968' },
    { k:'T1782204', v:'https://www.toadandco.com/cdn/shop/files/T1782204-Black-2.jpg?crop=center&height=2000&v=1705435773&width=1620' },
    { k:'LABDress-Sand', v:'https://www.thisisaday.com/cdn/shop/files/LABDress-Sand_Back_1400x.jpg?v=1727364990' },
    // Women's Tops
    { k:'Untitled_design_14', v:'https://www.thisisaday.com/cdn/shop/files/Untitled_design_15_1400x.png?v=1741209971' },
    { k:'TCW5382', v:'https://www.tentree.com/cdn/shop/files/Multi-Womens-Longsleeve-Button-Down-TCW5382-2882_2.jpg?v=1720565083&width=800' },
    { k:'T1241409', v:'https://www.toadandco.com/cdn/shop/files/T1241409-Skyway-2.jpg?crop=center&height=2000&v=1738644940&width=1620' },
    { k:'asket_lsh_wh_san', v:'https://imgproxy.asket.com/e:1/width:1250/resize:fit/quality:85/aHR0cHM6Ly9kM212ZGhhb2wwNjJmeS5jbG91ZGZyb250Lm5ldC8yLzdlLzY3LzEvMTliNDc0YzA0MjMzOTFlZTBmNmYxMjU3ODk1ZmE2MmVhY2U3MmVhNF9hc2tldF9sc2hfd2hfc2FuX3NsaWRlc2hvd18wMi5qcGc.webp' },
    { k:'Something-Luxe-12', v:'https://www.thisisaday.com/cdn/shop/files/Something-Luxe-3_1400x.jpg?v=1732295463' },
    // Men's Sweatshirts
    { k:'DoGoodCrewSweatshirtFatigue', v:'https://cdn.shopify.com/s/files/1/0281/7544/files/1200x1200png-F24MDoGoodCrewSweatshirtFatigue_B_700x.png?v=1724434776' },
    { k:'39656_BTRY', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw3e6a9b44/images/hi-res/39656_BTRY_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'TCM4391', v:'https://www.tentree.com/cdn/shop/files/Green-Mens-Cotton-Zip-Up-Hoodie-TCM4391-1480_2.jpg?v=1735993602&width=800' },
    { k:'asket_hod-ma-bla', v:'https://images.asket.com/pim-images/asket_hod-ma-bla_slideshow_01.jpg?auto=format&q=80&w=1280' },
    { k:'39694_NENA', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw6e1c7a31/images/hi-res/39694_NENA_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    // Men's Shirts
    { k:'CambioButtonUpShirtSolidTempest', v:'https://cdn.shopify.com/s/files/1/0281/7544/files/1200x1200png-S24MCambioButtonUpShirtSolidTempest_1_700x.png?v=1733960148' },
    { k:'asket_oxf-ma-blu', v:'https://images.asket.com/pim-images/asket_oxf-ma-blu_slideshow_1.jpg?auto=format&q=80&w=1536' },
    { k:'T2002014', v:'https://www.toadandco.com/cdn/shop/files/T2002014-Lichen_Check-2.jpg?crop=center&height=2000&v=1711145354&width=1620' },
    { k:'42215_RNSG', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw2d8f3e62/images/hi-res/42215_RNSG_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'T2241907', v:'https://www.toadandco.com/cdn/shop/files/T2241907-Blue_Jay-2.jpg?crop=center&height=2000&v=1719434274&width=1620' },
    // Men's T-Shirts
    { k:'asket_tee-ma-clm', v:'https://images.asket.com/pim-images/asket_tee-ma-clm_slideshow_3.jpg?auto=format&q=80&w=1280' },
    { k:'42185_BCW', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw9a8c7b65/images/hi-res/42185_BCW_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'Cotton_Hemp_Long_Sleeve_Tee', v:'https://www.taylorstitch.com/cdn/shop/files/instock_m_q423_Cotton_Hemp_Long_Sleeve_Tee_Heathered_Oat_003.jpg?crop=center&format=pjpg&height=2000&v=1698424702&width=1600' },
    { k:'37883_TNGR', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw8f5d2c41/images/hi-res/37883_TNGR_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'37779_BLK', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw7b4a3e51/images/hi-res/37779_BLK_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    // Men's Shorts
    { k:'58056_CBSG', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw5c3e2b41/images/hi-res/58056_CBSG_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
    { k:'TCM5251', v:'https://www.tentree.com/cdn/shop/files/Black-Mens-Repreve-Polyester-Sport-Shorts-TCM5251-0164_2.jpg?v=1737465240&width=800' },
    { k:'T2312400', v:'https://www.toadandco.com/cdn/shop/files/T2312400-Honey_Brown-1.jpg?v=1714506116&width=1620' },
    { k:'Brinco5ShortSolidFatigue', v:'https://cdn.shopify.com/s/files/1/0281/7544/files/1200x1200png-S24MBrinco5ShortSolidFatigue_1_700x.png?v=1733959066' },
    { k:'57145_QFHE', v:'https://www.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw4a7f2d51/images/hi-res/57145_QFHE_ALT1.jpg?sw=600&sh=600&sfrm=png&q=90&bgcolor=f3f4ef' },
  ];

  function findHoverSrc(primarySrc) {
    for (var i = 0; i < IMG2_MAP.length; i++) {
      if (primarySrc.indexOf(IMG2_MAP[i].k) !== -1) {
        return IMG2_MAP[i].v;
      }
    }
    return null;
  }

  function initHoverImages() {
    var cards = document.querySelectorAll('.pc:not([data-hover-init])');
    cards.forEach(function(card) {
      card.setAttribute('data-hover-init', '1');
      var imgWrap = card.querySelector('.pc-img');
      if (!imgWrap) return;
      var primaryImg = imgWrap.querySelector('img');
      if (!primaryImg) return;

      var hoverSrc = card.getAttribute('data-img2') || findHoverSrc(primaryImg.src);
      if (!hoverSrc) return;

      var hoverImg = new Image();
      hoverImg.className = 'pc-img-hover';
      hoverImg.alt = '';
      hoverImg.loading = 'lazy';

      hoverImg.onload = function() {
        imgWrap.appendChild(hoverImg);
      };
      hoverImg.src = hoverSrc;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHoverImages);
  } else {
    initHoverImages();
  }
})();

/* ═══════════════════════════════════
   HERO H1 – SPLIT TEXT STAGGER DROP IN
═══════════════════════════════════ */
(function(){
  function splitHero(){
    var h1 = document.getElementById('heroH1');
    if(!h1) return;
    var text = h1.textContent.trim();
    var words = text.split(' ');
    var baseDelay = 300; // ms after page load
    var charIndex = 0;

    h1.innerHTML = words.map(function(word){
      var chars = word.split('').map(function(ch){
        var delay = baseDelay + charIndex * 38;
        charIndex++;
        return '<span class="char" style="animation-delay:' + delay + 'ms">' + ch + '</span>';
      }).join('');
      charIndex++; // space between words
      return '<span class="word">' + chars + '</span>';
    }).join('');
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', splitHero);
  } else {
    splitHero();
  }
})();

/* ═══════════════════════════════════════════════════════════
   LOAD SAN PHAM TU MONGODB — goi API cho tung track
═══════════════════════════════════════════════════════════ */
var TRACKS = [
  { id: 'track-wcoats',   category: 'jackets',  gender: 'womens' },
  { id: 'track-wdresses', category: 'dresses',  gender: 'womens' },
  { id: 'track-wtops',    category: 'tops',     gender: 'womens' },
  { id: 'track-mhoodis',  category: 'hoodies',  gender: 'mens'   },
  { id: 'track-mshirts',  category: 'shirts',   gender: 'mens'   },
  { id: 'track-tees',     category: 'tees',     gender: 'mens'   },
  { id: 'track-shorts',   category: 'shorts',   gender: 'mens'   },
];

/* ─── Slug helper ─── */
function slugify(str) {
  return String(str).toLowerCase().trim()
    .replace(/['']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function productUrl(p) {
  var slug = p._id || slugify(p.name);
  return '/product/' + slug;
}

function buildPcCard(p) {
  var badgesHtml = '';
  if (p.badges && p.badges.length) {
    badgesHtml = '<div class="pc-badges">' +
      p.badges.map(function(b){ return '<span class="pc-badge">' + b + '</span>'; }).join('') +
      '</div>';
  }
  var price = '$' + (p.price % 1 === 0 ? p.price : p.price.toFixed(2));
  var a = document.createElement('a');
  a.href = productUrl(p);
  a.className = 'pc';
  a.innerHTML =
    '<div class="pc-img">' +
      badgesHtml +
      '<img src="' + (p.image || '') + '" loading="lazy" alt="' + p.name + '" ' +
        'onerror="this.src=\'https://placehold.co/400x500/ede9e1/888?text=No+Image\'">' +
    '</div>' +
    '<div class="pc-info">' +
      '<div class="pc-brand">' + (p.brand || '') + '</div>' +
      '<div class="pc-name">'  + p.name + '</div>' +
      '<div class="pc-price">' + price  + '</div>' +
    '</div>';
  return a;
}

function loadTrack(trackDef) {
  var track = document.getElementById(trackDef.id);
  if (!track) return;

  fetch('/api/products?category=' + trackDef.category + '&gender=' + trackDef.gender + '&limit=8')
    .then(function(res){ return res.json(); })
    .then(function(data) {
      var products = data.products || [];
      if (products.length === 0) return; // keep existing hardcoded cards if no data returned

      track.innerHTML = ''; // xoa card hardcode
      products.forEach(function(p) {
        track.appendChild(buildPcCard(p));
      });

      // Cap nhat so trang
      var pgId = trackDef.id.replace('track-', '');
      var countEl = document.getElementById('pg-' + pgId);
      if (countEl) {
        var total = Math.ceil(products.length / 4);
        countEl.textContent = '1/' + (total || 1);
        pgState[pgId] = 1;
      }

      // Kich hoat hover image cho card moi
      setTimeout(function(){
        if (typeof initHoverImages === 'function') initHoverImages();
      }, 100);
    })
    .catch(function(err) {
      console.warn('Could not load track ' + trackDef.id + ':', err.message);
      // Neu loi thi giu nguyen card hardcode trong HTML
    });
}

document.addEventListener('DOMContentLoaded', function() {
  // Chi load tu API neu dang chay qua server (http/https)
  // Neu mo truc tiep file thi giu nguyen hardcode
  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    TRACKS.forEach(function(t) { loadTrack(t); });
  }
});