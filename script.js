const navButton=document.querySelector('.nav-toggle');
const nav=document.querySelector('#main-nav');
navButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');navButton.setAttribute('aria-expanded',String(open));navButton.setAttribute('aria-label',open?'Close menu':'Open menu');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');navButton.setAttribute('aria-expanded','false');navButton.setAttribute('aria-label','Open menu');}));
const brands=[
 ['Bosch',[150,279,477,391]],['Sona Mandhira',[564,266,821,393]],['Uno Minda',[926,273,1199,392]],
 ['Banco',[145,431,357,525]],['VIR',[448,432,628,525]],['Gates',[726,434,927,522]],['HL Mando / Anand',[998,437,1243,523]],
 ['I Power',[143,563,371,647]],['Motherson',[446,559,681,646]],['Sofima',[746,554,899,650]],['Talbros',[1004,561,1244,642]]
];
const grid=document.querySelector('#brands-grid');
for(const [name,[x,y,x2,y2]] of brands){
 const tile=document.createElement('button');
 tile.type='button';tile.setAttribute('aria-haspopup','dialog');tile.setAttribute('aria-label',name+' products');
 tile.onclick=()=>showProducts(name);tile.className='brand-card';
 const span=document.createElement('span');span.className='brand-sprite';span.setAttribute('role','img');span.setAttribute('aria-label',name);
 const w=x2-x,h=y2-y,scale=Math.min(134/w,61/h);
 Object.assign(span.style,{width:w*scale+'px',height:h*scale+'px',backgroundSize:1400*scale+'px '+795*scale+'px',backgroundPosition:-x*scale+'px '+-y*scale+'px'});
 tile.append(span);grid.append(tile);
}

const waLaunch=document.getElementById('wa-launch');
const waBox=document.getElementById('wa-box');
const waText=document.getElementById('wa-text');
function toggleWhatsApp(open){
 waBox.hidden=!open;
 waLaunch.setAttribute('aria-expanded',String(open));
 waLaunch.setAttribute('aria-label',open?'Close WhatsApp chat':'Open WhatsApp chat');
 (open?waText:waLaunch).focus({preventScroll:true});
}
waLaunch.onclick=()=>toggleWhatsApp(waBox.hidden);
document.getElementById('wa-close').onclick=()=>toggleWhatsApp(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!waBox.hidden)toggleWhatsApp(false)});
waText.oninput=()=>waText.setCustomValidity(waText.value.trim()?'':'Please enter a message.');

const catalog=document.querySelector('#catalog'), brandFilter=document.querySelector('#cat-brand'),
 queryField=document.querySelector('#cat-search'), cards=document.querySelector('#cat-grid');
brands.forEach(([name])=>brandFilter.add(new Option(name,name)));
// Compact crops of the same brand artwork used by the principal brands grid.
const productMarks=[
 [159,285,456,354],[644,267,737,348],[936,315,1182,372],
 [182,432,325,503],[478,433,596,502],[730,433,916,521],
 [1005,442,1241,522],[148,567,364,644],[448,559,673,608],
 [754,559,885,648],[1006,567,1233,640]
];
function productMark(id){
 const [x,y,r,b]=productMarks[id];
 const scale=Math.min(74/(r-x),27/(b-y));
 const logo=document.createElement('span');
 logo.className='brand-sprite product-mark';
 logo.setAttribute('aria-hidden','true');
 Object.assign(logo.style,{width:(r-x)*scale+'px',height:(b-y)*scale+'px',
   backgroundSize:1400*scale+'px '+795*scale+'px',
   backgroundPosition:-x*scale+'px '+-y*scale+'px'});
 const badge=document.createElement('span');
 badge.className='product-badge';
 badge.append(logo);
 return badge;
}
function displayProducts(){
 const terms=queryField.value.trim().toLowerCase().split(/\s+/);
 const matches=catalogue.filter(([id,title])=>{
   const name=brands[id][0];
   return (!brandFilter.value||brandFilter.value===name)&&terms.every(t=>(name+' '+title).toLowerCase().includes(t));
 });
 const count=document.querySelector('#cat-count');
 count.textContent=matches.length?matches.length+' product'+(matches.length===1?'':'s')+' · Sample images':'No matching products. Try another brand or search term.';
 cards.replaceChildren();
 for(const [id,title,path] of matches){
   const name=brands[id][0], card=document.createElement('article');
   card.innerHTML='<div class="sample"></div><small></small><h3></h3><a target="_blank" rel="noopener">WhatsApp enquiry ↗</a>';
   if(path){
     const img=new Image();img.loading='lazy';img.alt=name+' '+title;img.src=path;card.firstChild.append(img);
   }else{
     card.firstChild.append('Photo on request');
   }
   const label=document.createElement('span');
   label.textContent=name;
   card.querySelector('small').append(productMark(id),label);
   card.querySelector('h3').textContent=title;
   card.lastChild.href='https://wa.me/918012511152?text='+encodeURIComponent('Hello Vijay Auto Stores, please share availability and price for '+name+' – '+title+'.');
   cards.append(card);
 }
 document.querySelector('#cat-body').scrollTop=0;
}
function showProducts(name=''){
 if(nav.classList.contains('open'))navButton.click();
 if(!waBox.hidden)toggleWhatsApp(false);
 brandFilter.value=name;queryField.value='';displayProducts();catalog.showModal();
}
document.querySelectorAll('.browse').forEach(btn=>btn.onclick=()=>showProducts());
brandFilter.onchange=queryField.oninput=displayProducts;
document.querySelector('#cat-close').onclick=()=>catalog.close();
catalog.onclick=e=>{if(e.target===catalog)catalog.close()};
