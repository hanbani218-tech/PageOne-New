'use strict';
const $ = selector => document.querySelector(selector);
const fmt = price => price.toLocaleString('ko-KR') + '원';
const byId = id => PRODUCTS.find(p => p.id === id);
const productURL = (p,from,option,quantity) => {
  const params=new URLSearchParams({id:p.id});
  if(from)params.set('from',from);
  if(option)params.set('option',option);
  if(quantity)params.set('quantity',quantity);
  return 'product.html?'+params;
};
const shopURL = c => c === 'all' ? 'shop.html' : 'shop.html?category=' + encodeURIComponent(c);
const page = document.body.dataset.page;
const safe = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const icons = {search:'search.svg',cart:'cart.svg',account:'account.svg'};
function header(){
  const h=$('#site-header'); h.className='site-header';
  const navs=['shop','story','collection','archive','journal'];
  const navLinks=navs.map(n=>'<a class="'+(page===n||(n==='shop'&&page==='product')?'active':'')+'" href="'+n+'.html">'+n.toUpperCase()+'</a>').join('');
  h.innerHTML='<div class="announcement">무료 각인 서비스 &amp; 2027 신년 다이어리 컬렉션</div><div class="header-main"><button class="menu-toggle" aria-label="메뉴" aria-expanded="false" aria-controls="main-nav">☰</button><a class="brand" href="index.html">PageOne</a><nav id="main-nav" class="main-nav" aria-label="주 메뉴">'+navLinks+'<a class="mobile-account" href="account.html" hidden>'+(loggedIn()?'MY PAGE':'ACCOUNT')+'</a></nav><div class="utilities"><button class="utility search" aria-label="Search" id="open-search"><img alt="" src="assets/search.svg"><span class="utility-label">Search</span></button><a class="utility cart" href="cart.html" id="cart-link" aria-label="Cart 0개"><img alt="" src="assets/cart.svg"><span class="utility-label">Cart</span><span id="cart-count" aria-live="polite">(0)</span></a><a class="utility account" aria-label="Account" href="account.html"><img alt="" src="assets/account.svg"><span class="utility-label">'+(loggedIn()?safe(displayName())+'님':'Account')+'</span></a></div></div><div class="header-divider" aria-hidden="true"><img src="assets/header-divider.svg" alt=""></div>';
  const menu=$('.menu-toggle'),nav=$('#main-nav');
  menu.onclick=()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);$('.mobile-account').hidden=!open;};
  setupSearch();
}
function footer(){
  $('#site-footer').className='footer';
  $('#site-footer').innerHTML='<div class="container footer-inner"><div><a href="index.html" class="brand">PageOne</a><p>매일 한 장, 나만의 속도로</p><div class="support"><h3>고객센터</h3><p>000-1234-1234</p><p>평일 9:00 - 18:00</p><p>점심 12:00 - 13:00</p><p>토 · 일 · 공휴일 휴무</p></div><p class="copyright">© 2026 PageOne. All rights reserved.</p></div><div><h3>브랜드</h3><ul><li><a href="story.html">브랜드 스토리</a></li><li>페이지원의 약속</li><li>오프라인 입점처</li></ul><h3>운영 정책</h3><ul><li>이용 약관</li><li>개인정보 처리 방침</li><li>이용 안내</li><li>각인 서비스 정책</li></ul></div><div><h3>고객안내</h3><ul><li>자주 묻는 질문(FAQ)</li><li>배송 및 교환 · 반품</li><li><a href="guest-order.html">주문 · 배송조회</a></li><li><a href="guest-order.html">비회원 주문 조회</a></li><li>1:1 문의하기</li></ul></div><div><h3>커뮤니티</h3><ul><li>공지사항</li><li><a href="journal.html">기록 저널</a></li><li><a href="reviews.html">사용자 리뷰</a></li><li>이벤트 · 캠페인</li></ul></div><div><h3>협업문의</h3><ul><li>기업 · 단체 대량 구매</li><li>커스텀 각인 · 굿즈 제작</li><li>브랜드 제휴 및 입점 문의</li><li>크리에이터 · 작가 협업</li></ul></div></div>';
}
function card(p, home=false, origin=null){
  const category=CATEGORIES[p.category];
  const photo=home&&p.id==='memo-001'?'assets/home-memo-001.webp':p.thumbnail;
  return '<a class="product-card'+(p.category==='refill'?' refill-card':'')+'" href="'+productURL(p,origin)+'"><img src="'+photo+'" alt="'+safe(p.name)+'" loading="lazy"><p class="product-category">'+(home?'['+category+']':category)+'</p><h3 class="product-name">'+safe(p.name)+'</h3><p class="product-price">'+fmt(p.price)+'</p></a>';
}
function carousel(){
  const strip=$('#hero-strip'), viewport=$('#hero-viewport'), dots=$('#dots'), pause=$('#pause');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let position=0, timer=null, paused=motion.matches, hovering=false, focusWithin=false, touching=false;
  const routes=['diary','memo','tools'];
  const mobile=matchMedia('(max-width: 767px)'), tablet=matchMedia('(max-width: 1199px)');
  let groups=[],buttons=[],previousSize=0;
  function build(){
  const size=mobile.matches?2:tablet.matches?3:5, count=Math.floor(HERO_PHOTOS.length/size);
  if(size===previousSize)return false;
  const first=position*previousSize; previousSize=size;
  strip.style.setProperty('--columns',size);
  // Keep all fifteen images in a single continuous track, split into five-photo pages.
  // Figma: Smart Animate / Ease In And Out / 350ms / After Delay 4s.
  strip.innerHTML=Array.from({length:count},(_,group)=>'<div class="hero-group" data-group="'+group+'">'+
    HERO_PHOTOS.slice(group*size,group*size+size).map((img,i)=>{
      const index=group*size+i+1, category=index>=14?'sticker':routes[Math.floor((index-1)/5)];
      return '<a class="hero-slot hero-slot--'+String(index).padStart(2,'0')+'" href="'+shopURL(category)+'"><img src="'+img+'" alt="'+CATEGORIES[category]+' '+index+'"></a>';
    }).join('')+'</div>').join('');
  dots.innerHTML=Array.from({length:count},(_,i)=>'<button class="dot" aria-label="사진 그룹 '+(i+1)+'" data-index="'+i+'"><span></span></button>').join('');
  groups=[...strip.querySelectorAll('.hero-group')];buttons=[...dots.querySelectorAll('.dot')];
  position=Math.min(count-1,Math.floor(first/size));
  return true;
  }
  build();
  const regroup=()=>{if(!build())return;strip.classList.add('regrouping');update();void strip.offsetWidth;strip.classList.remove('regrouping');start();};
  [mobile,tablet].forEach(m=>{if(m.addEventListener)m.addEventListener('change',regroup);else m.addListener(regroup);});
  function update(){
    strip.style.setProperty('--position',position);
    strip.dataset.position=String(position);
    groups.forEach((group,i)=>{
      group.inert=i!==position;
      group.setAttribute('aria-hidden',String(i!==position));
      if(i===position) group.scrollLeft=0;
    });
    buttons.forEach((btn,i)=>btn.setAttribute('aria-current',String(i===position)));
  }
  function stop(){if(timer!==null)clearTimeout(timer);timer=null;}
  function start(){stop();if(!paused&&!hovering&&!focusWithin&&!touching&&!document.hidden)timer=setTimeout(()=>go(position+1),4000);}
  function go(index){position=(index+groups.length)%groups.length;update();start();}
  function updatePause(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'자동 재생 시작':'자동 재생 일시정지');}
  $('#prev').onclick=()=>go(position-1);$('#next').onclick=()=>go(position+1);
  dots.onclick=e=>{const b=e.target.closest('[data-index]');if(b)go(+b.dataset.index);};
  pause.onclick=()=>{paused=!paused;updatePause();start();};
  $('.carousel').addEventListener('mouseenter',()=>{hovering=true;stop();});
  $('.carousel').addEventListener('mouseleave',()=>{hovering=false;start();});
  viewport.addEventListener('focusin',()=>{focusWithin=true;stop();});
  viewport.addEventListener('focusout',e=>{if(!viewport.contains(e.relatedTarget)){focusWithin=false;start();}});
  viewport.addEventListener('touchstart',()=>{touching=true;stop();},{passive:true});
  const endTouch=()=>{touching=false;start();};
  viewport.addEventListener('touchend',endTouch,{passive:true});
  viewport.addEventListener('touchcancel',endTouch,{passive:true});
  motion.addEventListener('change',e=>{if(e.matches){paused=true;updatePause();start();}});
  document.addEventListener('visibilitychange',start);
  update();updatePause();start();
}
function home(){
  carousel();
  // Use the original display sequence; both tabs point to the common catalog.
  const order={new:['diary-003','diary-004','memo-001','memo-002','memo-003','tools-002','tools-003'],best:['diary-001','diary-002','sticker-001','sticker-002','tools-001','sticker-003','tools-004','sticker-004']};
  function show(tab){$('#featured-grid').innerHTML=order[tab].map(id=>card(byId(id),true)).join('');$('#featured-grid').setAttribute('aria-labelledby',tab);['new','best'].forEach(id=>{const btn=$('#'+id);btn.setAttribute('aria-selected',id===tab);btn.tabIndex=id===tab?0:-1;});}
  $('#new').onclick=()=>show('new');$('#best').onclick=()=>show('best');
  $('.featured-tabs').addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();let t=e.key==='Home'?'new':e.key==='End'?'best':e.target.id==='new'?'best':'new';show(t);$('#'+t).focus();}});
  show('new');
  $('#review-grid').innerHTML=reviewCards();

}
const REVIEWS=[
    ['diary-001','택배 박스 열자마자 좋은 냄새가 난다 했더니 아마 향수를 뿌려셨나봐요! 사용 전부터 기분이 너무 좋았어요','gle***','2026.12.13'],
    ['diary-004','심플한 걸 좋아하는 사람으로서 페이지원 다이어리를 이제 발견한 게 원통할 정도로 마음에 들었어요','luv***','2026.12.01'],
    ['diary-003','줄노트에 내가 원하는대로 적는 걸 좋아하는 사람인데 내지를 내 맘대로 골라서 조합할 수 있어서 좋았어요','erf***','2026.11.29'],
    ['diary-002','작년 이맘때 다이어리 끝까지 써보겠다는 생각으로 샀었고 정말 다 썼어요! 이번에 추가 주문 했어요','nan***','2026.11.28'],
    ['diary-003','[한달후기]제가 좋아하는 사진들을 번갈아가면서 표지에 끼울 수 있어서 늘 새로운 다이어리를 쓰는 거 같아요','han***','2026.12.03'],
    ['tools-005','차분한 색감이 다이어리와 잘 어울리는 거 같아 구매했는데 필기감이 너무 좋아서 요즘엔 이 볼펜만 쓰고 있어요','bin***','2026.10.31']
  ];
const arrows=['01','02','03','04','03','06'];
function reviewCards(indices=REVIEWS.map((_,i)=>i)){return indices.map(i=>{const [id,copy,author,date]=REVIEWS[i];
    const p=byId(id);
    return '<article class="review-card"><div class="review-visual review-visual--'+String(i+1).padStart(2,'0')+'"><img loading="lazy" src="'+REVIEW_PHOTOS[i]+'" alt="'+safe(p.name)+' 사용 예시"></div><div class="review-info"><div class="review-product-row"><div class="review-product-text"><p class="review-product">['+CATEGORIES[p.category]+'] '+safe(p.name)+'</p><p class="review-price">'+fmt(p.price)+'</p></div><a class="review-detail" href="'+productURL(p)+'" aria-label="'+safe(p.name)+' 상품 상세"><img src="assets/review-arrow-'+arrows[i]+'.svg" alt=""></a></div><div class="review-content"><div class="review-rule" aria-hidden="true"><img src="assets/review-divider.svg" alt=""></div><p class="review-rating"><img src="assets/review-rating.svg" alt=""> 5.0</p><p class="review-text">'+safe(copy)+'</p><p class="review-meta">'+author+'<span aria-hidden="true"><img src="assets/review-meta-divider.svg" alt=""></span>'+date+'</p></div></div></article>';
  }).join('');}

function shop(){
  const requested=new URLSearchParams(location.search).get('category');
  const active=Object.hasOwn(CATEGORIES,requested)?requested:'all';
  $('#categories').innerHTML=Object.entries(CATEGORIES).map(([id,name])=>'<a href="'+shopURL(id)+'" '+(active===id?'aria-current="page"':'')+'>'+name+'</a>').join('');
  const products=active==='all'?PRODUCTS:PRODUCTS.filter(p=>p.category===active);
  $('#product-count').textContent=(active==='all'?'전체 상품':CATEGORIES[active])+' '+products.length;
  $('#shop-grid').innerHTML=products.map(p=>card(p,false,active)).join('');
}
// Day48: shared commerce state. Prices are always derived from PRODUCTS.
const CART_KEY='pageone.cart.v1', MAX_QTY=999;
const itemKey=item=>item.productId+'::'+(item.optionId||'');
function validItem(raw){
  const p=byId(raw?.productId);
  if(!p||!Number.isInteger(raw.quantity)||raw.quantity<1||raw.quantity>MAX_QTY)return null;
  const optionId=raw.optionId||null;
  if(p.options.length?!p.options.some(o=>o.id===optionId):optionId!==null)return null;
  return {productId:p.id,optionId,quantity:raw.quantity};
}
function normalizeCart(raw){
  const rows=new Map();
  if(!Array.isArray(raw))return [];
  for(const candidate of raw){
    const item=validItem(candidate);if(!item)continue;
    const key=itemKey(item),old=rows.get(key);
    rows.set(key,{...item,quantity:Math.min(MAX_QTY,item.quantity+(old?.quantity||0))});
  }
  return [...rows.values()];
}
function readCart(){
  try{return normalizeCart(JSON.parse(localStorage.getItem(CART_KEY)||'[]'));}catch{return [];}
}
function writeCart(items){
  try{localStorage.setItem(CART_KEY,JSON.stringify(normalizeCart(items)));return true;}catch{return false;}
}
function addCart(raw){
  const item=validItem(raw);if(!item)return {ok:false,message:'상품, 색상 및 수량을 확인해 주세요.'};
  const rows=readCart(),old=rows.find(r=>itemKey(r)===itemKey(item));
  if(old&&old.quantity+item.quantity>MAX_QTY)return {ok:false,message:'상품별 최대 수량은 999개입니다.'};
  if(old)old.quantity+=item.quantity;else rows.push(item);
  return writeCart(rows)?{ok:true}:{ok:false,message:'장바구니를 저장하지 못했습니다. 브라우저 저장소 설정을 확인해 주세요.'};
}
function changeCart(key,action){
  const rows=readCart(),i=rows.findIndex(r=>itemKey(r)===key);
  if(i<0)return {ok:false,message:'이미 삭제된 상품입니다.'};
  if(action==='remove')rows.splice(i,1);
  else if(action==='plus'&&rows[i].quantity<MAX_QTY)rows[i].quantity++;
  else if(action==='minus'&&rows[i].quantity>1)rows[i].quantity--;
  else return {ok:false,message:'수량 범위를 확인해 주세요.'};
  return writeCart(rows)?{ok:true}:{ok:false,message:'변경사항을 저장하지 못했습니다.'};
}
function totals(items){
  return items.reduce((t,r)=>({count:t.count+r.quantity,amount:t.amount+byId(r.productId).price*r.quantity}),{count:0,amount:0});
}
function updateCartHeader(){
  const count=totals(readCart()).count;
  const icon=$('#cart-count'),link=$('#cart-link');
  if(icon)icon.textContent='('+count+')';
  if(link)link.setAttribute('aria-label','Cart '+count+'개');
}
function categoryOrigin(p,value){return Object.hasOwn(CATEGORIES,value)?value:p.category;}
function selectedItem(params){
  // Do not accept client-supplied prices or unknown options.
  const qty=params.get('quantity');
  if(!qty||!/^\d+$/.test(qty))return null;
  return validItem({productId:params.get('id'),optionId:params.get('option'),quantity:Number(qty)});
}
function checkoutURL(item,from){
  const params=new URLSearchParams({source:'direct',id:item.productId,quantity:String(item.quantity),from});
  if(item.optionId)params.set('option',item.optionId);
  return 'checkout.html?'+params;
}
function optionLabel(p,option){return p.options.find(o=>o.id===option)?.label||'';}
function imageClass(p){return p.category==='refill'?' refill-image':'';}
function productMarkup(p,origin,initialOption,initialQuantity){
  const options=p.options.length?'<fieldset class="detail-options"><legend>색상 <span class="required-label">(필수)</span></legend><div class="color-options">'+p.options.map(o=>'<label class="color-choice"><input type="radio" name="color" value="'+safe(o.id)+'" '+(o.id===initialOption?'checked':'')+'><span class="swatch swatch--'+safe(o.id)+'"></span><span>'+safe(o.label)+'</span></label>').join('')+'</div></fieldset>':'';
  const reference=p.reference?'<section class="reference-card"><img src="'+safe(p.reference.image)+'" alt="'+safe(p.reference.heading)+'" loading="lazy"><div><h3>'+safe(p.reference.heading)+'</h3><p>'+safe(p.reference.description)+'</p></div></section>':'';
  const total=fmt(p.price*initialQuantity);
  return '<div class="detail-top"><a class="outline-button back-to-shop" href="'+shopURL(origin)+'">← 상품 목록으로 돌아가기</a><div class="breadcrumb"><a href="shop.html">SHOP</a> / <a href="'+shopURL(p.category)+'">'+CATEGORIES[p.category]+'</a></div></div><section class="detail-layout"><img class="detail-photo'+imageClass(p)+'" src="'+safe(p.thumbnail)+'" alt="'+safe(p.name)+'"><div class="detail-info"><p class="detail-category">'+CATEGORIES[p.category]+'</p><h1>'+safe(p.name)+'</h1><p class="detail-price">'+fmt(p.price)+'</p><p class="detail-description">'+safe(p.description)+'</p>'+options+'<div class="detail-quantity"><span>수량</span><div class="quantity-stepper"><button type="button" id="qty-minus" aria-label="수량 줄이기" '+(initialQuantity===1?'disabled':'')+'>−</button><output id="quantity" aria-live="polite">'+initialQuantity+'</output><button type="button" id="qty-plus" aria-label="수량 늘리기" '+(initialQuantity===MAX_QTY?'disabled':'')+'>+</button></div><strong id="selected-total">'+total+'</strong></div><div class="detail-actions"><button class="primary" id="buy-now" type="button">구매하기</button><button class="outline-button" id="add-cart" type="button">장바구니 담기</button></div><p id="product-status" class="commerce-status" role="status" aria-live="polite"></p><div id="cart-shortcut" hidden><a href="cart.html" class="text-link">장바구니 확인하기 →</a></div></div></section><section class="product-description"><h2>상품 소개</h2><p>'+safe(p.longDescription)+'</p>'+reference+'</section>';
}
function product(){
  const params=new URLSearchParams(location.search),p=byId(params.get('id'));
  if(!p){$('#main').innerHTML='<div class="commerce-empty"><h1>상품을 찾을 수 없습니다.</h1><a class="primary" href="shop.html">상품 목록으로 돌아가기</a></div>';return;}
  const origin=categoryOrigin(p,params.get('from'));
  let qty=Number(params.get('quantity')||1);
  if(!Number.isInteger(qty)||qty<1||qty>MAX_QTY)qty=1;
  const option=p.options.find(o=>o.id===params.get('option'))?.id||null;
  document.title=p.name+' | PageOne';
  $('#main').innerHTML=productMarkup(p,origin,option,qty);
  const status=(msg,error=false)=>{$('#product-status').textContent=msg;$('#product-status').classList.toggle('error',error);$('#cart-shortcut').hidden=true;};
  const updateQty=()=>{$('#quantity').textContent=qty;$('#selected-total').textContent=fmt(p.price*qty);$('#qty-minus').disabled=qty<=1;$('#qty-plus').disabled=qty>=MAX_QTY;status('');};
  $('#qty-minus').onclick=()=>{qty=Math.max(1,qty-1);updateQty();};
  $('#qty-plus').onclick=()=>{qty=Math.min(MAX_QTY,qty+1);updateQty();};
  document.querySelectorAll('[name=color]').forEach(o=>o.addEventListener('change',()=>status('')));
  const currentItem=()=>{
    const option=$('input[name=color]:checked')?.value||null;
    const item=validItem({productId:p.id,optionId:option,quantity:qty});
    if(!item){status('색상을 선택해 주세요.',true);$('input[name=color]')?.focus();}
    return item;
  };
  $('#add-cart').onclick=()=>{
    const item=currentItem();if(!item)return;
    const result=addCart(item);
    if(result.ok){updateCartHeader();status('장바구니에 담았습니다.');$('#cart-shortcut').hidden=false;}
    else status(result.message,true);
  };
  $('#buy-now').onclick=()=>{const item=currentItem();if(item)location.href=checkoutURL(item,origin);};
}
function cartItemInfo(item){
  const p=byId(item.productId),option=optionLabel(p,item.optionId);
  return '<div class="line-info"><a href="'+productURL(p,p.category,item.optionId)+'" class="line-photo'+imageClass(p)+'"><img src="'+safe(p.thumbnail)+'" alt="'+safe(p.name)+'"></a><div><p class="line-category">'+CATEGORIES[p.category]+'</p><a class="line-name" href="'+productURL(p,p.category,item.optionId)+'">'+safe(p.name)+'</a>'+(option?'<p class="line-option">색상: '+safe(option)+'</p>':'')+'<p class="line-unit">'+fmt(p.price)+'</p></div></div>';
}
function emptyCart(){
  return '<div class="commerce-empty"><h2>장바구니가 비어 있습니다.</h2><p>기록에 함께할 도구를 찾아보세요.</p><a class="primary" href="shop.html">쇼핑하러 가기</a></div>';
}
function cartRowsMarkup(items){
  if(!items.length)return emptyCart();
  return '<div class="cart-table-heading"><span>상품 정보</span><span>수량</span><span>금액</span><span>삭제</span></div>'+items.map(item=>{
    const p=byId(item.productId),key=safe(itemKey(item));
    return '<article class="cart-line" data-key="'+key+'">'+cartItemInfo(item)+'<div class="quantity-stepper"><button type="button" data-action="minus" aria-label="'+safe(p.name)+' 수량 줄이기" '+(item.quantity===1?'disabled':'')+'>−</button><output aria-label="수량">'+item.quantity+'</output><button type="button" data-action="plus" aria-label="'+safe(p.name)+' 수량 늘리기" '+(item.quantity===MAX_QTY?'disabled':'')+'>+</button></div><strong class="line-amount">'+fmt(p.price*item.quantity)+'</strong><button class="remove-line" type="button" data-action="remove" aria-label="'+safe(p.name+(item.optionId?' '+optionLabel(p,item.optionId):''))+' 삭제">×</button></article>';
  }).join('');
}
function summaryMarkup(items,checkoutMode=false){
  const t=totals(items);
  return '<h2>'+ (checkoutMode?'결제 정보':'주문 요약')+'</h2><dl><div><dt>총 상품 수량</dt><dd>'+t.count+'개</dd></div><div><dt>상품 금액</dt><dd>'+fmt(t.amount)+'</dd></div></dl><dl class="summary-total"><div><dt>'+ (checkoutMode?'총 결제 예정 금액':'총 주문 금액')+'</dt><dd>'+fmt(t.amount)+'</dd></div></dl>'+(checkoutMode?'<button class="primary" id="pay-demo" form="checkout-form" type="submit" '+(t.count?'':'disabled')+'>결제하기</button><p class="checkout-note">실제 청구나 배송은 이루어지지 않습니다.</p>':(t.count?'<a class="primary" href="checkout.html">구매하기</a>':'<button class="primary" disabled>구매하기</button>')+'<a class="outline-button" href="shop.html">계속 쇼핑하기</a>');
}
function commerceHeading(title,sub){return '<div class="commerce-heading"><h1 tabindex="-1" id="commerce-title">'+title+'</h1><p>'+sub+'</p></div>';}
function renderCart(){
  const items=readCart();
  $('#cart-list').innerHTML=cartRowsMarkup(items);
  $('#order-summary').innerHTML=summaryMarkup(items);
  updateCartHeader();
}
function cart(){
  $('#main').innerHTML=commerceHeading('CART','장바구니')+'<div class="commerce-layout"><section aria-label="담은 상품"><div id="cart-list"></div><p id="cart-status" class="commerce-status" role="status" aria-live="polite"></p></section><aside id="order-summary" class="order-summary" aria-label="주문 요약"></aside></div>';
  renderCart();
  $('#cart-list').addEventListener('click',e=>{
    const btn=e.target.closest('[data-action]');if(!btn)return;
    const key=btn.closest('[data-key]').dataset.key,action=btn.dataset.action;
    const result=changeCart(key,action);
    if(!result.ok){$('#cart-status').textContent=result.message;return;}
    renderCart();
    $('#cart-status').textContent=action==='remove'?'상품을 삭제했습니다.':'수량과 금액을 변경했습니다.';
    const row=[...document.querySelectorAll('.cart-line')].find(r=>r.dataset.key===key);
    const target=row?.querySelector('[data-action="'+action+'"]:not(:disabled)')||row?.querySelector('button:not(:disabled)')||$('.remove-line')||$('#commerce-title');
    target?.focus();
  });
}
function checkoutItems(params){
  const direct=params.get('source')==='direct';
  const item=direct?selectedItem(params):null;
  return {direct,item,items:direct?(item?[item]:[]):readCart()};
}
function checkoutRowsMarkup(items,direct){
  if(!items.length)return '<div class="commerce-empty checkout-empty"><h2>'+ (direct?'선택한 상품을 확인할 수 없습니다.':'주문할 상품이 없습니다.')+'</h2><p>'+ (direct?'상품 목록에서 다시 선택해 주세요.':'장바구니에 상품을 담은 뒤 결제해 주세요.')+'</p></div>';
  return '<div class="checkout-table-heading"><span>상품 정보</span><span>수량</span><span>금액</span></div>'+items.map(item=>'<article class="checkout-line">'+cartItemInfo(item)+'<p class="checkout-qty">'+item.quantity+'개</p><strong class="line-amount">'+fmt(byId(item.productId).price*item.quantity)+'</strong></article>').join('');
}
function renderCheckout(){
  const params=new URLSearchParams(location.search),{direct,item,items}=checkoutItems(params);
  let back='cart.html',label='← 장바구니로 돌아가기';
  if(params.get('source')==='guest'){back='account.html';label='← 계정 화면으로 돌아가기';}
  if(direct){
    if(item){const p=byId(item.productId);back=productURL(p,categoryOrigin(p,params.get('from')),item.optionId,item.quantity);label='← 상품 상세로 돌아가기';}
    else{back='shop.html';label='← 상품 목록으로 돌아가기';}
  }
  $('#main').innerHTML=commerceHeading('CHECKOUT','주문 및 결제')+'<div class="commerce-layout"><section aria-label="주문 상품"><a href="'+safe(back)+'" class="outline-button checkout-back">'+label+'</a><div class="checkout-items-heading"><h2 class="checkout-items-title">주문 상품</h2><a class="remove-line checkout-close" aria-label="구매 페이지 닫고 돌아가기" href="'+safe(back)+'">×</a></div>'+checkoutRowsMarkup(items,direct)+(items.length?checkoutForm():'')+'</section><aside class="order-summary" aria-label="결제 정보">'+summaryMarkup(items,true)+'</aside></div>';
  updateCartHeader();
  if(items.length)bindCheckout(items,direct);
}
function refreshStoredState(){updateCartHeader();if(page==='cart')renderCart();if(page==='checkout'&&!$('#checkout-form')&&new URLSearchParams(location.search).get('source')!=='direct')renderCheckout();}
// Figma editorial frames and remaining interactive flows (local demo).
const editorialPhotos={writing:'assets/hero-02.webp',binding:'assets/story-binding.webp',journal:'assets/journal-new.webp',detail:'assets/story-detail.webp',diary:'assets/hero-05.webp',planning:'assets/hero-08.webp',decoration:'assets/hero-14.webp',photo:'assets/hero-04.webp',habit:'assets/hero-07.webp',reading:'assets/hero-11.webp',tasks:'assets/hero-09.webp',books:'assets/hero-13.webp'};
const lines=t=>safe(t).replaceAll('\n','<br>');
const photo=(key,label)=>'<img class="editorial-photo" src="'+editorialPhotos[key]+'" alt="'+safe(label)+'">';
const cta=(label,url)=>'<a class="primary" href="'+url+'">'+label+'</a>';
function editorial(name){
  const title=name.toUpperCase(),intro={story:'기록을 처음 시작하는 사람을 위한 PageOne의 이야기.',collection:'기록의 순간과 취향에 맞춰 고른 PageOne의 상품 구성.',archive:'다양한 기록 방식에서 나만의 첫 페이지를 발견해 보세요.',journal:'기록하는 일상에 관한 이야기와, 첫 장을 채우는 방법.'}[name];
  const panel=(key,heading,description,extra='',reverse=false,kind='')=>'<section class="editorial-panel '+kind+(reverse?' reverse':'')+'">'+photo(key,heading)+'<div class="editorial-text"><h2>'+lines(heading)+'</h2><p>'+lines(description)+'</p>'+extra+'</div></section>';
  const end=(h,t,label,url)=>'<section class="editorial-end">'+(h?'<h2>'+h+'</h2>':'')+'<p>'+t+'</p>'+cta(label,url)+'</section>';
  let html='';
  if(name==='story'){
    html=panel('binding','오늘도 딱 한 장,\n당신의 속도로 충분합니다','기록은 완벽하게 채우는 일이 아니라\n지금의 나를 조금씩 발견하는 일입니다.\n\nPageOne은 기록이 처음인 사람도\n자신의 속도로 한 권을 끝낼 수 있도록\n작고 단순한 시작을 제안합니다.','',true,'story-first')+panel('detail','기록에 집중할 수 있도록','불필요한 요소를 덜어낸 표지와 내지.\n어떤 방식으로 기록해도 자연스럽게 어우러지는 색.\n\n하루를 정리하고, 마음을 돌아보고,\n오래 남기고 싶은 순간을 담는 도구를 제안합니다.',cta('기록 예시 둘러보기','archive.html'),false,'story-second')+end('온전히 나를 위한 첫 페이지','정해진 방식은 없습니다. 한 장씩, 내 속도로 시작해 보세요.','내 기록 도구 찾기','shop.html');
  }else if(name==='collection'){
    html=[['diary','첫 기록을 위한 도구','다이어리 하나로 시작하는 기록','간결한 표지와 쓰기 편한 내지.\n첫 장을 부담 없이 펼치고 싶은 날을 위한 구성.','기본형 다이어리, 스트링 다이어리, 북마크'],['planning','매일을 기록하는 습관','하루의 흐름을 가볍게 정리하기','투두와 루틴을 한눈에 확인하고\n작은 계획을 한 페이지씩 쌓아 보세요.','루틴 트래커, 투두 메모패드, 그리드 메모패드'],['decoration','기록의 작은 포인트','소중한 순간을 표시하는 방법','사진 한 장, 날짜 하나, 짧은 메모.\n오늘을 기억하는 나만의 표시를 더해 보세요.','데이트 닷, 마스킹 테이프, 고양이 스티커']].map(([k,h,sub,d,related],i)=>'<section class="editorial-panel collection-panel '+(i===1?'reverse':'')+'">'+photo(k,h)+'<div class="editorial-text"><h2>'+h+'</h2><p class="collection-subtitle">'+sub+'</p><p>'+lines(d)+'</p><p class="editorial-related">함께 쓰기 좋은 도구 · '+related+'</p>'+cta('관련 상품 보러 가기','shop.html')+'</div></section>').join('');
  }else{
    const data=name==='archive'?[['writing','글로 기록하기','한 줄로 남기는 하루','오늘의 기억을 짧은 문장으로 남기는 예시.'],['photo','사진으로 기록하기','사진 한 장으로 기억하기','사진을 붙이고 한 줄을 더해 하루를 기록해요.'],['habit','습관 기록','이번 주의 흐름','작은 루틴을 확인하는 일주일 기록.'],['planning','일상 기록','할 일 가볍게 정리하기','부담 없이 시작하는 오늘의 체크리스트.'],['reading','독서 기록','읽은 문장을 표시하는 법','북마크와 함께 마음에 남은 문장 모으기.'],['decoration','꾸미기','사진과 테이프로 남긴 순간','기록 한쪽에 작은 장면을 더하는 방법.']]:[['photo','기록 가이드','사진으로 시작하는 기록','글이 막힐 때 오늘의 사진을 먼저 붙여 보세요.'],['tasks','생활 속 기록','계획을 세우는 작은 습관','오늘 할 일을 적고, 가장 작은 것부터 시작해요.'],['books','기록 에세이','읽었던 순간을 남기는 법','마음에 남은 문장을 모으는 나만의 독서 기록.']];
    if(name==='journal')html='<section class="editorial-panel journal-feature">'+photo('journal','기록이 처음이라면')+'<div class="editorial-text"><p class="editorial-kicker">기록 가이드</p><h2>기록이 처음이라면,<br>오늘의 한 문장부터</h2><p>무엇부터 적어야 할지 막막할 때,<br>한 권을 끝내는 목표보다 지금의 순간에<br>집중해 보세요. 작은 기록을 쌓는 방법을 소개합니다.</p></div></section>';
    html+='<div class="editorial-grid">'+data.map(([k,c,h,d])=>'<article>'+photo(k,h)+'<p class="editorial-kicker">'+c+'</p><h2>'+h+'</h2><p>'+d+'</p></article>').join('')+'</div>';
    if(name==='archive')html+=end('','마음에 드는 기록 방식부터 가볍게 시작해 보세요.','기록 도구 둘러보기','shop.html');
  }
  $('#main').innerHTML=commerceHeading(title,intro)+html;
}
const POPULAR=['다이어리','스트링 다이어리','메모패드','스티커','북클립','볼펜'];
const normalizeText=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
function matchingProducts(q){
  const words=q.trim().split(/\s+/).map(normalizeText).filter(Boolean),joined=normalizeText(q);
  if(!joined)return [];
  return PRODUCTS.filter(p=>{const hay=normalizeText([p.name,CATEGORIES[p.category],p.description,p.longDescription].join(' '));return hay.includes(joined)||words.every(w=>hay.includes(w));});
}
function setupSearch(){
  document.body.insertAdjacentHTML('beforeend','<dialog id="search-dialog" class="search-dialog" aria-labelledby="search-title"><div class="dialog-heading"><h2 id="search-title">SEARCH</h2><form method="dialog"><button class="dialog-close" aria-label="검색 닫기">×</button></form></div><form class="search-form" action="search.html"><input name="q" id="search-query" maxlength="100" placeholder="검색어를 입력해 주세요." aria-label="검색어"><button aria-label="검색 실행"><img src="assets/search.svg" alt=""></button></form><h3>인기 검색어</h3><div class="popular-grid">'+POPULAR.map(q=>'<a href="search.html?q='+encodeURIComponent(q)+'">'+q+'</a>').join('')+'</div></dialog>');
  const d=$('#search-dialog');$('#open-search').onclick=()=>{d.showModal();$('#search-query').focus();};
  d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});
}
function searchResults(){
  const q=(new URLSearchParams(location.search).get('q')||'').slice(0,100).trim(),matches=matchingProducts(q);
  $('#main').innerHTML=commerceHeading('SEARCH','상품 검색')+'<form class="search-form results-search" action="search.html"><input name="q" maxlength="100" value="'+safe(q)+'" placeholder="검색어를 입력해 주세요." aria-label="검색어"><button aria-label="검색 실행"><img src="assets/search.svg" alt=""></button></form><p class="search-count">'+(q?'“'+safe(q)+'” 검색 결과 '+matches.length+'개':'검색어를 입력해 주세요.')+'</p>'+(matches.length?'<div class="product-grid">'+matches.map(p=>card(p,false,p.category)).join('')+'</div>':'<div class="commerce-empty"><h2>검색 결과가 없습니다.</h2><p>다른 검색어로 검색하거나 전체 상품을 확인해 보세요.</p>'+cta('전체 상품 보기','shop.html')+'</div>');
}
function reviewsPage(){
  const options=[...new Set(REVIEWS.map(r=>r[0]))];
  $('#main').innerHTML=commerceHeading('REVIEW','사용자 리뷰')+'<div class="review-toolbar"><p class="sample-note">디자인에 사용된 예시 리뷰 · '+REVIEWS.length+'개</p><label>상품 <select id="review-filter"><option value="">전체 상품</option>'+options.map(id=>'<option value="'+id+'">'+safe(byId(id).name)+'</option>').join('')+'</select></label></div><div class="reviews" id="review-grid">'+reviewCards()+'</div>';
  $('#review-filter').onchange=e=>{$('#review-grid').innerHTML=reviewCards(REVIEWS.map((r,i)=>r[0]===e.target.value||!e.target.value?i:-1).filter(i=>i>=0));};
}
const DEMO={id:'pageone-example',password:'PageOne-example!',name:'페이지원',email:'demo@example.invalid',phone:'010-0000-0000',address:'예시 주소 123',recipient:'페이지원',shippingPhone:'010-0000-0000',postcode:'00000',addressDetail:'예시 상세 주소'};
const SESSION_KEY='pageone.demo.login.v1',ORDER_KEY='pageone.demo.orders.v1';
const demoNote='';
const PROFILE_KEY='pageone.profiles.v1';
function currentId(){try{return sessionStorage.getItem(SESSION_KEY)||'';}catch{return '';}}
function profiles(){try{return JSON.parse(localStorage.getItem(PROFILE_KEY)||'[]');}catch{return [];}}
function profile(id=currentId()){return profiles().find(p=>p.id===id)||{id};}
function displayName(){const id=currentId();return String(profile(id).name|| (id===DEMO.id?DEMO.name:id)).trim()||id;}
function saveProfile(p){try{localStorage.setItem(PROFILE_KEY,JSON.stringify([...profiles().filter(x=>x.id!==p.id),p]));return true;}catch{return false;}}
const shippingFields=()=>field('받는 분','recipient','받는 분 입력')+field('배송 연락처','shippingPhone','연락처 입력')+field('우편번호','postcode','우편번호 입력')+field('기본 주소','address','기본 주소 입력')+field('상세 주소','addressDetail','상세 주소 입력');
function profileData(d){return Object.fromEntries(['id','name','email','phone','recipient','shippingPhone','postcode','address','addressDetail'].map(k=>[k,String(d[k]||'')]).concat([['marketing',!!d.marketing]]));}
const field=(label,name,placeholder,type='text')=>'<label class="form-field">'+label+'<input name="'+name+'" type="'+type+'" maxlength="100" placeholder="'+placeholder+'" autocomplete="off"></label>';
const demoButton='<button type="button" class="demo-fill">예시 정보로 채우기</button>';
const status='<p class="form-status" role="status" aria-live="polite"></p>';
const backAccount='<a class="text-link" href="account.html">로그인 화면으로 돌아가기</a>';
const formBox=(id,fields,label)=>'<form class="demo-form" novalidate id="'+id+'">'+demoButton+(id==='signup'?fields.replace(/(<label class="form-field">)([^<]+)(<input)/g,'$1<span class="field-caption">$2 <span class="required-label">(필수)</span></span>$3'):fields)+'<button class="primary" type="submit">'+label+'</button>'+status+'</form>';
function feedback(f,msg,error=false){const el=f.querySelector('.form-status');el.textContent=msg;el.classList.toggle('error',error);}
function clearError(el){el.closest('label')?.querySelector('.field-error')?.remove();el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby');}
function validateFields(f,keys){let first;for(const k of keys){const el=f.querySelector('[name="'+k+'"]');if(!el)continue;clearError(el);if(el.type==='checkbox'?el.checked:el.value.trim())continue;const msg=document.createElement('span');msg.className='field-error';msg.id=f.getAttribute('id')+'-error-'+k;msg.textContent=el.type==='checkbox'?'필수 항목에 동의해 주세요.':(el.placeholder.endsWith('주세요.')?el.placeholder:el.placeholder.replace(/ 입력$/,'')+'을(를) 입력해 주세요.');el.closest('label').append(msg);el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',msg.id);first??=el;}if(first){first.focus();return false;}return true;}
function bindValidation(f){for(const el of f.querySelectorAll('input')){const clear=()=>{if(el.type==='checkbox'?el.checked:el.value.trim())clearError(el);};el.addEventListener('input',clear);el.addEventListener('change',clear);}}
function logoutConfirm(){const d=document.createElement('dialog');d.className='logout-dialog';d.setAttribute('aria-labelledby','logout-title');d.innerHTML='<div class="dialog-heading"><h2 id="logout-title">로그아웃</h2><button type="button" class="dialog-close" aria-label="닫기">×</button></div><p>로그아웃 하시겠습니까?</p><div class="logout-actions"><button class="outline-button" data-cancel>취소</button><button class="primary" data-confirm>로그아웃</button></div>';document.body.append(d);d.querySelector('.dialog-close').onclick=d.querySelector('[data-cancel]').onclick=()=>d.close();d.querySelector('[data-confirm]').onclick=()=>{sessionStorage.removeItem(SESSION_KEY);location.href='index.html';};d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});d.addEventListener('close',()=>d.remove());d.showModal();d.querySelector('[data-cancel]').focus();}
function joinComplete(){if(!sessionStorage.getItem('pageone.joined')){location.replace('join.html');return;}$('#main').innerHTML=commerceHeading('JOIN COMPLETE','회원가입 완료')+'<section class="join-complete"><span class="join-check" aria-hidden="true">✓</span><h2>회원가입이 완료되었습니다.</h2><p>PageOne과 함께하는 새로운 시작, 오늘도 당신의 속도로 기록해 보세요.</p><div class="order-actions"><a class="outline-button" href="index.html">첫 화면으로 돌아가기</a><a class="primary" href="account.html">로그인하기</a></div></section>';}
function loggedIn(){try{return !!currentId();}catch{return false;}}
function setLogin(id=DEMO.id){try{sessionStorage.setItem(SESSION_KEY,id||DEMO.id);return true;}catch{return false;}}
function demoMatch(data,keys){return keys.every(k=>String(data[k]||'').trim()===DEMO[k==='confirm'?'password':k]);}
function formData(f){return Object.fromEntries(new FormData(f));}
function fillDemo(f,orderId){for(const el of f.querySelectorAll('input')){if(el.type==='checkbox'){el.checked=el.name!=='marketing';el.dispatchEvent(new Event('change'));continue;}const value=el.name==='confirm'?DEMO.password:el.name==='orderId'?orderId:DEMO[el.name];if(value!==undefined)el.value=value;el.dispatchEvent(new Event('input'));}}
function accountPage(which){
  const head={account:['ACCOUNT','로그인 및 회원 서비스'],join:['JOIN','회원가입'],'find-account':['FIND ACCOUNT','아이디 · 비밀번호 찾기'],'guest-order':['GUEST ORDER','비회원 주문조회']}[which];
  let body='';
  const id=field('아이디','id','아이디를 입력해 주세요.'),pw=field('비밀번호','password','비밀번호를 입력해 주세요.','password'),nm=field('이름','name','이름을 입력해 주세요.'),em=field('이메일','email','이메일 주소를 입력해 주세요.','email'),tel=field('휴대전화 번호','phone','휴대전화 번호를 입력해 주세요.','tel');
  if(which==='account'&&loggedIn()){myPage();return;}
  if(which==='account'){
    body='<div class="account-layout"><section><h2>회원 로그인</h2>'+(loggedIn()?'<p>로그인했습니다.</p><button id="logout" class="outline-button">로그아웃</button>':formBox('login',id+pw,'로그인')+'<a class="text-link" href="find-account.html">아이디 · 비밀번호 찾기</a>')+'</section><section class="account-side"><article><h2>아직 PageOne 회원이 아니신가요?</h2><a class="outline-button" href="join.html">회원가입</a></article><article><h2>비회원 주문</h2><p>회원가입 없이도 상품을 주문할 수 있어요.</p><a class="outline-button" href="'+(readCart().length?'checkout.html?source=guest':'shop.html')+'">비회원으로 주문하기</a></article><article><h2>비회원 주문조회</h2><p>주문번호와 연락처로 주문 내역을 확인하세요.</p><a class="outline-button" href="guest-order.html">주문조회</a></article></section></div>';
  }else if(which==='join'){
    body='<section class="account-single"><h2>PageOne 회원가입</h2>'+formBox('signup',id+pw+field('비밀번호 확인','confirm','비밀번호를 다시 입력해 주세요.','password')+nm+em+tel+'<h2>배송 정보</h2>'+shippingFields()+'<fieldset class="demo-agreement"><legend>필수 동의</legend><label><input type="checkbox" name="terms" required> 이용약관 동의 (필수)</label><label><input type="checkbox" name="privacy" required> 개인정보 수집 및 이용 동의 (필수)</label><label><input type="checkbox" name="marketing"> 이메일 및 SMS 수신 동의 (선택)</label></fieldset>','가입하기')+backAccount+'</section>';
  }else if(which==='find-account'){
    body='<div class="find-tabs" role="group" aria-label="계정 찾기"><button type="button" data-find="0" aria-pressed="true">아이디 찾기</button><button type="button" data-find="1" aria-pressed="false">비밀번호 재설정</button></div><div class="account-layout find-layout"><section><h2>아이디 찾기</h2><p>가입 시 등록한 정보로 아이디를 확인하세요.</p>'+formBox('find-id',nm+em,'아이디 찾기')+'</section><section><h2>비밀번호 재설정</h2><p>가입 정보를 확인하고 비밀번호를 재설정하세요.</p>'+formBox('reset',id+em,'재설정 링크 받기')+'</section></div><div class="account-back">'+backAccount+'</div>';
  }else{
    body='<section class="account-single"><h2>비회원 주문조회</h2><p>주문 시 입력한 정보를 입력해 주세요.</p>'+formBox('lookup',field('주문번호','orderId','주문번호를 입력해 주세요.')+field('주문자 이름','name','주문자 이름을 입력해 주세요.')+field('휴대전화 번호','phone','주문 시 입력한 번호를 입력해 주세요.','tel'),'주문조회')+'<div id="lookup-result"></div>'+backAccount+'</section>';
  }
  $('#main').innerHTML=commerceHeading(...head)+demoNote+body;
  if(which==='account'){const joined=sessionStorage.getItem('pageone.joined');if(joined){const f=$('#login');f.querySelector('[name=id]').value=joined;feedback(f,'회원가입이 완료되었습니다.');sessionStorage.removeItem('pageone.joined');}}
  if(which==='find-account'){const tabs=[...document.querySelectorAll('[data-find]')],panels=[...document.querySelectorAll('.find-layout>section')];const mq=typeof matchMedia==='function'?matchMedia('(max-width: 767px)'):null;let selected=0;const show=()=>{panels.forEach((p,i)=>p.hidden=!!mq?.matches&&i!==selected);tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===selected)));};tabs.forEach((t,i)=>t.onclick=()=>{selected=i;show();});mq?.addEventListener('change',show);show();}
  if(which==='guest-order'){const id=new URLSearchParams(location.search).get('id');if(id&&readOrders().some(o=>o.id===id))fillDemo($('#lookup'),id);}
  if($('#logout'))$('#logout').onclick=()=>{try{sessionStorage.removeItem(SESSION_KEY);}catch{}location.reload();};
  for(const f of document.querySelectorAll('.demo-form')){
    bindValidation(f);f.querySelector('.demo-fill').onclick=()=>fillDemo(f,readOrders()[0]?.id||'');
    f.onsubmit=e=>{e.preventDefault();const d=formData(f), formId=f.getAttribute('id');
      if(!validateFields(f,({login:['id','password'],signup:['id','password','confirm','name','email','phone','recipient','shippingPhone','postcode','address','addressDetail','terms','privacy'],'find-id':['name','email'],reset:['id','email'],lookup:['orderId','name','phone']})[formId]||[]))return;
      if(formId==='lookup'){const o=readOrders().find(o=>o.id===String(d.orderId).trim())||readOrders()[0];$('#lookup-result').innerHTML='';if(!o)return feedback(f,'아직 주문 내역이 없습니다.');feedback(f,'주문을 확인했습니다.');$('#lookup-result').innerHTML=orderMarkup(o);return;}
      const keys={login:['id','password'],signup:['id','password','confirm','name','email','phone'],'find-id':['name','email'],reset:['id','email']}[formId];
      
      if(formId==='signup'){if(!d.terms||!d.privacy)return feedback(f,'필수 동의 항목을 확인해 주세요.',true);d.id=String(d.id||DEMO.id).trim()||DEMO.id;if(!saveProfile(profileData(d)))return feedback(f,'저장할 수 없습니다.',true);sessionStorage.removeItem(SESSION_KEY);sessionStorage.setItem('pageone.joined',d.id);location.href='join-complete.html';return;}
      if(formId==='login'){if(!setLogin(String(d.id||DEMO.id).trim()))return feedback(f,'브라우저 저장소를 사용할 수 없습니다.',true);location.href='account.html';return;}
      if(formId==='find-id')feedback(f,'아이디: '+DEMO.id);
      if(formId==='reset')feedback(f,'새 비밀번호: '+DEMO.password+' (실제 이메일은 발송하지 않습니다.)');
    };
  }
}
function myPage(){
 const p=profile(), orders=readOrders().filter(o=>o.owner===currentId());
 const info=field('이름','name','이름 입력')+field('이메일','email','이메일 입력')+field('연락처','phone','연락처 입력');
 $('#main').innerHTML=commerceHeading('MY PAGE','나의 기록과 주문을 한곳에서 확인하세요.')+'<div class="my-page"><div class="my-welcome"><h2>'+safe(displayName())+'님, 반갑습니다.</h2><button class="demo-fill" id="logout">로그아웃</button><p>오늘도 당신의 속도로 기록해 보세요.</p></div><div class="my-stats"><div><strong>'+orders.length+'</strong>전체 주문</div><div><strong>'+orders.filter(o=>orderStage(o)==='결제 완료').length+'</strong>결제 완료</div><div><strong>'+orders.filter(o=>orderStage(o)==='배송 완료').length+'</strong>배송 완료</div></div><section id="orders"><h2>주문 내역</h2>'+(orders.length?orders.map(o=>'<details><summary>'+safe(o.id)+' · '+fmt(totals(o.items).amount)+(orderStage(o)==='취소 완료'?' · 취소 완료':'')+'</summary>'+managedOrderMarkup(o)+'</details>').join(''):'<p>아직 주문 내역이 없습니다.</p>')+'</section><section><h2>내 정보 및 배송지 관리</h2><form id="profile-edit" class="demo-form" novalidate>'+info+'<h2>배송지 관리</h2>'+shippingFields()+'<label><input type="checkbox" name="marketing"> 이메일 및 SMS 수신 동의 (선택)</label><button class="primary">저장하기</button>'+status+'</form></section></div>';
 const f=$('#profile-edit');for(const el of f.querySelectorAll('input')){if(el.type==='checkbox')el.checked=!!p[el.name];else el.value=p[el.name]||'';}
 f.onsubmit=e=>{e.preventDefault();const ok=saveProfile(profileData({...formData(f),id:currentId()}));feedback(f,ok?'저장되었습니다.':'저장하지 못했습니다.');if(ok){$('.my-welcome h2').textContent=displayName()+'님, 반갑습니다.';$('.utility.account .utility-label').textContent=displayName()+'님';}};
 $('#logout').onclick=logoutConfirm;
 bindOrderManagement();
}

const ORDER_STAGES=['결제 완료','상품 준비 중','배송 중','배송 완료'];
function orderStage(o,now=Date.now()) {return ['취소 완료','반품 신청'].includes(o.state)?o.state:ORDER_STAGES[Math.min(3,Math.max(0,Math.floor((now-o.time)/60000)))];}
function orderAllowed(o,action){const stage=orderStage(o);return action==='cancel'?ORDER_STAGES.slice(0,2).includes(stage):action==='return'?ORDER_STAGES.includes(stage):stage!=='취소 완료';}
function changeOrder(id,action,reason='',detail=''){const rows=readOrders(),o=rows.find(r=>r.id===id&&r.owner===currentId()&&currentId());if(!o||!['cancel','return'].includes(action)||!orderAllowed(o,action)||(action==='return'&&orderStage(o)!=='배송 완료')||!reason||(reason==='기타'&&!detail.trim()))return false;o.state=action==='cancel'?'취소 완료':'반품 신청';if(action==='return'){o.returnReason=reason;o.returnDetail=detail;}else{o.cancelReason=reason;o.cancelDetail=detail;}try{localStorage.setItem(ORDER_KEY,JSON.stringify(rows));return true;}catch{return false;}}
function managedOrderMarkup(o){const canceled=orderStage(o)==='취소 완료';return orderMarkup(o).replace('<h2>주문번호</h2>','<div class="managed-heading"><h2>주문번호</h2><span>'+safe(orderStage(o))+'</span>'+(canceled?'<button class="remove-canceled" data-delete-order="'+safe(o.id)+'" aria-label="취소된 주문 삭제">×</button>':'')+'</div>').replace('</p></div><p>주문일:', '</p><button type="button" class="copy-order-inline" data-order-copy="'+safe(o.id)+'">복사</button></div><p>주문일:').replace(/<\/div>$/, '<div class="manage-actions">'+[['cancel','주문 취소'],['return','반품 신청'],['track','배송 조회']].map(([a,label])=>'<button type="button" class="outline-button" data-order-action="'+a+'" data-order-id="'+safe(o.id)+'" '+(orderAllowed(o,a)?'':'disabled')+'>'+label+'</button>').join('')+'</div></div>');}
function bindOrderManagement(){const root=$('#orders');root.onclick=async e=>{const del=e.target.closest('[data-delete-order]');if(del){deleteCanceledDialog(del.dataset.deleteOrder);return;}const copy=e.target.closest('[data-order-copy]');if(copy){try{await navigator.clipboard.writeText(copy.dataset.orderCopy);copy.textContent='복사 완료';setTimeout(()=>copy.textContent='복사',1800);}catch{copy.textContent='복사 실패';}return;}const b=e.target.closest('[data-order-action]');if(!b||b.disabled)return;const o=readOrders().find(r=>r.id===b.dataset.orderId&&r.owner===currentId());if(o&&orderAllowed(o,b.dataset.orderAction))orderDialog(o,b.dataset.orderAction);};}
function deleteCanceled(id){const rows=readOrders();if(!currentId()||!rows.some(o=>o.id===id&&o.owner===currentId()&&orderStage(o)==='취소 완료'))return false;try{localStorage.setItem(ORDER_KEY,JSON.stringify(rows.filter(o=>o.id!==id||o.owner!==currentId())));return true;}catch{return false;}}
function deleteCanceledDialog(id){const d=document.createElement('dialog');d.className='logout-dialog';d.setAttribute('aria-label','주문 내역 삭제');d.innerHTML='<div class="dialog-heading"><h2>주문 내역 삭제</h2><button class="dialog-close" aria-label="닫기">×</button></div><p>취소된 주문 내역을 삭제하시겠습니까?</p><p>삭제한 주문 내역은 복구할 수 없습니다.</p><div class="logout-actions"><button class="outline-button" data-close>닫기</button><button class="primary" data-delete>삭제하기</button></div>';document.body.append(d);d.querySelector('.dialog-close').onclick=d.querySelector('[data-close]').onclick=()=>d.close();d.querySelector('[data-delete]').onclick=()=>{if(deleteCanceled(id)){d.close();myPage();}else d.querySelector('p').textContent='삭제할 수 없습니다.';};d.addEventListener('close',()=>d.remove());d.showModal();}
function orderDialog(o,action){const d=document.createElement('dialog');d.className='logout-dialog order-dialog';const title={cancel:'주문 취소',return:'반품 신청',track:'배송 조회'}[action];d.setAttribute('aria-label',title);const stage=orderStage(o);const body=action!=='track'?'<p>'+title+' 사유를 선택해 주세요.</p><fieldset class="return-reasons">'+(action==='cancel'?['단순 변심','상품 및 옵션 변경','배송 정보 변경','결제 수단 변경','기타']:['단순 변심','상품 불량 및 파손','주문 상품과 다름','기타']).map(r=>'<label><input type="radio" name="reason" value="'+r+'"> '+r+'</label>').join('')+'</fieldset><textarea placeholder="상세 사유를 입력해 주세요. (선택)" aria-label="상세 사유"></textarea>':'<ol class="shipping-steps">'+ORDER_STAGES.map((r,i)=>'<li class="'+(i<= (stage==='반품 신청'?3:ORDER_STAGES.indexOf(stage))?'done':'')+'">'+r+'</li>').join('')+'</ol><p>현재 상태: '+safe(stage)+'</p><small>'+safe(({'결제 완료':'주문이 정상적으로 접수되었습니다.','상품 준비 중':'주문하신 상품을 준비하고 있습니다.','배송 중':'주문하신 상품이 배송 중입니다.','배송 완료':'상품 배송이 완료되었습니다.','반품 신청':'반품 신청이 접수되었습니다.'})[stage]||'')+'</small>';d.innerHTML='<div class="dialog-heading"><h2>'+title+'</h2><button type="button" class="dialog-close" aria-label="닫기">×</button></div>'+body+'<p class="order-dialog-error" role="status"></p><div class="logout-actions"><button class="outline-button" data-close>닫기</button>'+(action==='track'?'':'<button class="primary" data-apply>'+(action==='return'?'확인':title)+'</button>')+'</div>';document.body.append(d);d.querySelector('.dialog-close').onclick=d.querySelector('[data-close]').onclick=()=>d.close();const apply=d.querySelector('[data-apply]');if(apply)d.querySelectorAll('[name=reason]').forEach(r=>r.onchange=()=>{d.querySelector('textarea').placeholder=r.value==='기타'?'상세 사유를 입력해 주세요. (필수)':'상세 사유를 입력해 주세요. (선택)';});if(apply)apply.onclick=()=>{const reason=d.querySelector('[name=reason]:checked')?.value||'';if(!reason){d.querySelector('.order-dialog-error').textContent=title+' 사유를 선택해 주세요.';return;}if(reason==='기타'&&!d.querySelector('textarea').value.trim()){d.querySelector('.order-dialog-error').textContent='상세 사유를 입력해 주세요.';return;}if(action==='return'&&orderStage(o)!=='배송 완료'){d.querySelector('.order-dialog-error').textContent='아직 배송이 완료되지 않은 상품입니다. 반품은 배송 완료 후 신청할 수 있습니다.';return;}if(!changeOrder(o.id,action,reason,d.querySelector('textarea')?.value||'')){d.querySelector('.order-dialog-error').textContent='처리할 수 없습니다. 주문 상태를 확인해 주세요.';return;}d.close();const details=[...document.querySelectorAll('#orders details')];const index=details.findIndex(x=>x.querySelector('[data-order-id]')?.dataset.orderId===o.id);myPage();document.querySelectorAll('#orders details')[index]?.setAttribute('open','');};d.addEventListener('close',()=>d.remove());d.showModal();}

function readOrders(){try{const rows=JSON.parse(localStorage.getItem(ORDER_KEY)||'[]');return Array.isArray(rows)?rows.filter(r=>r&&/^PO-(?:DEMO-)?[A-Z0-9-]+$/.test(r.id)&&Number.isFinite(r.time)&&Array.isArray(r.items)&&r.items.length&&r.items.every(validItem)).map(r=>({id:r.id,time:r.time,items:normalizeCart(r.items),owner:r.owner||'',state:r.state||'',returnReason:r.returnReason||'',returnDetail:r.returnDetail||'',cancelReason:r.cancelReason||'',cancelDetail:r.cancelDetail||'',method:r.method||''})):[];}catch{return [];}}
const PAYMENT_METHODS=['신용·체크카드','계좌이체','무통장 입금','카카오페이','네이버페이','토스페이'];
function createOrder(items,direct,method=PAYMENT_METHODS[0]){
  if(!PAYMENT_METHODS.includes(method))return {ok:false,message:'결제 수단을 선택해 주세요.'};
  const valid=normalizeCart(items);if(!valid.length)return {ok:false,message:'주문 상품을 확인해 주세요.'};
  const old=readOrders(),id='PO-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,7).toUpperCase(),order={id,time:Date.now(),items:valid,owner:currentId(),method};
  try{localStorage.setItem(ORDER_KEY,JSON.stringify([order,...old]));}catch{return {ok:false,message:'주문을 저장하지 못했습니다.'};}
  if(!direct){const remaining=readCart().map(r=>({...r,quantity:r.quantity-(valid.find(v=>itemKey(v)===itemKey(r))?.quantity||0)})).filter(r=>r.quantity>0);if(!writeCart(remaining)){try{localStorage.setItem(ORDER_KEY,JSON.stringify(old));}catch{}return {ok:false,message:'장바구니를 갱신하지 못했습니다. 다시 확인해 주세요.'};}}
  return {ok:true,order};
}
function checkoutForm(){
  return '<section class="checkout-form-section"><h2>배송 정보</h2>'+demoNote+'<form id="checkout-form" class="demo-form" novalidate>'+(loggedIn()?'<button type="button" class="demo-fill" id="fill-own">내 정보 채우기</button>':'')+demoButton+field('받는 분','name','이름을 입력해 주세요.')+field('연락처','phone','연락처를 입력해 주세요.','tel')+field('배송지','address','배송 주소를 입력해 주세요.')+'<fieldset class="demo-agreement payment-methods"><legend>결제 수단</legend>'+PAYMENT_METHODS.map((m,i)=>'<label><input type="radio" name="method" value="'+m+'" '+(i===0?'checked':'')+'><span>'+m+'</span></label>').join('')+'</fieldset>'+status+'</form></section>';
}
function bindCheckout(items,direct){
  const form=$('#checkout-form');if(!form)return;bindValidation(form);
  form.querySelector('.demo-fill:not(#fill-own)')?.addEventListener('click',()=>fillDemo(form));
  form.querySelector('#fill-own')?.addEventListener('click',()=>{const p=profile();if(!p.address&&!p.recipient&&!p.name&&!p.shippingPhone&&!p.phone){feedback(form,'MY PAGE에서 배송지를 등록해 주세요.');return;}for(const [k,v] of Object.entries({name:p.recipient||p.name,phone:p.shippingPhone||p.phone,address:[p.postcode,p.address,p.addressDetail].filter(Boolean).join(' ')})){form.elements[k].value=v||'';form.elements[k].dispatchEvent(new Event('input'));}feedback(form,'내 정보를 채웠습니다.');});
  form.onsubmit=e=>{e.preventDefault();if(!validateFields(form,['name','phone','address']))return;
    if(!direct&&JSON.stringify(readCart())!==JSON.stringify(items)){renderCheckout();const updated=$('#checkout-form');if(updated)feedback(updated,'장바구니가 변경되었습니다. 다시 확인해 주세요.',true);return;}
    const btn=$('#pay-demo');btn.disabled=true;const result=createOrder(items,direct,form.querySelector('[name="method"]:checked')?.value);
    if(!result.ok){btn.disabled=false;return feedback(form,result.message,true);}location.href='order-complete.html?id='+encodeURIComponent(result.order.id);
  };
}
function orderMarkup(o,withCopy=false){
  const t=totals(o.items), canceled=orderStage(o)==='취소 완료';return '<div class="order-record"><h2>주문번호</h2><div class="order-id-row"><p class="order-id">'+safe(o.id)+'</p>'+(withCopy?'<button type="button" class="copy-order-inline" id="copy-order">복사</button><span class="copy-status" id="copy-status" role="status"></span>':'')+'</div><p>주문일: '+new Date(o.time).toLocaleString('ko-KR')+'</p>'+(o.method?'<p>결제 수단: '+safe(o.method)+'</p>':'')+'<div class="order-record-lines'+(canceled?' canceled-lines':'')+'">'+checkoutRowsMarkup(o.items,true)+(canceled?'<p class="canceled-label">취소된 상품</p>':'')+'</div><p class="order-record-total">'+(canceled?'취소 금액':'총 결제 금액')+' <strong>'+fmt(t.amount)+'</strong></p></div>';
}
function orderComplete(){
  const id=new URLSearchParams(location.search).get('id'),o=readOrders().find(r=>r.id===id);
  $('#main').innerHTML=commerceHeading('ORDER COMPLETE','주문 완료')+(o?'<div class="order-complete"><h2>주문이 완료되었습니다.</h2>'+orderMarkup(o,true)+'<div class="order-actions">'+(loggedIn()?cta('주문 내역 보기','account.html#orders'):cta('비회원 주문조회','guest-order.html?id='+encodeURIComponent(o.id)))+'<a class="outline-button" href="shop.html">계속 쇼핑하기</a></div></div>':'<div class="commerce-empty"><h2>주문을 찾을 수 없습니다.</h2>'+cta('상품 목록으로 돌아가기','shop.html')+'</div>');
  if(o){const button=$('#copy-order'),status=$('#copy-status');let timer;button.onclick=async()=>{try{await navigator.clipboard.writeText(o.id);button.textContent='복사 완료';status.textContent='주문번호를 복사했습니다.';clearTimeout(timer);timer=setTimeout(()=>{button.textContent='복사';status.textContent='';},1800);}catch{status.textContent='복사할 수 없습니다. 주문번호를 직접 선택해 복사해 주세요.';}};}
}

function resetPreviewOnce(){
  const key='pageone.preview.reset.v10';
  try{if(localStorage.getItem(key))return;localStorage.removeItem(CART_KEY);localStorage.removeItem(ORDER_KEY);localStorage.setItem(key,'1');}catch{}
}
resetPreviewOnce();
header();footer();updateCartHeader();
if(page==='home')home();else if(page==='shop')shop();else if(page==='product')product();else if(page==='cart')cart();else if(page==='checkout')renderCheckout();else if(['story','collection','archive','journal'].includes(page))editorial(page);else if(page==='search')searchResults();else if(page==='reviews')reviewsPage();else if(page==='order-complete')orderComplete();else if(page==='join-complete')joinComplete();else if(['account','join','find-account','guest-order'].includes(page))accountPage(page);
window.addEventListener('storage',e=>{if(e.key===CART_KEY||e.key===null)refreshStoredState();});
window.addEventListener('pageshow',e=>{if(e.persisted&&page==='checkout')renderCheckout();else refreshStoredState();});
