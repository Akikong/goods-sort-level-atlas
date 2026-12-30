'use strict';
(() => {
 const products=window.ATLAS_PRODUCTS;
 let productId='goodssort', product=products[productId], levels=product.levels, meta=product.meta;
 const $=id=>document.getElementById(id);
 const asset=path=>window.ATLAS_ASSETS?.[path]||path;
 const number=n=>String(n).padStart(3,'0');
 const lockSummary=l=>l.adLocks==null?'按实机画面记录':l.adLocks?`广告锁柜 ${l.adLocks} 处`:'无广告锁柜记录';
 const motionLabel=l=>l.tags.includes('动态货架')?'动态货架':'传送带';
 const board=l=>l.boardPicture||`assets/imported-050/${number(l.id)}-board.jpg`;
 let overview='shots', current=0, mode='board';
 const selected=new Set();
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

 function annotated(l){
   let marks=(l.lockMarks||[]).map(([x,y],i)=>`<g><circle cx="${x}" cy="${y}" r="20" fill="#fff4dd" fill-opacity=".2" stroke="#fb9f26" stroke-width="3"/><rect x="${x-23}" y="${y-43}" width="46" height="21" rx="5" fill="#805316"/><text x="${x}" y="${y-28}" fill="white" text-anchor="middle" font-size="11">AD ${i+1}</text></g>`).join('');
   for(const [horizontal,pos,direction] of l.movementEvidence||[]){
    let x1,y1,x2,y2;
    if(horizontal){x1=direction===1?420:60;x2=direction===1?60:420;y1=y2=pos;}
    else{x1=x2=pos;y1=direction===3?650:130;y2=direction===3?130:650;}
    const tip=horizontal?`${x2+(x2>x1?-11:11)},${y2-8} ${x2},${y2} ${x2+(x2>x1?-11:11)},${y2+8}`:`${x2-8},${y2+(y2>y1?-11:11)} ${x2},${y2} ${x2+8},${y2+(y2>y1?-11:11)}`;
    marks+=`<g stroke="#24d69e" stroke-width="4" fill="none"><path d="M${x1} ${y1}L${x2} ${y2}"/><polyline points="${tip}"/></g>`;
   }
   return `<svg class="shelf-map annotated-map" viewBox="0 0 ${l.width} ${l.height}" role="img" aria-label="第${number(l.id)}关主图参考"><title>${l.sampleKind==='live'?'实采主图参考；未补画未知货架结构。':'圈线标注来自同事分享版；未补画未知货架结构。'}</title><image href="${esc(asset(l.picture))}" width="${l.width}" height="${l.height}"/>${marks}</svg>`;
 }
 function structure(l){
   if(!Array.isArray(l.grid))return annotated(l);
   const cellW=94,cellH=72,gap=5,pad=19;
   let maxY=Math.max(...l.grid.map(c=>c[1]))+1;
   if(l.moving)maxY+=.9;
   const H=maxY*(cellH+gap)+pad*2+24,W=3*(cellW+gap)+pad*2;
   let parts=l.grid.map(([x,y],i)=>{
     const X=pad+x*(cellW+gap),Y=pad+y*(cellH+gap),locked=l.locks?.includes(i);
     return `<g><rect x="${X}" y="${Y}" width="${cellW}" height="${cellH}" rx="4" fill="${locked?'#e5e8ed':'#efe4cd'}" stroke="${locked?'#82959d':'#bfa278'}" stroke-width="2"/><path d="M${X+4} ${Y+cellH-8}h${cellW-8}" stroke="#d5bf98" stroke-width="4"/>${locked?`<path d="M${X+8} ${Y+16}L${X+cellW/2} ${Y+37}L${X+cellW-8} ${Y+16}" fill="none" stroke="#899ca2" stroke-width="5"/><rect x="${X+cellW/2-13}" y="${Y+28}" width="26" height="22" rx="4" fill="#55756c"/><text x="${X+cellW/2}" y="${Y+44}" fill="#fff" text-anchor="middle" font-size="13">4</text>`:`<text x="${X+10}" y="${Y+19}" fill="#8b806b" font-size="9">${String(i+1).padStart(2,'0')}</text>`}</g>`;
   }).join('');
   if(l.singles)parts+=l.singles.map(([x,y])=>{
    const X=pad+x*(cellW+gap)+20,Y=pad+y*(cellH+gap);
    return `<g><rect x="${X}" y="${Y}" width="54" height="51" rx="4" fill="#e4eddd" stroke="#86a07e" stroke-width="2"/><text x="${X+27}" y="${Y+31}" text-anchor="middle" font-size="17" fill="#45654e">3</text><path d="M${X} ${Y+49}h54" stroke="#4f9675" stroke-width="5"/></g>`;
   }).join('');
   if(l.moving){const Y=pad+(maxY-.77)*(cellH+gap);parts+=`<g stroke="#87a18f" stroke-width="2" fill="#deeadb"><rect x="${pad}" y="${Y}" width="80" height="26" rx="3"/><rect x="${pad+125}" y="${Y}" width="80" height="26" rx="3"/><rect x="${pad+250}" y="${Y}" width="40" height="26" rx="3"/><path d="M${pad+20} ${Y+39}h250m-7-4 7 4-7 4" fill="none" stroke-dasharray="4 3"/></g>`;}
   return `<svg class="shelf-map" viewBox="0 0 ${W} ${H}" role="img" aria-label="第${l.id}关货架结构示意"><title>第${l.id}关：${esc(l.title)}，${l.cells}处可见结构${l.moving?'，另有底部移动架':''}</title>${parts}<text x="${W/2}" y="${H-3}" font-size="9" fill="#788071" text-anchor="middle">${l.locks?'深色格为锁链格 · 数字4为实机标记':l.singles?'绿色窄格为独立单格 · 数字3为实机标记':l.moving?'底部移动架仅示意可见部分':'货架结构示意 · 非商品位置图'}</text></svg>`;
 }
 function renderGrid(){
   const tag=$('tag-filter').value,n=$('level-filter').value;
   const shown=levels.filter(l=>(!tag||l.tags.includes(tag))&&(!n||l.id===Number(n)));
   $('visible-count').textContent=`显示 ${shown.length} / ${levels.length} 关`;
   $('level-grid').innerHTML=shown.map(l=>`<article class="level-card ${selected.has(l.id)?'selected':''}" data-id="${l.id}"><button type="button" class="card-open" data-open="${l.id}" aria-label="查看第${number(l.id)}关 ${esc(l.title)}"><div class="card-ident"><span class="card-index">${number(l.id)}</span><span class="card-source">${l.motionPicture?'含移动对照':l.guidePicture?'含教学原图':'实机主图'}</span></div><div class="card-image">${overview==='shots'?`<img src="${asset(board(l))}" alt="第${number(l.id)}关${esc(l.title)}的实机布局" loading="lazy">`:`<div class="map-wrap">${structure(l)}</div>`}</div><div class="card-content"><h3>${esc(l.title)}</h3><p class="card-sub">${lockSummary(l)}${l.movement?' · '+motionLabel(l):''}</p></div></button><div class="card-bottom"><span>${esc(l.feature)}</span><label><input type="checkbox" data-select="${l.id}" ${selected.has(l.id)?'checked':''} aria-label="选择第${number(l.id)}关进行比较">比较</label></div></article>`).join('')||(levels.length?'<p class="empty">没有匹配的关卡，请更换类型或清空编号。</p>':`<div class="empty-product"><h3>${esc(product.empty||'关卡图待采集')}</h3><p>${esc(product.emptyDetail||'尚无正式关卡图。')}</p></div>`);
 }
 function updateSelection(){
   $('compare-count').textContent=selected.size;
   $('compare-button').disabled=selected.size<2;
   $('clear-selection').disabled=!selected.size;
   $('compare-status').textContent=selected.size?`已选 ${selected.size} / 4 关：${[...selected].sort((a,b)=>a-b).map(n=>number(n)).join('、')}`:'勾选 2–4 关，比较布局差异';
 }
 function renderDetail(){
   const l=levels[current];
   $('detail-number').textContent=number(l.id);
   $('detail-title').textContent=l.title;
   $('detail-facts').innerHTML=`<div class="fact"><span>布局 / 机制</span><b>${esc(l.layout)}</b></div><div class="fact"><span>可见广告锁柜</span><b>${l.adLocks==null?'未统计':l.adLocks}</b>${l.adLocks==null?'':'<small>处</small>'}</div><div class="fact"><span>移动对照</span><b>${l.motionPicture?'有':'未提供'}</b></div>${l.goods!=null?`<div class="fact"><span>画面商品计数</span><b>${l.removed||0} / ${l.goods}</b></div>`:''}${l.time!=null?`<div class="fact"><span>采样时计时器</span><b>${esc(l.time)}</b></div>`:''}`;
   $('detail-note').textContent=l.note;
   $('detail-samples').innerHTML=l.tags.map(s=>`<span>${esc(s)}</span>`).join('');
   $('detail-note').innerHTML=`<p>${esc(l.note)}</p>${l.adLocks?`<p><strong>锁柜位置：</strong>${esc(l.lockPosition)}<br><strong>锁上数字：</strong>${esc(l.lockNumbers)}</p>`:''}${l.movement?`<p><strong>移动方向：</strong>${esc(l.movement)}</p>`:''}`;
   $('detail-source').textContent=l.sampleKind==='live'?`${product.name} · ${l.source} · ${l.width} × ${l.height} · 客户端${l.version}。画面关卡号已逐关核对；WebP高质量压缩。${l.imageProcessing||'已去除底部广告。'}${l.structureSource||''}`:`${product.name} · ${l.source} · ${l.width} × ${l.height} · 客户端${product.version}。记录随分享版导入，本次未重新实测。${l.structureSource||''}`;
   $('detail-position').textContent=`${number(l.id)} / ${number(levels.length)}`;
   $('previous').disabled=current===0;$('next').disabled=current===levels.length-1;
   const variants={motion:l.motionPicture,guide:l.guidePicture,previous:l.previousPicture};
   document.querySelectorAll('[data-mode]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.mode===mode));b.hidden=b.dataset.mode in variants&&!variants[b.dataset.mode];});
   if(mode in variants&&!variants[mode]){mode='board';document.querySelector('[data-mode="board"]').setAttribute('aria-pressed','true');}
   let path;
   if(mode==='structure'){
     $('detail-visual').innerHTML=structure(l);path=null;
     $('view-caption').textContent=l.grid||l.sampleKind==='live'?l.structureSource:'主图上的圈线依据同事记录：橙圈表示广告锁柜位置，绿箭头表示传送带方向；没有记录的部位不做推测。';
   }else{
     path=mode==='original'?l.picture:variants[mode]||board(l);
     const label={board:'布局画面',original:'完整主图',motion:'稍后画面对照',guide:'教学画面',previous:'历史实采'}[mode];
     $('detail-visual').innerHTML=`<img src="${asset(path)}" alt="第${number(l.id)}关${label}">`;
     $('view-caption').textContent=mode==='original'?(l.sampleKind==='live'?`本机实采主图；${l.imageProcessing||'去除底部广告。'}高质量压缩，未重绘商品。`:'分享版指定的完整主图，保留其原始像素。'):mode==='motion'?(l.sampleKind==='live'?`稍后截取的后台画面；${l.movement}`:`同事提供的另一时刻画面；方向记录：${l.movement}`):mode==='guide'?(l.product==='goodsorder'?'本机实采的操作前强制教学画面；主图为完成第一步教学后的3/9状态。':'分享版附带的教学画面。主图可能已完成教学操作，请对照观察。'):mode==='previous'?'原平台第一次采集的历史截图，不属于同事本次分享样本。':`仅裁去主图上下UI区域，未重绘商品。${l.note}`;
   }
   $('download-image').hidden=!path;
   if(path){$('download-image').href=asset(path);$('download-image').download=path.split('/').pop();}
 }
 function openDetail(id){current=levels.findIndex(l=>l.id===id);if(current<0)return;mode='board';renderDetail();$('detail').showModal();}
 function showCompare(){
   if(selected.size<2)return;
   const chosen=levels.filter(l=>selected.has(l.id));
   $('comparison-grid').style.setProperty('--columns',chosen.length);
   $('comparison-grid').innerHTML=chosen.map(l=>`<article class="compare-item"><span class="compare-number">${number(l.id)}</span><h3>${esc(l.title)}</h3><p>${esc(l.tags.join(' · '))}${l.adLocks?` · AD × ${l.adLocks}`:''}</p><div class="compare-photo"><img src="${asset(board(l))}" alt="第${number(l.id)}关布局"></div><div class="compare-map">${structure(l)}</div><p class="compare-warning">${esc(l.note)}${l.movement?' 移动：'+esc(l.movement):''}</p></article>`).join('');
   $('comparison').showModal();
 }
 $('level-grid').addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openDetail(Number(b.dataset.open));});
 $('level-grid').addEventListener('change',e=>{
   if(!e.target.matches('[data-select]'))return;
   const n=Number(e.target.dataset.select);
   if(e.target.checked){if(selected.size>=4){e.target.checked=false;$('compare-status').textContent='最多比较4关，请先取消一个已选关卡。';return;}selected.add(n);}else selected.delete(n);
   e.target.closest('.level-card').classList.toggle('selected',selected.has(n));updateSelection();
 });
 $('show-shots').addEventListener('click',()=>{overview='shots';$('show-shots').setAttribute('aria-pressed','true');$('show-maps').setAttribute('aria-pressed','false');renderGrid();});
 $('show-maps').addEventListener('click',()=>{overview='maps';$('show-shots').setAttribute('aria-pressed','false');$('show-maps').setAttribute('aria-pressed','true');renderGrid();});
 $('tag-filter').addEventListener('change',renderGrid);
 $('level-filter').addEventListener('input',renderGrid);
 $('view-modes').addEventListener('click',e=>{if(e.target.dataset.mode){mode=e.target.dataset.mode;renderDetail();}});
 $('previous').addEventListener('click',()=>{if(current>0){current--;renderDetail();}});
 $('next').addEventListener('click',()=>{if(current<levels.length-1){current++;renderDetail();}});
 $('compare-button').addEventListener('click',showCompare);
 $('clear-selection').addEventListener('click',()=>{selected.clear();renderGrid();updateSelection();});
 document.querySelectorAll('.close').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
 document.addEventListener('keydown',e=>{if($('detail').open&&!['INPUT','SELECT'].includes(e.target.tagName)){if(e.key==='ArrowLeft'&&current>0){current--;renderDetail();}if(e.key==='ArrowRight'&&current<levels.length-1){current++;renderDetail();}}});
 function setProduct(id,updateUrl=true){
   if(!products[id])id='goodssort';
   productId=id;product=products[id];levels=product.levels;meta=product.meta;
   selected.clear();current=0;mode='board';overview='shots';
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   $('product-select').value=id;
   $('product-summary').textContent=levels.length?`${levels.length}关已收录 · 产品独立图库`:'等待采集 · 目标200关';
   $('product-eyebrow').textContent=`${product.name.toUpperCase()} / V${product.version}`;
   $('product-subtitle').textContent=levels.length?`${product.name} 前${levels.length}关的货架样式、特殊机制与真实画面。点击任意关卡，查看主图及采样记录。`:`${product.name}（${product.sourceName}）独立关卡图库。目标001–${number(product.target)}，目前等待正式采集。`;
   $('product-range').textContent=levels.length?`001—${number(Math.max(...levels.map(l=>l.id)))}`:'待采集';
   $('library-title').textContent=`${product.name} / ${levels.length?`前${levels.length}关 · 全部布局`:'关卡图待采集'}`;
   $('library-count').textContent=`${levels.length} / ${product.target} 已收录 · ${product.countNote}`;
   $('library-status').innerHTML=`<span></span>${esc(product.name)} · ${levels.length}关`;
   $('collection-note-text').textContent=product.note;
   $('source-note').textContent=`${meta.method} ${meta.caveat}`;
   $('level-filter').value='';$('level-filter').max=product.target;$('level-filter').placeholder=`001–${number(product.target)}`;
   const tags=[...new Set(levels.flatMap(l=>l.tags))];
   $('tag-filter').innerHTML='<option value="">全部类型</option>'+tags.map(t=>`<option>${esc(t)}</option>`).join('');
   $('level-filter').disabled=!levels.length;$('tag-filter').disabled=!levels.length;
   $('show-shots').disabled=!levels.length;$('show-maps').disabled=!levels.length;
   $('show-shots').setAttribute('aria-pressed','true');$('show-maps').setAttribute('aria-pressed','false');
   $('download-data').href=window.ATLAS_OFFLINE?'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({metadata:meta,levels},null,2)):product.dataFile;
   $('download-data').download=`${product.id}-collection.json`;
   $('download-checklist').hidden=!product.checklist;
   document.title=`关卡图鉴 · ${product.name}${levels.length?' 001—'+number(product.target):' · 待采集'}`;
   if(updateUrl){const url=new URL(location.href);url.searchParams.set('product',id);history.replaceState(null,'',url);}
   renderGrid();updateSelection();
 }
 $('product-select').addEventListener('change',e=>setProduct(e.target.value));
 window.addEventListener('popstate',()=>setProduct(new URL(location.href).searchParams.get('product'),false));
 window.atlas={get levels(){return levels;},get productId(){return productId;},products,structure,openDetail,selected,setProduct};
 setProduct(new URL(location.href).searchParams.get('product')||'goodssort',false);
})();
