var CATS=[],PICKS=[],GUIDES=[],PINS=[],ICONS={},TONES=[],PRODUCTS=[],DETAILS=[],AMAZON_LINKS=[];
function slugify(t){return t.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
var productBySlug={};
/* product fields initialized by initHavhomeData() */

function productsIn(catId){return PRODUCTS.filter(function(p){return p.cat===catId})}
function productCard(p,rank){
  var el=document.createElement("article"); el.className="prod";
  var d=p.d||[];
  el.innerHTML='<a class="prod-tile" href="/product/'+p.slug+'/" aria-label="Read the full review of '+p.name+'">'
    +'<span class="bestfor">'+p.best+'</span><span class="prod-rank">#'+rank+'</span>'
    +'<img src="/'+p.img+'\" alt="'+p.name+' — '+p.best.toLowerCase()+'" loading="lazy" decoding="async">'
    +'<span class="prod-cat">'+catName[p.cat]+'</span></a>'
    +'<div class="prod-body"><h3><a href="/product/'+p.slug+'/">'+p.name+'</a></h3><p class="blurb">'+p.blurb+'</p>'
    +'<ul class="pros">'+p.pros.map(function(x){return "<li>"+x+"</li>"}).join("")+'<li class="con">'+p.con+'</li></ul>'
    +'<div class="prod-foot"><a class="btn ghost" href="/product/'+p.slug+'/" aria-label="Read the full review of '+p.name+'">Read the full review →</a>'
    +'<a class="btn" href="'+p.url+'" target="_blank" data-amazon rel="sponsored nofollow noopener" aria-label="Check price on Amazon for '+p.name+'">Check price on Amazon ↗</a>'
    +'</div></div>';
  return el;
}
function fillProducts(el,list){if(!el)return;el.innerHTML="";list.forEach(function(p){el.appendChild(productCard(p,productsIn(p.cat).indexOf(p)+1))})}
function productSection(catId,heading,intro){
  return '<section><div class="sec-head"><div><span class="kicker">Amazon picks · '+catName[catId]+'</span><h2>'+heading+'</h2><p>'+intro+'</p></div></div>'
    +'<p class="affiliate-disclosure"><b>Affiliate disclosure:</b> As an Amazon Associate I earn from qualifying purchases. Amazon links may earn Havhome a commission at no extra cost to you. <a href="/disclosure/">Learn more</a>.</p>'
    +'<div class="prod-grid" data-prod-grid="'+catId+'"></div></section>';
}
function mountProductGrids(root){
  (root||document).querySelectorAll("[data-prod-grid]").forEach(function(el){
    fillProducts(el,productsIn(el.dataset.prodGrid).slice(0,12));
  });
}
var toastTimer=null;
function showToast(msg){
  var t=document.getElementById("toast"); if(!t)return;
  t.textContent=msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){t.classList.remove("show")},3400);
}

var catName={}, catById={}, guideById={};
/* category/guide indexes initialized by initHavhomeData() */
var GUIDE_ALT={"best-home-organization-under-50":"Clear drawer organizer trays sorting everyday clutter","chomchom-vs-furdozer":"ChomChom reusable pet hair roller on upholstery","hon-vs-bestoffice-chair":"HON Ignition 2.0 ergonomic office chair at a desk","best-reading-aids-for-seniors":"Rechargeable reading light clipped to a book","best-pet-hair-removers-for-furniture":"Reusable pet hair roller lifting fur from a sofa"};

function catUrl(c){return c&&c.url?c.url:"category/"+(c?c.id:"")+"/"}
var saved={};
try{saved=JSON.parse(localStorage.getItem("havhome-saved")||"{}")||{}}catch(e){saved={}}

function guidesIn(catId){return GUIDES.filter(function(g){return g.cat===catId})}
function guideCard(g){
  var el=document.createElement("article"); el.className="card";
  el.innerHTML='<div class="thumb"><a href="/guide/'+g.id+'/"><img src="/'+g.img+'\" alt="'+g.alt+'" loading="lazy" decoding="async"></a>'
    +'<span class="tag">'+catName[g.cat]+'</span>'
    +'<button class="save'+(saved[g.id]?" on":"")+'" type="button" data-save="'+g.id+'" aria-pressed="'+(!!saved[g.id])+'" aria-label="Save guide: '+g.title+'">'+(saved[g.id]?"♥":"♡")+'</button></div>'
    +'<div class="card-body"><h3><a href="/guide/'+g.id+'/">'+g.title+'</a></h3><p>'+g.text+'</p>'
    +'<span class="byline"><img class="author-thumb" src="/assets/author-jahan-ali-160.webp" alt="" width="28" height="28" loading="lazy" decoding="async"><a href="/author/"><b>Jahan Ali</a></b> <span class="byline-meta">· '+g.updated+' · '+g.mins+' min read</span></span>'
    +'<div class="row"><a class="btn" href="/guide/'+g.id+'/" aria-label="Read the verdict: '+g.title+'">Read the verdict</a></div></div>';
  el.querySelector(".save").onclick=function(){
    saved[g.id]=!saved[g.id];
    updateSavedUI(g.id);
  };
  return el;
}
function updateSavedUI(id){
  try{localStorage.setItem("havhome-saved",JSON.stringify(saved))}catch(e){}
  var sc=document.getElementById("savedCount");
  if(sc)sc.textContent=Object.keys(saved).filter(function(k){return saved[k]}).length;
  document.querySelectorAll('[data-save="'+id+'"]').forEach(function(b){
    b.classList.toggle("on",!!saved[id]); b.textContent=saved[id]?"♥":"♡"; b.setAttribute("aria-pressed",!!saved[id]);
  });
  renderSaved();
}
function fillGuides(el,list){if(!el)return;el.innerHTML="";list.forEach(function(g){el.appendChild(guideCard(g))})}
function fillPicks(el){
  if(!el)return;
  el.innerHTML="";
  PICKS.forEach(function(p){
    var rank=productsIn(p.cat).indexOf(p)+1;
    el.appendChild(productCard(p,rank));
  });
}
function catTile(c,wide){
  var a=document.createElement("a");
  a.className="cat"+(wide?" wide":""); a.href="/"+catUrl(c);
  a.innerHTML='<img src="/'+c.img+'\" alt="'+c.alt+'" loading="lazy" decoding="async"><span class="cat-txt"><h3>'+c.name+'</h3><p>'+c.desc+' · '+guidesIn(c.id).length+' guide'+(guidesIn(c.id).length===1?"":"s")+' · '+productsIn(c.id).length+' product picks →</p></span>';
  return a;
}
function fillCats(el){if(!el)return;el.innerHTML="";CATS.forEach(function(c,i){el.appendChild(catTile(c,false))})}
function pinTile(p){
  var a=document.createElement("a"); a.className="pin"; a.href="/guide/"+p.guide+"/";
  a.innerHTML='<img src="/'+p.img+'\" alt="'+p.alt+'" loading="lazy" decoding="async"><span class="pin-txt"><span>'+p.top+'</span><b>'+p.big+'</b></span><span class="pin-foot">havhome.com <i>Save</i></span>';
  return a;
}
function fillPins(el,list){if(!el)return;el.innerHTML="";list.forEach(function(p){el.appendChild(pinTile(p))})}
function previewNote(btn){
  var old=btn.textContent; btn.textContent="Preview — live link soon";
  setTimeout(function(){btn.textContent=old},2200);
}

/* guides page filter */
var guideFilter="all";
function buildGuideFilters(){
var filtersEl=document.getElementById("guideFilters");
if(!filtersEl)return;filtersEl.innerHTML="";
[{id:"all",name:"All guides ("+GUIDES.length+")"}].concat(CATS).forEach(function(c){
  var b=document.createElement("button");
  b.className="chip"+(c.id==="all"?" active":""); b.type="button"; b.textContent=c.id==="all"?c.name:c.name+" ("+guidesIn(c.id).length+")"; b.dataset.cat=c.id;
  b.onclick=function(){
    guideFilter=c.id;guideLimit=24;
    filtersEl.querySelectorAll(".chip").forEach(function(ch){ch.classList.toggle("active",ch.dataset.cat===c.id)});
    renderGuidesPage();
  };
  filtersEl.appendChild(b);
});}
var guideLimit=24;function renderGuidesPage(){
  var box=document.getElementById("allGuides"); if(!box)return;
  var list=(guideFilter==="all"?GUIDES.slice():guidesIn(guideFilter).slice()).reverse();
  fillGuides(box,list.slice(0,guideLimit));
  var more=document.getElementById("guidesMore"); if(more){more.style.display=list.length>guideLimit?"":"none";more.textContent="Load more guides ("+Math.min(guideLimit,list.length)+" of "+list.length+" shown)";more.onclick=function(){guideLimit+=24;renderGuidesPage()};}
  var empty=document.getElementById("guidesEmpty");
  if(empty)empty.style.display=list.length?"none":"block";
}

function renderAll(){
  fillPicks(document.getElementById("homePicks"));
  fillCats(document.getElementById("homeCats"));
  fillCats(document.getElementById("allCats"));
  fillGuides(document.getElementById("homeGuides"),CATS.map(function(c){var l=guidesIn(c.id);return l[l.length-1]}).filter(Boolean).slice(0,6));
  fillPins(document.getElementById("allPins"),PINS);
  renderGuidesPage();
  renderSaved();
}

/* individual product page — one page per product */
function renderProduct(p){
  var d=p.d||[]; var structured=String(d[0]||"").indexOf("|")>-1;
  var pe=(typeof PRODUCT_ENRICH!=="undefined")?PRODUCT_ENRICH[String(PRODUCTS.indexOf(p)+1)]:null;
  var featList=structured?String(d[0]).split("|"):d.filter(Boolean);
  var specLine=structured?d[1]:"Confirm exact dimensions, contents and variant on the Amazon listing";
  var getIf=structured?d[2]:(p.best+". "+p.blurb);
  var skipIf=structured?d[3]:p.con;
  var careLine=structured?d[4]:((pe&&pe.careTip)||"Follow the manufacturer care instructions for this product.");
  var faqQ=structured?d[5]:("Who is the "+p.name+" best for?");
  var faqA=structured?d[6]:(p.best+". "+p.blurb+" Skip it if: "+p.con);
  var rank=productsIn(p.cat).indexOf(p)+1;
  var idx=PRODUCTS.indexOf(p);
  var prev=PRODUCTS[(idx-1+PRODUCTS.length)%PRODUCTS.length];
  var next=PRODUCTS[(idx+1)%PRODUCTS.length];
  var myGuides=(typeof TOP10!=="undefined")?GUIDES.filter(function(g){var t=TOP10[g.id];return t&&t[2].indexOf(idx+1)!==-1}):[];
  var mateScore={}; myGuides.forEach(function(g){TOP10[g.id][2].forEach(function(n){if(n!==idx+1)mateScore[n]=(mateScore[n]||0)+1})});
  var related=PRODUCTS.filter(function(x){return x!==p}).map(function(x){
    var xi=PRODUCTS.indexOf(x)+1; var score=(mateScore[xi]||0)*10+(x.cat===p.cat?3:0);
    return {p:x,score:score};
  }).filter(function(o){return o.score>0}).sort(function(a,b){return b.score-a.score}).map(function(o){return o.p});
  var alternatives=related.slice(0,3);
  var others=CATS.filter(function(x){return x.id!==p.cat});
  document.getElementById("productContent").innerHTML=
    '<nav class="crumb"><a href="/">Home</a><span>›</span><a href="/categories/">Categories</a><span>›</span><a href="/'+catUrl(catById[p.cat])+'">'+catName[p.cat]+'</a><span>›</span><span>Product review</span></nav>'
    +'<div class="product-hero">'
    +'<div class="product-media"><span class="bestfor">'+p.best+'</span><span class="prod-rank">#'+rank+' in '+catName[p.cat]+'</span>'
    +'<img src="/'+p.img+'\" alt="'+p.name+' — '+p.best.toLowerCase()+'"></div>'
    +'<div class="product-info">'
    +'<span class="kicker">'+catName[p.cat]+' · Product review</span>'
    +'<h1>'+p.name+'</h1>'
    +'<p class="lede">'+p.blurb+'</p>'
    +'<div class="product-meta"><span>'+p.best+'</span><a href="/'+catUrl(catById[p.cat])+'">More '+catName[p.cat]+' picks →</a><span>Updated December 2026</span></div>'
    +'<p class="byline"><img class="author-thumb" src="/assets/author-jahan-ali-160.webp" alt="" width="28" height="28" loading="lazy" decoding="async"><a href="/author/"><b>Jahan Ali</b></a> <span class="byline-meta">· Pros and cons, always</span></p>'
    +'<p class="affiliate-disclosure"><b>Affiliate disclosure:</b> As an Amazon Associate I earn from qualifying purchases. Amazon links on this page may earn Havhome a commission at no extra cost to you. <a href="/disclosure/">Learn more</a>.</p>'
    +'<div class="verdict-box"><b>Our verdict</b><p>'+p.best+' — '+p.pros[0].charAt(0).toLowerCase()+p.pros[0].slice(1)+'.</p></div>'
    +'<div class="product-cta"><a class="btn" href="'+p.url+'" target="_blank" data-amazon rel="sponsored nofollow noopener" aria-label="Check price on Amazon for '+p.name+'">Check price on Amazon ↗</a>'
    +'<a class="btn ghost" href="/products/">All products</a></div>'
    +'<p class="note" style="margin-top:8px">Price, shipping and availability change on Amazon — verify the current variant there before ordering.</p>'
    +'</div></div>'
    +'<section><div class="sec-head"><div><span class="kicker">Honest take</span><h2>'+p.name+': what we love — and what we don\'t</h2></div></div>'
    +'<div class="pc"><div class="good"><h4>✓ What we love</h4><ul>'+p.pros.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul></div>'
    +'<div class="bad"><h4>✕ Honest downside</h4><ul><li>'+p.con+'</li></ul></div></div></section>'
    +'<section><div class="sec-head"><div><span class="kicker">Details</span><h2>Features &amp; specs</h2></div></div>'
    +'<ul class="feature-list">'+featList.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul>'
    +'<div class="spec-box" style="margin-top:16px"><p><b>Type &amp; specs:</b> '+specLine+'. Exact dimensions and contents vary by listing variant, so confirm them on Amazon before ordering.</p></div></section>'
    +'<section><div class="sec-head"><div><span class="kicker">Fit check</span><h2>Who should buy it — and who should skip it</h2></div></div>'
    +'<div class="fornot" style="margin:0"><div style="background:var(--sage2)"><b style="color:var(--ink)">✓ Get this if…</b><span style="color:var(--muted)">'+getIf+'</span></div>'
    +'<div style="background:var(--sage2)"><b style="color:var(--ink)">✕ Skip if…</b><span style="color:var(--muted)">'+skipIf+'</span></div></div></section>'
    +'<section><div class="sec-head"><div><span class="kicker">Day to day</span><h2>How to use &amp; care for it</h2></div></div>'
    +'<div class="prose"><p style="font-size:1.05rem">'+careLine+'</p></div></section>'
    +enrichProductHtml(p)
    +'<section><div class="sec-head"><div><span class="kicker">Common questions</span><h2>'+p.name+' FAQ</h2></div></div>'
    +'<div class="faq"><details open><summary>'+faqQ+'</summary><p>'+faqA+'</p></details>'
    +(function(){var e=(typeof PRODUCT_ENRICH!=="undefined")?PRODUCT_ENRICH[String(idx+1)]:null;return e&&e.faqExtra?'<details><summary>'+e.faqExtra[0]+'</summary><p>'+e.faqExtra[1]+'</p></details>':''})()
    +'<details><summary>Where can I check the current price?</summary><p>Prices on Amazon change often, so we never print a static price here. Use the “Check price on Amazon” button above for the current price and availability.</p></details>'
    +'</div>'
    +'<div class="final-verdict"><p><b>Final verdict</b>'+p.best+'. '+p.blurb+'</p><a class="btn" href="'+p.url+'" target="_blank" data-amazon rel="sponsored nofollow noopener" aria-label="Check price on Amazon for '+p.name+'">Check price on Amazon ↗</a></div></section>'
    +(alternatives.length?'<section><div class="sec-head"><div><span class="kicker">Compare first</span><h2>Alternatives worth comparing</h2></div></div><table class="compare"><thead><tr><th>Product</th><th>Best for</th><th>Drawback</th><th>Review</th></tr></thead><tbody>'+alternatives.map(function(a){return '<tr><td data-label="Product"><a href="/product/'+a.slug+'/">'+a.name+'</a></td><td data-label="Best for">'+a.best+'</td><td data-label="Drawback">'+a.con+'</td><td data-label="Review"><a href="/product/'+a.slug+'/">Read review →</a></td></tr>'}).join("")+'</tbody></table></section>':"")
    +'<div class="prevnext"><a href="/product/'+prev.slug+'/"><span>← Previous product</span><b>'+prev.name+'</b></a>'
    +'<a class="next" href="/product/'+next.slug+'/"><span>Next product →</span><b>'+next.name+'</b></a></div>'
    +'<section><div class="sec-head"><div><span class="kicker">Same corner of the home</span><h2>More '+catName[p.cat]+' picks</h2><p>Each one has its own review page, just like this.</p></div><a class="btn ghost" href="/'+catUrl(catById[p.cat])+'">Open the category →</a></div>'
    +'<p class="affiliate-disclosure"><b>Affiliate disclosure:</b> As an Amazon Associate I earn from qualifying purchases. Amazon links may earn Havhome a commission at no extra cost to you. <a href="/disclosure/">Learn more</a>.</p><div class="prod-grid" id="relatedProducts"></div></section>'
    +(function(){var gi=(typeof TOP10!=="undefined")?GUIDES.filter(function(g){var t=TOP10[g.id];return t&&t[2].indexOf(idx+1)!==-1}):[];return gi.length?'<section><div class="sec-head"><div><span class="kicker">In our guides</span><h2>Featured in these Havhome guides</h2><p>See how the '+p.name+' ranks against the alternatives.</p></div></div><div class="other-cats">'+gi.map(function(g){return '<a href="/guide/'+g.id+'/">'+g.title+'</a>'}).join("")+'</div></section>':""})()
    +'<section><div class="sec-head"><div><span class="kicker">Keep browsing</span><h2>Other home categories</h2></div><a class="btn ghost" href="/products/">All product reviews →</a></div>'
    +'<div class="other-cats">'+others.map(function(o){return '<a href="/'+catUrl(o)+'">'+o.name+'</a>'}).join("")+'</div></section>';
  fillProducts(document.getElementById("relatedProducts"),related.slice(0,8));
}

/* all products page with category filter */
var productFilter="all";
var productLimit=24;
function renderProductsPage(){
  var filtersEl=document.getElementById("productFilters");
  if(!filtersEl)return;
  filtersEl.innerHTML="";
  [{id:"all",name:"All products ("+PRODUCTS.length+")"}].concat(CATS).forEach(function(c){
    var b=document.createElement("button");
    b.className="chip"+(productFilter===c.id?" active":""); b.type="button";
    b.textContent=c.id==="all"?c.name:c.name+" ("+productsIn(c.id).length+")";
    b.onclick=function(){productFilter=c.id;productLimit=24;renderProductsPage()};
    filtersEl.appendChild(b);
  });
  var plist=productFilter==="all"?PRODUCTS:productsIn(productFilter);
  fillProducts(document.getElementById("allProducts"),plist.slice(0,productLimit));
  var pmore=document.getElementById("productsMore"); if(pmore){pmore.style.display=plist.length>productLimit?"":"none";pmore.textContent="Load more products ("+Math.min(productLimit,plist.length)+" of "+plist.length+" shown)";pmore.onclick=function(){productLimit+=24;renderProductsPage()};}
}

/* category page */
function renderCategory(c){
  var list=guidesIn(c.id);
  var startGuide=list.slice().sort(function(a,b){var ta=TOP10[a.id]?TOP10[a.id][2].length:0,tb=TOP10[b.id]?TOP10[b.id][2].length:0;return tb-ta})[0];
  var others=CATS.filter(function(x){return x.id!==c.id});
  document.getElementById("categoryContent").innerHTML=
    '<nav class="crumb"><a href="/">Home</a><span>›</span><a href="/categories/">Categories</a><span>›</span><span>'+c.name+'</span></nav>'
    +'<div class="cat-hero"><div class="cat-hero-txt">'
    +'<span class="kicker">Category · '+c.desc+'</span><h1>'+c.name+'</h1><p>'+c.long+'</p>'
    +'<p class="cat-tip">★ '+c.tip+'</p>'
    +'<div class="meta"><span>'+list.length+' guide'+(list.length===1?"":"s")+'</span><span>'+productsIn(c.id).length+' product picks</span><span>Only relevant picks — no filler</span><span>Pros &amp; cons always</span></div>'
    +'<div class="cat-links">'+(list.length?'<a href="/guide/'+startGuide.id+'/">Start here: '+startGuide.title+' →</a>':"")+'<a href="/products/">Browse all product reviews</a><a href="/categories/">All home categories</a></div>'
    +'</div><img src="/'+c.img+'\" alt="'+c.alt+'"></div>'
    +'<div class="big-cta" style="margin-top:22px"><div><span class="kicker">Start here</span><h2>'+c.tip+'</h2><p>New to '+c.name.toLowerCase()+'? Begin with the guide below, then browse the rest.</p></div>'
    +(list.length?'<a class="btn" href="/guide/'+startGuide.id+'/">Open the first guide →</a>':"")+'</div>'
    +'<section><div class="sec-head"><div><span class="kicker">Blog posts · '+c.name+'</span><h2>'+c.name+' guides &amp; buying advice</h2><p>Blog posts only — each opens on its own page with a short, relevant pick list, buying guide, comparison table and FAQ.</p></div><a class="btn ghost" href="/guides/">All guides →</a></div>'
    +'<div class="guide-grid" id="catGuides"></div></section>'
    +productSection(c.id,"Top "+c.name+" picks on Amazon","Products only in this section — "+productsIn(c.id).length+" picks for this corner of the home, each with its own review page and a live-price link to Amazon.")
    +((typeof CAT_SEO!=="undefined"&&CAT_SEO[c.id]&&CAT_SEO[c.id].faq)?'<section><div class="sec-head"><div><span class="kicker">Common questions</span><h2>'+c.name+' FAQ</h2></div></div><div class="faq">'+CAT_SEO[c.id].faq.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join("")+'</div></section>':"")
    +'<section><div class="sec-head"><div><span class="kicker">Keep browsing</span><h2>Other home categories</h2></div><a class="btn ghost" href="/categories/">All categories →</a></div>'
    +'<div class="other-cats">'+others.map(function(o){return '<a href="/'+catUrl(o)+'">'+o.name+'</a>'}).join("")+'</div></section>';
  fillGuides(document.getElementById("catGuides"),list);
  mountProductGrids(document.getElementById("categoryContent"));
}

var TOP10={};
/* guide page */
var GUIDE_SOURCES={
 "best-food-storage-containers":["FDA: Are You Storing Food Safely?","https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely","keep the fridge at or below 40°F and the freezer at 0°F, and store refrigerated food in covered containers"],
 "glass-vs-plastic-food-storage":["FDA: Are You Storing Food Safely?","https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely","covered containers and a fridge at or below 40°F matter more than container material alone"],
 "pantry":["FDA: How to Cut Food Waste and Maintain Food Safety","https://www.fda.gov/files/food/published/How-to-Cut-Food-Waste-and-Maintain-Food-Safety.pdf","storage times in the FDA chart are quality guidance, and freezing at 0°F keeps food safe longer"],
 "best-fridge-bins-and-cabinet-organizers":["FDA: Are You Storing Food Safely?","https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely","covered containers, a fridge at or below 40°F, and keeping non-perishables away from cleaning chemicals"],
 "best-cleaning-supplies-under-30":["EPA: Identifying Greener Cleaning Products","https://www.epa.gov/greenerproducts/identifying-greener-cleaning-products","Safer Choice certification, vague green claims, and pump sprays over aerosols"],
 "best-all-purpose-cleaners-counters-appliances":["EPA: Volatile Organic Compounds' Impact on Indoor Air Quality","https://www.epa.gov/indoor-air-quality-iaq/volatile-organic-compounds-impact-indoor-air-quality","cleansers can emit VOCs in use and storage, so ventilate and follow label directions"],
 "best-bathroom-cleaners-soap-scum":["CDC: Mold Clean Up Guidelines","https://www.cdc.gov/mold-health/about/clean-up.html","never mix bleach with ammonia or other cleansers, and ventilate while cleaning"],
 "best-laundry-stain-and-washer-care-helpers":["ENERGY STAR: Low- to No-Cost Tips for Saving Energy at Home","https://www.energystar.gov/products/recent_program_updates/low-no-cost-tips","washing in cold water and full loads, since heating water is most of a washer's energy use"],
 "best-smart-light-bulbs-for-cozy-rooms":["U.S. DOE: Consumer Guide to Energy-Efficient Lighting","https://www.energy.gov/sites/default/files/2021-08/ES-EE%20Lighting_080921.pdf","buy brightness in lumens, and remember lower Kelvin looks warmer while higher Kelvin looks cooler"],
 "best-cozy-lamps-under-50":["U.S. DOE: Consumer Guide to Energy-Efficient Lighting","https://www.energy.gov/sites/default/files/2021-08/ES-EE%20Lighting_080921.pdf","lumens for brightness and Kelvin for warm versus cool appearance"],
 "best-led-strip-lights":["U.S. DOE: Consumer Guide to Energy-Efficient Lighting","https://www.energy.gov/sites/default/files/2021-08/ES-EE%20Lighting_080921.pdf","LED efficiency, lumens and Kelvin when comparing strip output"],
 "candle-warmer-vs-traditional-candle":["NFPA: Candle Safety Tips","https://content.nfpa.org/-/media/Project/Storefront/Catalog/Files/Safety-tip-sheets/CandleSafetyTips.pdf","keep candles at least 1 foot from anything that can burn and never leave them unattended"],
 "best-home-fragrance-diffusers-reed-diffusers-and-candles":["NFPA: Candle Safety Tips","https://content.nfpa.org/-/media/Project/Storefront/Catalog/Files/Safety-tip-sheets/CandleSafetyTips.pdf","the 1-foot clearance rule and flameless options for bedrooms"],
 "best-office-chairs":["OSHA: Computer Workstations — Positions","https://www.osha.gov/etools/computer-workstations/positions","supported feet and back, elbows around 90–120 degrees, and changing position through the day"],
 "hon-vs-bestoffice-chair":["OSHA: Computer Workstations — Checklists: Evaluation","https://www.osha.gov/etools/computer-workstations/checklists/evaluation","lumbar support, adjustable armrests, feet flat or on a footrest, and a five-leg base"],
 "best-ergonomic-desk-accessories":["OSHA: Computer Workstations — Positions","https://www.osha.gov/etools/computer-workstations/positions","neutral posture with supported feet, back and straight wrists"],
 "standing-desk-vs-regular-desk":["OSHA: Computer Workstations — Positions","https://www.osha.gov/etools/computer-workstations/positions","changing position frequently rather than staying in one posture all day"],
 "best-shower-comfort-seniors":["CDC STEADI: Check for Safety — A Home Fall Prevention Checklist","https://www.cdc.gov/steadi/pdf/STEADI-Brochure-CheckForSafety-508.pdf","non-slip tub/shower surfaces and grab bars inside the tub and next to the toilet"],
 "best-home-helpers-for-seniors":["CDC: Preventing Falls and Hip Fractures","https://www.cdc.gov/falls/prevention/index.html","grab bars, brighter light and removing trip hazards at home"],
 "reading-nook-seniors":["CDC STEADI: What You Can Do To Prevent Falls","https://www.cdc.gov/steadi/pdf/STEADI-Brochure-WhatYouCanDo-508.pdf","older adults need brighter light to see well, including on the bed-to-bathroom path"],
 "best-cat-scratchers-that-save-furniture":["ASPCA: Scratching Behavior in Cats","https://www.aspca.org/pet-care/general-pet-care/scratching-behavior-cats","offer varied, stable scratching surfaces, including a tall upright post near where the cat sleeps"],
 "best-litter-boxes-for-small-apartments":["ASPCA: Litter Box Problems","https://www.aspca.org/pet-care/cat-care/common-cat-behavior-issues/litter-box-problems","one box per cat plus one extra, 1–2 inches of litter, and easy access"],
 "best-pet-water-fountains":["ASPCA: Cat Nutrition Tips","https://www.aspca.org/pet-care/cat-care/cat-nutrition-tips","fresh, clean water available at all times and bowls cleaned daily — we cite this for hygiene, not for fountain health claims"],
 "best-raised-planter-herb-garden":["USDA Plant Hardiness Zone Map","https://planthardiness.ars.usda.gov/","which perennial plants are most likely to thrive at your location by ZIP code"],
 "best-watering-timers-small-garden":["EPA WaterSense: Watering Can Be Efficient","https://www.epa.gov/sites/default/files/2017-03/documents/ws-watering-can-be-efficient.pdf","overwatering causes shallow roots and disease, and morning or evening watering loses less to evaporation"],
 "best-garden-hose-reel-setup":["EPA WaterSense: Watering Can Be Efficient","https://www.epa.gov/sites/default/files/2017-03/documents/ws-watering-can-be-efficient.pdf","mulch, native plants and efficient watering reduce how much hose time a garden needs"]
};
function sentence(x){x=String(x||"").trim();return x?(/[.!?]$/.test(x)?x:x+"."):""}
function lowerFirst(x){x=String(x||"");return x?x.charAt(0).toLowerCase()+x.slice(1):x}
function hashStr(x){var h=0;for(var i=0;i<x.length;i++)h=(h*31+x.charCodeAt(i))>>>0;return h}
function pickWhy(p,i,g,t10){
 var d=p.d||[];var structured=String(d[0]||"").indexOf("|")>-1;
 var feats=structured?String(d[0]).split("|").filter(Boolean):d.slice(0,3);
 var h=hashStr(g.id+p.name)%4;
 var lead;
 if(i===0)lead=["It leads this short list because it fits the stated job without asking you to work around it: ","First place here is about fit for the situation in the verdict: ","We put it first for "+t10[1]+" because ","Of the options that survived our cut, this is the one we would start with: "][h]+lowerFirst(sentence(g.forWho));
 else lead=["It earns its place for a different home than #1 — namely ","Consider it instead when this sounds like you: ","Its case is narrower and clearer: ","It is not a consolation prize; it suits "][h]+lowerFirst(sentence(structured?(d[2]||p.best):p.best));
 var detail=feats.length?["What to check on the listing: ","The specifics behind that: ","In use, the relevant details are ","Look closely at "][(h+i)%4]+feats.slice(0,3).join("; ")+".":"";
 var skip=structured&&d[3]?sentence(d[3]):"";
 var fit=skip?["Skip it if this applies: ","It is the wrong buy when ","Pass on it if "][(h+1)%3]+lowerFirst(skip):"Weigh its downside before ordering: "+lowerFirst(sentence(p.con));
 var careText=structured?d[4]:"";
 var care=careText?["Upkeep: ","Living with it: ","Care note: ","Routine: "][(h+2)%4]+lowerFirst(sentence(careText)):"";
 return sentence(p.blurb)+" "+lead+" "+detail+" "+fit+(care?" "+care:"");
}
/*PHASE23-ENRICH*/
var GUIDE_ENRICH={},PRODUCT_ENRICH={};
/*/PHASE23-DATA*/
/* apply rewrites */
GUIDES.forEach(function(g){var e=GUIDE_ENRICH[g.id];if(e){if(e.intro)g.intro=e.intro;if(e.verdict)g.verdict=e.verdict;}});
/* enrich helpers */
function enrichGuideHtml(g,part){var e=GUIDE_ENRICH[g.id];if(!e)return "";var h="";
 if(part==="answer"){return e.answerFirst?'<div class="verdict-box" style="margin:18px 0"><b>The short answer</b><p>'+e.answerFirst+'</p></div>':""}
 if(part==="cluster"){if(e.cluster&&e.cluster.length){var links=e.cluster.map(function(id){var x=GUIDES.filter(function(y){return y.id===id})[0];return x?'<a href="/guide/'+x.id+'/">'+x.title+'</a>':""}).filter(Boolean);if(links.length)h+='<h3>Keep going in this topic</h3><div class="other-cats">'+links.join("")+'</div>';}return h}
 if(e.criteria&&e.criteria.length)h+='<h3>What actually matters when you choose</h3><ul class="inside-list">'+e.criteria.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul>';
 if(e.mistakes&&e.mistakes.length)h+='<h3>Mistakes that waste money here</h3><ul class="inside-list">'+e.mistakes.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul>';
 if(e.steps&&e.steps.length)h+='<h3>Set it up in the right order</h3><ol class="inside-list">'+e.steps.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ol>';
 if(e.source&&e.source[1])h+='<aside class="spec-box" style="margin:22px 0"><p><b>Research source:</b> <a href="'+e.source[1]+'" target="_blank" rel="noopener">'+e.source[0]+'</a> — '+e.source[2]+'.</p></aside>';
 return h;}
function enrichProductHtml(p){var e=PRODUCT_ENRICH[String(PRODUCTS.indexOf(p)+1)];if(!e)return "";var h='<section><div class="sec-head"><div><span class="kicker">Before you order</span><h2>Check this first — and the honest trade-off</h2></div></div>';
 if(e.checkBeforeBuy)h+='<div class="spec-box"><p><b>Check before you buy:</b> '+e.checkBeforeBuy+'</p></div>';
 if(e.tradeoff)h+='<div class="prose" style="margin-top:14px"><p><b>The trade-off:</b> '+e.tradeoff+'</p></div>';
 if(e.careTip)h+='<div class="prose"><p><b>Care tip that extends its life:</b> '+e.careTip+'</p></div>';
 return h+'</section>';}
/*/PHASE23-ENRICH*/
function sourceBox(g){
 var src=GUIDE_SOURCES[g.id];if(!src)return "";
 return '<aside class="spec-box" style="margin:22px 0"><p><b>Source for the safety/fit criteria above:</b> <a href="'+src[1]+'" target="_blank" rel="noopener">'+src[0]+'</a> — '+src[2]+'.</p></aside>';
}
function renderGuide(g){
  var t10=TOP10[g.id]||[g.title,"this topic",productsIn(g.cat).slice(0,10).map(function(p){return PRODUCTS.indexOf(p)+1})];
  var ranked=t10[2].map(function(n){return PRODUCTS[n-1]}).filter(function(x){return !!x});
  var topPick=ranked[0]||productsIn(g.cat)[0];
  var idx=GUIDES.indexOf(g);
  var prev=GUIDES[(idx-1+GUIDES.length)%GUIDES.length];
  var next=GUIDES[(idx+1)%GUIDES.length];
  var stopW={best:1,for:1,the:1,and:1,with:1,your:1,home:1,guide:1,picks:1,that:1,this:1,from:1,into:1,small:1};
  var gTok={}; g.title.toLowerCase().split(/[^a-z0-9]+/).forEach(function(w){if(w.length>2&&!stopW[w])gTok[w]=1});
  var gPicks={}; ranked.forEach(function(p){gPicks[p.slug]=1});
  var related=GUIDES.filter(function(x){return x.id!==g.id&&x.id!==prev.id&&x.id!==next.id}).map(function(x){
    var score=(x.cat===g.cat?3:0);
    x.title.toLowerCase().split(/[^a-z0-9]+/).forEach(function(w){if(gTok[w])score+=2});
    var xt=TOP10[x.id]; if(xt)xt[2].forEach(function(n){var pp=PRODUCTS[n-1];if(pp&&gPicks[pp.slug])score+=4});
    return {g:x,score:score};
  }).sort(function(a,b){return b.score-a.score}).slice(0,3).map(function(o){return o.g});
  var isVs=/\bvs\b/i.test(g.title);
  var whyText=function(p,i){return pickWhy(p,i,g,t10)};
  var rankHtml=ranked.map(function(p,i){
    var label=(i===0?"★ Best overall · ":"")+p.best;
    var dd=p.d||[]; var structured=String(dd[0]||"").indexOf("|")>-1;
    var pe=(typeof PRODUCT_ENRICH!=="undefined")?PRODUCT_ENRICH[String(PRODUCTS.indexOf(p)+1)]:null;
    var chooseIf=structured?(dd[2]||p.best):p.best; var skipIf=structured?(dd[3]||p.con):p.con;
    var checkFirst=(pe&&pe.checkBeforeBuy)||(structured?dd[1]:"");
    return '<article class="rank-item"><div class="rank-media"><span class="rank-num">#'+(i+1)+'</span>'
      +'<img src="/'+p.img+'\" alt="'+p.name+' — '+p.best.toLowerCase()+'" loading="lazy" decoding="async"></div>'
      +'<div><span class="rank-best">'+label+'</span>'
      +'<h3>'+(i+1)+'. <a href="/product/'+p.slug+'/">'+p.name+'</a></h3>'
      +'<p>'+whyText(p,i)+'</p>'
      +'<div class="fornot" style="margin:12px 0"><div style="background:var(--sage2)"><b style="color:var(--ink)">✓ Choose this if…</b><span style="color:var(--muted)">'+chooseIf+'</span></div><div style="background:var(--sage2)"><b style="color:var(--ink)">✕ Skip this if…</b><span style="color:var(--muted)">'+skipIf+'</span></div></div>'
      +(checkFirst?'<p class="prose" style="margin:8px 0"><b>Check before buying:</b> '+checkFirst+'. Confirm the exact variant, dimensions and contents on Amazon.</p>':"")
      +'<div class="rank-pc"><div><b style="color:var(--good)">✓ Pros</b><ul>'+p.pros.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul></div>'
      +'<div><b style="color:var(--bad)">✕ Honest con</b><ul><li>'+p.con+'</li></ul></div></div>'
      +'<div class="rank-cta"><a class="btn" href="'+p.url+'" target="_blank" data-amazon rel="sponsored nofollow noopener" aria-label="Check price on Amazon for '+p.name+'">Check price on Amazon ↗</a>'
      +'<a class="btn ghost" href="/product/'+p.slug+'/">Read our full '+p.name+' review →</a></div>'
      +'</div></article>';
  }).join("");
  var top5=ranked.map(function(p,i){
    return '<tr><td data-label="Rank">#'+(i+1)+'</td><td data-label="Product"><a href="/product/'+p.slug+'/">'+p.name+'</a></td><td data-label="Best for">'+p.best+'</td><td data-label="Key strength">'+p.pros[0]+'</td><td data-label="Drawback">'+p.con+'</td><td data-label="Price"><a href="'+p.url+'" target="_blank" data-amazon rel="sponsored nofollow noopener" aria-label="Check price on Amazon for '+p.name+'">Check price on Amazon</a></td></tr>';
  }).join("");
  var vsRows=isVs?g.compare.map(function(r){
    return '<tr><td data-label="Option">'+r[0]+'</td><td data-label="Best for">'+r[1]+'</td><td data-label="Footprint">'+r[2]+'</td><td data-label="Price">'+r[3]+'</td><td data-label="Our take">'+r[4]+'</td></tr>';
  }).join(""):"";
  var faqList=guideFaqList(g);
  var faqs=faqList.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join("");
  document.getElementById("guideContent").innerHTML=
    '<nav class="crumb"><a href="/">Home</a><span>›</span><a href="/categories/">Categories</a><span>›</span><a href="/'+catUrl(catById[g.cat])+'">'+catName[g.cat]+'</a><span>›</span><span>Guide</span></nav>'
    +'<section style="padding-top:20px"><div class="featured">'
    +'<div class="featured-top"><img src="/'+g.img+'\" alt="'+g.alt+'"><div class="featured-txt">'
    +'<span class="kicker">★ '+catName[g.cat]+' · Buying guide · '+ranked.length+' relevant pick'+(ranked.length===1?'':'s')+'</span><h1>'+g.title+'</h1>'
    +'<p class="byline"><img class="author-thumb" src="/assets/author-jahan-ali-160.webp" alt="" width="28" height="28" loading="lazy" decoding="async"><a href="/author/"><b>Jahan Ali</b></a> <span class="byline-meta">· '+g.updated+' · '+g.mins+' min read</span></p>'
    +'<p class="affiliate-disclosure"><b>Affiliate disclosure:</b> As an Amazon Associate I earn from qualifying purchases. Amazon links on this page may earn Havhome a commission at no extra cost to you. <a href="/disclosure/">Learn more</a>.</p>'
    +'<div class="verdict"><b>Quick verdict</b><span>'+g.verdict+' <b>Best overall:</b> <a href="/product/'+topPick.slug+'/" style="color:inherit;text-decoration:underline">'+topPick.name+'</a> ('+topPick.best.toLowerCase()+').</span></div>'
    +'<div class="fornot"><div><b>✓ Get this if…</b><span>'+g.forWho+'</span></div><div><b>✕ Skip if…</b><span>'+g.skip+'</span></div></div>'
    +'<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="'+topPick.url+'" target="_blank" data-amazon rel="sponsored nofollow noopener" aria-label="Check price on Amazon for '+topPick.name+'">Check price on Amazon ↗</a>'
    +'<button class="btn ghost" type="button" id="guideSave" aria-pressed="'+(!!saved[g.id])+'" style="color:#f0c987;border-color:#f0c987">'+(saved[g.id]?"♥ Saved":"♡ Save guide")+'</button><a class="btn ghost" target="_blank" rel="noopener" style="color:#f0c987;border-color:#f0c987" href="https://www.pinterest.com/pin/create/button/?url='+encodeURIComponent('https://www.havhome.com/guide/'+g.id+'/')+'&media='+encodeURIComponent('https://www.havhome.com/'+g.img)+'&description='+encodeURIComponent(g.title+' — Havhome')+'">Save to Pinterest</a></div>'
    +'</div></div>'
    +'<div class="featured-body">'
    +'<div class="prose"><p style="font-size:1.08rem">'+g.intro+'</p>'
    +'<p>'+["We kept this list short on purpose: only picks that genuinely fit ","No filler here — every pick below is actually for ","A short list beats a padded one, so these are the picks that fit ","We cut anything off-topic; what remains is for "][hashStr(g.id)%4]+t10[1]+'. The list starts with <b>'+topPick.name+'</b>; lower picks win when your room, body, pet or routine differs. We research specifications and owner-feedback patterns and do not claim hands-on testing we have not done (<a href="/how/">how we choose</a>). Prices are not printed here because listings change — check the current price and variant on Amazon.</p>'+sourceBox(g)+enrichGuideHtml(g,"answer")+'</div>'
    +'<div class="quick-verdict"><img src="/'+topPick.img+'\" alt="'+topPick.name+' — '+topPick.best.toLowerCase()+'" loading="lazy" decoding="async">'
    +'<div><span class="kicker">Best overall pick</span><h3><a href="/product/'+topPick.slug+'/">'+topPick.name+'</a></h3>'
    +'<p>'+topPick.blurb+' '+topPick.pros[0]+'.</p>'
    +'<div class="rank-cta"><a class="btn small" href="'+topPick.url+'" target="_blank" data-amazon rel="sponsored nofollow noopener" aria-label="Check price on Amazon for '+topPick.name+'">Check price on Amazon ↗</a>'
    +'<a class="btn ghost small" href="/product/'+topPick.slug+'/">Read the full review →</a></div></div></div>'
    +'<h2 id="g-compare">Comparison table: picks at a glance</h2>'
    +'<table class="compare"><thead><tr><th>Rank</th><th>Product</th><th>Best for</th><th>Key strength</th><th>Drawback</th><th>Price</th></tr></thead><tbody>'+top5+'</tbody></table>'
    +(isVs?'<h3>Head-to-head: how the options compare</h3><table class="compare"><thead><tr><th>Option</th><th>Best for</th><th>Footprint</th><th>Price</th><th>Our take</th></tr></thead><tbody>'+vsRows+'</tbody></table>':"")
    +'<div class="toc"><b>In this guide</b>'
    +'<button type="button" data-to="g-top10">'+t10[0]+'</button>'
    +'<button type="button" data-to="g-buying">How to choose: buying guide</button>'
    +'<button type="button" data-to="g-compare">Comparison table</button>'
    +'<button type="button" data-to="g-faq">FAQ: common questions</button>'
    +'<button type="button" data-to="g-final">Final verdict</button></div>'
    +'<h2 id="g-top10">'+t10[0]+'</h2>'
    +'<div class="prose"><p>Ranked for '+t10[1]+'. Each card states who it suits, who should skip it, and its honest downside.</p></div>'
    +'<div class="rank-list">'+rankHtml+'</div>'
    +'<h2 id="g-buying">How to choose: buying guide &amp; what to look for</h2>'
    +'<div class="prose"><p>For '+t10[1]+', start with the constraint you cannot change — room size, strength, pet, rental rules or cleaning tolerance — then compare features. In this guide the recurring decision points are:</p></div>'
    +'<ol class="inside-list">'+g.inside.map(function(i){return "<li>"+i+"</li>"}).join("")+'</ol>'
    +'<h3>Why we like this approach — and what we don\'t</h3>'
    +'<div class="pc"><div class="good"><h4>✓ What works</h4><ul>'+g.pros.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul></div>'
    +'<div class="bad"><h4>✕ Common mistakes &amp; downsides</h4><ul>'+g.cons.map(function(x){return "<li>"+x+"</li>"}).join("")+'</ul></div></div>'
    +'<div class="prose"><p><b>Decision shortcut:</b> '+g.forWho+' If that sounds like you, begin with '+topPick.name+'. If '+(ranked[1]?ranked[1].best.toLowerCase():'a narrower use case')+' matters more, compare #2 before buying. <b>Skip this whole category for now if:</b> '+g.skip+'</p></div>'
    +enrichGuideHtml(g)
    +enrichGuideHtml(g,"cluster")
    +'<h2 id="g-faq">FAQ: common questions</h2><div class="faq">'+faqs+'</div>'
    +'<div class="big-cta" style="margin:28px 0 8px"><div><span class="kicker">Shop separately</span><h2>Want more product picks?</h2><p>Browse the full range of '+PRODUCTS.length+' picks in the Products section.</p></div><a class="btn" href="/products/">Browse all products →</a></div>'
    +'<div class="big-cta" style="margin:28px 0 8px"><div><span class="kicker">Free newsletter</span><h2>Measure first. Buy once.</h2><p>One short email with new small-space guides and honest downsides. No spam.</p></div><a class="btn" href="/newsletter/">Join free →</a></div>'
     +'<div class="final-verdict" id="g-final"><p><b>Final verdict</b>'+g.verdict+' For '+t10[1]+', buy '+topPick.name+' first'+(ranked[1]?'; choose '+ranked[1].name+' instead when '+ranked[1].best.toLowerCase()+' matters more':'')+(ranked[2]?'; and '+ranked[2].name+' when '+ranked[2].best.toLowerCase()+' is your priority':'')+'.</p><a class="btn" href="'+topPick.url+'" target="_blank" data-amazon rel="sponsored nofollow noopener" aria-label="Check price on Amazon for '+topPick.name+'">Check price on Amazon ↗</a></div>'
    +'</div></div></section>'
    +'<div class="prevnext"><a href="/guide/'+prev.id+'/"><span>← Previous guide</span><b>'+prev.title+'</b></a>'
    +'<a class="next" href="/guide/'+next.id+'/"><span>Next guide →</span><b>'+next.title+'</b></a></div>'
    +'<section><div class="sec-head"><div><span class="kicker">Keep reading</span><h2>Related '+catName[g.cat]+' guides</h2></div><a class="btn ghost" href="/'+catUrl(catById[g.cat])+'">More in '+catName[g.cat]+' →</a></div>'
    +'<div class="guide-grid" id="relatedGuides"></div></section>';
  fillGuides(document.getElementById("relatedGuides"),related);
  document.getElementById("guideSave").onclick=function(){
    saved[g.id]=!saved[g.id];
    this.textContent=saved[g.id]?"♥ Saved":"♡ Save guide";this.setAttribute("aria-pressed",!!saved[g.id]);
    updateSavedUI(g.id);
  };
  document.querySelectorAll("[data-to]").forEach(function(b){
    b.onclick=function(){
      var t=document.getElementById(b.dataset.to); if(!t)return;
      var y=t.getBoundingClientRect().top+(window.pageYOffset||document.documentElement.scrollTop||0)-110;
      try{window.scrollTo({top:Math.max(0,y),behavior:"instant"})}catch(e){window.scrollTo(0,Math.max(0,y))}
    };
  });
}


/* saved + search pages */
function renderSaved(){
  var list=GUIDES.filter(function(g){return saved[g.id]});
  var box=document.getElementById("savedContent"); if(!box)return;
  if(!list.length){
    box.innerHTML='<div class="empty-box"><b>Nothing saved yet</b><p>Tap ♡ on any guide and it will wait for you here.</p><p style="margin-top:16px"><a class="btn" href="/guides/">Browse all guides</a></p></div>';
    return;
  }
  box.innerHTML='<section style="padding-top:28px"><div class="guide-grid" id="savedGrid"></div></section>';
  fillGuides(document.getElementById("savedGrid"),list);
}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function renderSearchLanding(){
  var box=document.getElementById("searchContent"); if(!box)return;
  box.innerHTML=
    '<nav class="crumb"><a href="/">Home</a><span>›</span><span>Search</span></nav>'
    +'<div class="page-head"><span class="kicker">Search Havhome</span><h1>What are you looking for?</h1>'
    +'<p>Search all guides, product picks and categories — try “kitchen”, “lamp”, “storage” or “gift”.</p></div>'
    +'<form class="searchbar" data-search-form style="margin:22px 0"><input type="search" placeholder="Search guides and products…" aria-label="Search Havhome"><button class="btn" type="submit">Search</button></form>'
    +'<div class="other-cats" style="margin-bottom:22px">'+CATS.map(function(c){return '<a href="/'+catUrl(c)+'">'+c.name+' →</a>'}).join("")+'</div>';
  bindSearchForms();
}
function renderSearch(q){
  var query=q.toLowerCase();
  var list=GUIDES.filter(function(g){
    var t10=TOP10[g.id];var t10names=t10?t10[2].map(function(n){return PRODUCTS[n-1].name}).join(" "):"";
    return (g.title+" "+g.text+" "+g.intro+" "+g.verdict+" "+catName[g.cat]+" "+t10names).toLowerCase().indexOf(query)!==-1;
  });
  var cats=CATS.filter(function(c){return (c.name+" "+c.desc+" "+c.long).toLowerCase().indexOf(query)!==-1});
  var prods=PRODUCTS.filter(function(p){return (p.name+" "+p.best+" "+p.blurb+" "+catName[p.cat]).toLowerCase().indexOf(query)!==-1});
  document.getElementById("searchContent").innerHTML=
    '<nav class="crumb"><a href="/">Home</a><span>›</span><span>Search</span></nav>'
    +'<div class="page-head"><span class="kicker">Search results</span><h1>“'+esc(q)+'”</h1>'
    +'<p>'+list.length+' guide'+(list.length===1?"":"s")+(prods.length?", "+prods.length+" product pick"+(prods.length===1?"":"s"):"")+(cats.length?" and "+cats.length+" categor"+(cats.length===1?"y":"ies"):"")+' matched your search.</p></div>'
    +'<form class="searchbar" data-search-form style="margin:22px 0"><input type="search" value="'+esc(q)+'" aria-label="Search guides"><button class="btn" type="submit">Search</button></form>'
    +(cats.length?'<div class="other-cats" style="margin-bottom:22px">'+cats.map(function(c){return '<a href="/'+catUrl(c)+'">'+c.name+' →</a>'}).join("")+'</div>':"")
    +(prods.length?'<div class="sec-head" style="margin-top:8px"><div><span class="kicker">Amazon picks</span><h2>Matching products</h2></div></div>'+'<div class="prod-grid" id="searchProds" style="margin-bottom:34px"></div>':"")
    +(list.length?'<div class="guide-grid" id="searchGrid"></div>'
      :(prods.length?"":'<div class="empty-box"><b>No guides match “'+esc(q)+'” yet</b><p>Try “kitchen”, “lamp”, “storage” or “gift” — or browse everything.</p><p style="margin-top:16px"><a class="btn" href="/guides/">All guides</a> <a class="btn ghost" href="/categories/">Categories</a></p></div>'));
  if(list.length)fillGuides(document.getElementById("searchGrid"),list.slice(0,24));
  if(prods.length)fillProducts(document.getElementById("searchProds"),prods.slice(0,24));
  bindSearchForms();
}

/* header category nav + footer + about map */
function buildCatNav(){
var catNav=document.getElementById("catNav");
var footCats=document.getElementById("footCats");
if(catNav)catNav.innerHTML="";
if(footCats)footCats.innerHTML="";
CATS.forEach(function(c){
  var a=document.createElement("a"); a.href="/"+catUrl(c); a.textContent=c.name; a.dataset.catlink=c.id;
  if(catNav)catNav.appendChild(a);
  var f=document.createElement("a"); f.href="/"+catUrl(c); f.textContent=c.name;
  if(footCats)footCats.appendChild(f);
});
var aboutMapEl=document.getElementById("aboutMap");
if(aboutMapEl)aboutMapEl.innerHTML=
  '<div><h3>Categories</h3>'+CATS.map(function(c){return '<a href="/'+catUrl(c)+'">'+c.name+'</a>'}).join("")+'</div>'
  +'<div><h3>Guides</h3><a href="/guides/">All guides</a><a href="/products/">All products</a><a href="/guide/entryway/">Guide of the week</a><a href="/saved/">Saved guides</a></div>'
  +'<div><h3>Legal &amp; trust</h3><a href="/about/">About us</a><a href="/author/">Author</a><a href="/contact/">Contact</a><a href="/how/">How we choose / Editorial policy</a><a href="/disclosure/">Affiliate disclosure</a><a href="/privacy/">Privacy policy</a><a href="/terms/">Terms of use</a><a href="/cookies/">Cookie policy</a><a href="/newsletter/">Newsletter</a></div>';

}
/* search forms */
function bindSearchForms(){
  document.querySelectorAll("[data-search-form]").forEach(function(form){
    form.onsubmit=function(e){
      e.preventDefault();
      var q=form.querySelector("input").value.trim();
      if(q)navigate("search/"+encodeURIComponent(q)+"/");
    };
  });
}
bindSearchForms();

/* contact + newsletter forms -> FormSubmit, delivered to hello@havhome.com.
   AJAX first so the visitor stays on the page; if the request itself fails
   (network/CORS), fall back to a normal form POST to the form's action. */
function bindFormSubmit(formId,noteId,opts){
  var form=document.getElementById(formId);
  if(!form)return;
  var note=document.getElementById(noteId);
  var btn=form.querySelector('button[type="submit"]');
  var btnLabel=btn?btn.textContent:"";
  function setNote(cls,html){if(note){note.className="note"+(cls?" "+cls:"");note.innerHTML=html;}}
  function setBusy(busy){if(btn){btn.disabled=busy;btn.textContent=busy?opts.sending:btnLabel;}}
  form.onsubmit=function(e){
    e.preventDefault();
    if(!form.checkValidity()){form.reportValidity();return;}
    var topic=form.querySelector('[name="topic"]');
    var subj=form.querySelector('[name="_subject"]');
    if(topic&&subj)subj.value="New Havhome contact message — "+topic.value;
    setBusy(true);
    setNote("",opts.sendingNote);
    var ctrl=("AbortController" in window)?new AbortController():null;
    var timer=ctrl?setTimeout(function(){ctrl.abort()},12000):null;
    fetch("https://formsubmit.co/ajax/hello@havhome.com",{
      method:"POST",
      headers:{"Accept":"application/json"},
      body:new FormData(form),
      signal:ctrl?ctrl.signal:undefined
    }).then(function(r){
      return r.json().catch(function(){return{};}).then(function(data){return{ok:r.ok,data:data};});
    }).then(function(res){
      if(timer)clearTimeout(timer);
      setBusy(false);
      if(res.ok&&res.data&&String(res.data.success)!=="false"){
        form.reset();
        setNote("ok",opts.success);
      }else{
        setNote("err",'Something went wrong and your message was not sent. Please try again, or email us directly at <a href="mailto:hello@havhome.com">hello@havhome.com</a>.');
      }
    }).catch(function(){
      if(timer)clearTimeout(timer);
      setBusy(false);
      setNote("err",'We could not confirm delivery. Your text is still in the form — please try once more, or email <a href="mailto:hello@havhome.com">hello@havhome.com</a> directly.');
    });
  };
}
bindFormSubmit("contactForm","contactNote",{
  sending:"Sending…",
  sendingNote:"Sending your message…",
  success:"✓ Message sent — thank you! We'll reply to your email within 2–3 business days."
});
bindFormSubmit("newsForm","newsNote",{
  sending:"Joining…",
  sendingNote:"Adding you to the list…",
  success:"✓ You're on the list — welcome to the Havhome letter!"
});

/* burger */
var nav=document.getElementById("navLinks");
var burger=document.getElementById("burger");
burger.onclick=function(){
  var open=nav.classList.toggle("open");
  burger.setAttribute("aria-expanded",open?"true":"false");
  burger.setAttribute("aria-label",open?"Close menu":"Open menu");
};

/* router — every section is its own page, clean URLs via the History API */
var TITLES={home:"Havhome | Honest Home Product Reviews & Buying Guides",categories:"Home Categories: Kitchen, Organization, Decor & More | Havhome",guides:"Home Buying Guides & Best-Of Roundups (2026) | Havhome",products:"Home Product Reviews: Honest Picks Compared | Havhome",pinterest:"Pinterest Pins — Havhome",how:"How Havhome Chooses & Reviews Products | Editorial Policy",about:"About Havhome: Honest Home Reviews, Verdict First",saved:"Saved Guides — Havhome",newsletter:"Havhome Letter: Occasional Cozy Home Finds",disclosure:"Affiliate Disclosure | Havhome",privacy:"Privacy Policy | Havhome",terms:"Terms of Use | Havhome",cookies:"Cookie Policy | Havhome",contact:"Contact Havhome — Questions & Corrections",author:"Jahan Ali — Havhome Founder, Author & Editorial Method",notfound:"Page Not Found — Havhome"};
var ALIASES={"privacy-policy":"privacy","terms-of-use":"terms","terms-and-conditions":"terms","cookie-policy":"cookies","affiliate-disclosure":"disclosure","about-us":"about","contact-us":"contact","how-we-test":"how","editorial-policy":"how","editorial":"how"};
function showPage(id,title,navKey,catId){
  document.querySelectorAll(".page").forEach(function(p){p.classList.toggle("active",p.id==="page-"+id)});
  document.title=title;
  document.querySelectorAll("[data-nav]").forEach(function(a){a.classList.toggle("active",a.dataset.nav===navKey)});
  document.querySelectorAll("[data-catlink]").forEach(function(a){a.classList.toggle("active",a.dataset.catlink===catId)});
  nav.classList.remove("open");
  burger.setAttribute("aria-expanded","false");
  burger.setAttribute("aria-label","Open menu");
  try{window.scrollTo(0,0)}catch(e){}
}
var BASE=window.__HAVHOME_BASE__||"/";
var currentPath=null;
function canonicalPath(path){
  var p=String(path||"");
  if(p===BASE.slice(0,-1)||p===""||p==="./"||p===".")return BASE;
  if(p.indexOf(BASE)===0)p=p.slice(BASE.length);
  p=p.replace(/^\.?\//,"").replace(/^\/+|\/+$/g,"");
  if(p==="index.html")p="";
  return BASE+(p?p+"/":"");
}
var SITE="https://www.havhome.com/";
var DESCS={home:"Havhome: honest home product reviews and buying guides — kitchen, organization, decor, cleaning, garden, desk, senior comfort and pet home. Verdict first.",categories:"Eight home categories to browse: kitchen, organization, cozy decor and lighting, cleaning, garden and patio, desk and office, senior comfort and pet home.",guides:"Home buying guides: kitchen, organization, decor, cleaning, garden, desk, senior comfort and pet home — short pick lists, pros and cons.",products:"Home product reviews compared honestly: kitchen, organization, lighting, cleaning, garden, desk, senior comfort and pet picks — pros, cons, verdicts.",pinterest:"Havhome Pinterest pins: cozy home ideas, organization, kitchen finds and pet home picks.",how:"How Havhome chooses and reviews home products: our research methodology, honest pros and cons, who each pick suits, and why rankings are never paid for.",about:"About Havhome: honest, verdict-first home product reviews — cozy finds for kitchen, organization, decor, cleaning, garden, desk, seniors and pets.",saved:"Your saved Havhome guides.",newsletter:"Join the Havhome letter for occasional cozy, useful home finds — a pick, a skip and a five-minute reset. No spam.",disclosure:"Havhome affiliate disclosure: how Amazon affiliate commissions work and why they never change our rankings.",privacy:"Havhome privacy policy: what data havhome.com collects, how cookies and analytics are used, how information is shared, and your rights and choices.",terms:"Havhome terms of use: how havhome.com works, retailer links and purchases on Amazon, accuracy of reviews, and acceptable use of the site.",cookies:"Havhome cookie policy: the cookies havhome.com uses, retailer cookies, and how to control or delete cookies in your browser.",contact:"Contact Havhome at hello@havhome.com with questions, corrections or product suggestions — we read every message and fix mistakes openly.",author:"Meet Jahan Ali, founder and editor of Havhome: how we research home products, decide rankings, handle corrections and state downsides honestly.",notfound:"This Havhome page could not be found. Browse our guides and product picks instead."};
function truncDesc(d){d=String(d||DESCS.home).replace(/\s+/g," ").trim();if(d.length>155)d=d.slice(0,152).replace(/\s+\S*$/,"")+"…";return d}
function setTag(sel,attr,val){var el=document.querySelector(sel);if(el&&val)el.setAttribute(attr,val)}
function crumb(items){return {"@type":"BreadcrumbList","itemListElement":items.map(function(it,i){return {"@type":"ListItem","position":i+1,"name":it[0],"item":SITE+it[1]}})}}
function setSchema(graph){
  var el=document.getElementById("pageSchema");
  if(!graph){if(el)el.remove();return}
  if(!el){el=document.createElement("script");el.type="application/ld+json";el.id="pageSchema";document.head.appendChild(el)}
  el.textContent=JSON.stringify({"@context":"https://schema.org","@graph":graph});
}

/* HAVHOME SEO 2026-12-25 */
var CAT_SEO={},GUIDE_SEO={};
function seoGuideTitle(g){
  var o=GUIDE_SEO[g.id]; if(o&&o.title)return o.title;
  var t=g.title;
  if((t+" | Havhome").length<=68)return t+" | Havhome";
  return t;
}
function seoGuideDesc(g){
  var o=GUIDE_SEO[g.id]; if(o&&o.desc)return o.desc;
  var d=g.text.replace(/\s+$/,"");
  var suffixes=[" See the short pick list, honest pros and cons, a comparison table and FAQ."," Short pick list, pros and cons, comparison table and FAQ inside."," Short pick list with honest pros and cons inside."," Short pick list and honest cons inside."];
  for(var i=0;i<suffixes.length;i++){if((d+suffixes[i]).length<=155)return d+suffixes[i]}
  return d;
}
function seoProductTitle(p){
  if((p.name+" Review | Havhome").length<=68)return p.name+" Review | Havhome";
  if((p.name+" Review").length<=68)return p.name+" Review";
  return p.name;
}
function seoProductDesc(p){
  var d=p.blurb.replace(/\s+$/,"");
  var suffixes=[" Honest pros, cons, specs and who should skip it — verdict first."," Honest pros, cons and who it suits."," Pros, cons and who it suits."," Honest pros and cons."];
  for(var i=0;i<suffixes.length;i++){if((d+suffixes[i]).length<=155)return d+suffixes[i]}
  return d;
}
function seoCatTitle(c){var o=CAT_SEO[c.id];return o?o.title:c.name+" | Havhome"}
function seoCatDesc(c){var o=CAT_SEO[c.id];return o?o.desc:c.long}
function faqSchema(list){return {"@type":"FAQPage","mainEntity":list.map(function(f){return {"@type":"Question","name":f[0],"acceptedAnswer":{"@type":"Answer","text":f[1]}}})}}
function itemListSchema(name,items){return {"@type":"ItemList","name":name,"numberOfItems":items.length,"itemListElement":items.map(function(it,i){return {"@type":"ListItem","position":i+1,"name":it[0],"url":SITE+it[1]}})}}
function guideFaqList(g){
  var t10=TOP10[g.id]||[g.title,"this topic",[]];
  var ranked=t10[2].map(function(n){return PRODUCTS[n-1]}).filter(function(x){return !!x});
  var topPick=ranked[0]||productsIn(g.cat)[0];
  var list=(g.faq||[]).map(function(f){return Array.isArray(f)?f:[f.q,f.a]}).filter(function(f){return f[0]&&f[1]});
  var _e=(typeof GUIDE_ENRICH!=="undefined")?GUIDE_ENRICH[g.id]:null; if(_e&&_e.faqExtra)_e.faqExtra.forEach(function(f){var n=Array.isArray(f)?f:[f.q,f.a];if(n[0]&&n[1])list.push(n)});
  list.push(["Who is this guide for — and who should skip it?","Get this if: "+g.forWho+" Skip if: "+g.skip]);
  if(topPick)list.push(["What is the best overall pick for "+t10[1]+"?","Our top-ranked pick is the "+topPick.name+" ("+topPick.best.toLowerCase()+"). "+topPick.blurb+" Compare it with the other labeled picks if your space or routine differs."]);
  if(topPick)list.push(["What should I confirm before ordering the "+topPick.name+"?","Confirm the current variant, dimensions and contents on Amazon, then weigh its stated downside: "+topPick.con.replace(/\.$/,"")+"."]);
  return list;
}

function setMeta(desc,opts){
  opts=opts||{};
  var d=truncDesc(desc), title=opts.title||document.title;
  var url=opts.url||(document.getElementById("canonical")||{}).href||SITE;
  var img=opts.image?(opts.image.indexOf("http")===0?opts.image:SITE+opts.image):SITE+"assets/hero.webp";
  setTag('meta[name="description"]',"content",d);
  setTag("#robotsMeta","content",opts.robots||"index,follow,max-image-preview:large,max-snippet:-1");
  setTag('meta[property="og:type"]',"content",opts.type||"website");
  setTag('meta[property="og:title"]',"content",title);
  setTag('meta[property="og:description"]',"content",d);
  setTag('meta[property="og:url"]',"content",url);
  setTag('meta[property="og:image"]',"content",img);
  setTag('meta[property="og:image:alt"]',"content",opts.imageAlt||title);
  setTag('meta[name="twitter:title"]',"content",title);
  setTag('meta[name="twitter:description"]',"content",d);
  setTag('meta[name="twitter:image"]',"content",img);
  setTag('meta[name="twitter:image:alt"]',"content",opts.imageAlt||title);
  setSchema(opts.schema||null);
}
function guideSchema(g){
  var url=SITE+"guide/"+g.id+"/", cat=catById[g.cat];
  var art={"@type":"Article","headline":g.title,"description":truncDesc(seoGuideDesc(g)),"image":SITE+g.img,"url":url,"inLanguage":"en-US","author":{"@type":"Person","name":"Jahan Ali","url":SITE+"author/","image":SITE+"assets/author-jahan-ali.webp","jobTitle":"Founder and Editor","worksFor":{"@id":SITE+"#organization"},"sameAs":["https://www.linkedin.com/in/mjjahan/","https://www.facebook.com/mjjahan2/","https://www.instagram.com/mjjahanali/"]},"publisher":{"@id":SITE+"#organization"},"mainEntityOfPage":url,"articleSection":cat?cat.name:"Guides"};
  var m=/^([A-Za-z]+) (\d{4})$/.exec(g.updated||"");
  var months={January:"01",February:"02",March:"03",April:"04",May:"05",June:"06",July:"07",August:"08",September:"09",October:"10",November:"11",December:"12"};
  art.dateModified="2026-12-28";
  var graph=[art,crumb([["Home",""],["All Guides","guides/"]].concat(cat?[[cat.name,catUrl(cat)]]:[]).concat([[g.title,"guide/"+g.id+"/"]]))];
  var t10=TOP10[g.id];
  if(t10)graph.push(itemListSchema(t10[0],t10[2].map(function(n){return PRODUCTS[n-1]}).filter(function(p){return !!p}).map(function(p){return [p.name,"product/"+p.slug+"/"]})));
  graph.push(faqSchema(guideFaqList(g)));
  return graph;
}

function catSchema(c){
  var url=SITE+catUrl(c);
  var graph=[{"@type":"CollectionPage","name":c.name,"url":url,"description":truncDesc(seoCatDesc(c)),"image":SITE+c.img,"inLanguage":"en-US","isPartOf":{"@id":SITE+"#website"}},
    crumb([["Home",""],["Categories","categories/"],[c.name,catUrl(c)]]),
    itemListSchema(c.name+" guides",guidesIn(c.id).map(function(g){return [g.title,"guide/"+g.id+"/"]}))];
  var o=CAT_SEO[c.id]; if(o&&o.faq)graph.push(faqSchema(o.faq));
  return graph;
}
function productSchema(p){
  var url=SITE+"product/"+p.slug+"/", d=p.d||[];
  var graph=[{"@type":"ItemPage","name":p.name,"url":url,"description":truncDesc(seoProductDesc(p)),"image":SITE+p.img,"inLanguage":"en-US","isPartOf":{"@id":SITE+"#website"}},
    crumb([["Home",""],["All Products","products/"],[catName[p.cat]||"Products",catById[p.cat]?catUrl(catById[p.cat]):"products/"],[p.name,"product/"+p.slug+"/"]])];
  var structured=String(d[0]||"").indexOf("|")>-1;
  if(structured&&d[5]&&d[6])graph.push(faqSchema([[d[5],d[6]],["Where can I check the current price of the "+p.name+"?","Prices on Amazon change often, so we never print a static price here. Use the “Check price on Amazon” button on this page for the current price and availability."],["Who is the "+p.name+" best for?",p.best+". "+(structured?(d[2]||""):p.blurb)+" Skip it if: "+(structured?(d[3]||""):p.con)]]));
  if(!structured)graph.push(faqSchema([["Who is the "+p.name+" best for?",p.best+". "+p.blurb+" Skip it if: "+p.con],["Where can I check the current price?","Prices on Amazon change often, so we never print a static price here. Use the “Check price on Amazon” button above for the current price and availability."]]));
  return graph;
}
function listingSchema(head){
  var url=SITE+head+"/";
  var base={"@type":"CollectionPage","name":TITLES[head],"url":url,"description":truncDesc(DESCS[head]||DESCS.home),"inLanguage":"en-US","isPartOf":{"@id":SITE+"#website"}};
  var graph=[base,crumb([["Home",""],[TITLES[head].replace(/ \| Havhome$/,"").replace(/ — Havhome$/,""),head+"/"]])];
  if(head==="guides")graph.push(itemListSchema("Havhome buying guides",GUIDES.map(function(g){return [g.title,"guide/"+g.id+"/"]})));
  if(head==="products")graph.push(itemListSchema("Havhome product reviews",PRODUCTS.map(function(p){return [p.name,"product/"+p.slug+"/"]})));
  if(head==="categories")graph.push(itemListSchema("Havhome home categories",CATS.map(function(c){return [c.name,catUrl(c)]})));
  return graph;
}

function route(path){
  if(window.__havRouteInit&&window.gtag&&location.pathname!==window.__havLastPath){gtag('event','page_view',{page_path:location.pathname,page_title:document.title});}
  window.__havRouteInit=true;window.__havLastPath=location.pathname;
  if(typeof HAVHOME_DATA_READY!=="undefined"&&!HAVHOME_DATA_READY){loadHavhomeData(function(){renderAll();route(path)});return;}
  /* Legacy hash pasted after load: swap it for the clean path, no reload. */
  if(location.hash.indexOf("#/")===0){
    var clean=location.hash.slice(2).replace(/^\/+|\/+$/g,"");
    var target=canonicalPath(clean);
    try{history.replaceState(null,"",target)}catch(e){}
    path=target;
  }
  if(typeof path!=="string"||!path)path=location.pathname;
  currentPath=canonicalPath(path);
  var rel=currentPath.slice(BASE.length);
  /* aliases canonicalize to their primary URL, never to themselves */
  var relParts=rel.split("/").filter(function(x){return x.length});
  if(relParts.length===1&&ALIASES[relParts[0]])rel=ALIASES[relParts[0]]+"/";
  if(rel==="category/pet-home/")rel="pet-home/";
  var canon=document.getElementById("canonical");
  if(canon)canon.href="https://www.havhome.com/"+rel;
  var parts=rel.split("/").filter(function(x){return x.length});
  if(!parts.length){setMeta(DESCS.home,{title:TITLES.home,url:SITE,schema:[{"@type":"WebPage","name":TITLES.home,"url":SITE,"description":DESCS.home,"isPartOf":{"@id":SITE+"#website"}}]});showPage("home",TITLES.home,"home");return}
  var head=ALIASES[parts[0]]||parts[0];
  if(head==="pet-home"){
    var pc=catById["pet-home"]; renderCategory(pc); setMeta(seoCatDesc(pc),{title:seoCatTitle(pc),image:pc.img,imageAlt:pc.alt,url:SITE+"pet-home/",schema:catSchema(pc)});
    showPage("category",seoCatTitle(pc),"categories","pet-home"); return;
  }
  if(head==="category"&&parts[1]&&catById[parts[1]]){
    var c=catById[parts[1]]; renderCategory(c); setMeta(seoCatDesc(c),{title:seoCatTitle(c),image:c.img,imageAlt:c.alt,url:SITE+catUrl(c),schema:catSchema(c)});
    showPage("category",seoCatTitle(c),"categories",c.id); return;
  }
  if(head==="product"&&parts[1]&&productBySlug[parts[1]]){
    var pr=productBySlug[parts[1]]; renderProduct(pr); setMeta(seoProductDesc(pr),{title:seoProductTitle(pr),image:pr.img,imageAlt:pr.name+" — "+pr.best.toLowerCase(),url:SITE+"product/"+pr.slug+"/",schema:productSchema(pr)});
    showPage("product",seoProductTitle(pr),"products",pr.cat); return;
  }
  if(head==="guide"&&parts[1]&&guideById[parts[1]]){
    var g=guideById[parts[1]]; renderGuide(g); setMeta(seoGuideDesc(g),{title:seoGuideTitle(g),image:g.img,imageAlt:g.alt,type:"article",url:SITE+"guide/"+g.id+"/",schema:guideSchema(g)});
    showPage("guide",seoGuideTitle(g),"guides",g.cat); return;
  }
  if(head==="search"&&!parts[1]){
    renderSearchLanding();
    setMeta("Search Havhome guides, product picks and categories.",{title:"Search — Havhome",url:SITE+"search/",robots:"noindex,follow"});
    showPage("search","Search — Havhome","guides"); return;
  }
  if(head==="search"&&parts[1]){
    var q=parts.slice(1).join("/");
    try{q=decodeURIComponent(q)}catch(e){}
    renderSearch(q);
    setMeta("Search results for "+q+" on Havhome.",{title:"Search: "+q+" — Havhome",robots:"noindex,follow"});
    showPage("search","Search: "+q+" — Havhome","guides"); return;
  }
  if(TITLES[head]&&document.getElementById("page-"+head)){
    if(head==="saved")renderSaved();
    if(head==="products")renderProductsPage();
    setMeta(DESCS[head]||DESCS.home,{image:head==="author"?"assets/author-jahan-ali.webp":undefined,imageAlt:head==="author"?"Jahan Ali, founder and editor of Havhome":undefined,title:TITLES[head],url:SITE+head+"/",robots:(head==="saved"||head==="pinterest")?"noindex,follow":"index,follow,max-image-preview:large,max-snippet:-1",schema:(head==="author"?[{"@type":"ProfilePage","name":TITLES.author,"url":SITE+"author/","description":truncDesc(DESCS.author),"mainEntity":{"@type":"Person","name":"Jahan Ali","url":SITE+"author/","image":SITE+"assets/author-jahan-ali.webp","jobTitle":"Founder and Editor","worksFor":{"@id":SITE+"#organization"},"sameAs":["https://www.linkedin.com/in/mjjahan/","https://www.facebook.com/mjjahan2/","https://www.instagram.com/mjjahanali/","https://www.pinterest.com/havhomecom/"]}},crumb([["Home",""],["Jahan Ali","author/"]])]:(head==="guides"||head==="products"||head==="categories")?listingSchema(head):[{"@type":"WebPage","name":TITLES[head],"url":SITE+head+"/","description":truncDesc(DESCS[head]||DESCS.home)},crumb([["Home",""],[TITLES[head].replace(/ \| Havhome$/,"").replace(/ — Havhome$/,""),head+"/"]])])});
    showPage(head,TITLES[head],head); return;
  }
  setMeta(DESCS.notfound,{title:TITLES.notfound,robots:"noindex,follow"});
  showPage("notfound",TITLES.notfound,"");
}
function pageIdForPath(path){
  var rel=canonicalPath(path).slice(BASE.length);
  var parts=rel.split("/").filter(function(x){return x.length});
  if(!parts.length)return "home";
  var head=ALIASES[parts[0]]||parts[0];
  if(head==="pet-home"||head==="category")return "category";
  if(head==="guide")return "guide";
  if(head==="product")return "product";
  return head;
}
function navigate(path){
  var target=canonicalPath(path);
  /* Prerendered pages ship only their own section, so a link to a different
     page type is a normal full-page load of that static file. */
  if(!document.getElementById("page-"+pageIdForPath(target))&&target!==location.pathname){
    location.href=target; return;
  }
  if(target!==location.pathname){
    try{history.pushState(null,"",target)}catch(e){/* sandboxed preview: still render */}
  }
  route(target);
}
/* one delegated handler for every internal link on every page, including
   cards/pins/categories rendered later — a tap switches the page and the
   URL stays clean (/guide/pet-hair/, never /#/guide/pet-hair) */
document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var t=e.target;
  var tocBtn=t&&t.closest?t.closest("[data-to]"):null;
  if(tocBtn&&!tocBtn.closest("#guideContent")){
    var target=document.getElementById(tocBtn.dataset.to); if(!target)return;
    var y=target.getBoundingClientRect().top+(window.pageYOffset||document.documentElement.scrollTop||0)-120;
    try{window.scrollTo({top:Math.max(0,y),behavior:"instant"})}catch(err){window.scrollTo(0,Math.max(0,y))}
    return;
  }
  var saveBtn=t&&t.closest?t.closest("[data-save]"):null;
  if(saveBtn&&!saveBtn.onclick){var sid=saveBtn.dataset.save;saved[sid]=!saved[sid];try{localStorage.setItem("havhome-saved",JSON.stringify(saved))}catch(err){}saveBtn.classList.toggle("on",!!saved[sid]);saveBtn.textContent=saved[sid]?"♥":"♡";var sc=document.getElementById("savedCount");if(sc)sc.textContent=Object.keys(saved).filter(function(k){return saved[k]}).length;return;}
  var chip=t&&t.closest?t.closest("#guideFilters .chip,#productFilters .chip"):null;
  if(chip&&typeof HAVHOME_DATA_READY!=="undefined"&&!HAVHOME_DATA_READY){loadHavhomeData(function(){renderAll();route(location.pathname)});return;}
  var moreBtn=t&&t.closest?t.closest("#guidesMore,#productsMore"):null;
  if(moreBtn&&typeof HAVHOME_DATA_READY!=="undefined"&&!HAVHOME_DATA_READY){loadHavhomeData(function(){renderAll();route(location.pathname)});return;}
  var a=t&&t.closest?t.closest("a[href]"):null;
  if(!a)return;
  if(a.hasAttribute("data-amazon"))return; /* tracked by capture handler below */
  if(a.protocol!=="http:"&&a.protocol!=="https:")return; /* mailto: etc. */
  if(a.host!==location.host)return; /* external link */
  if(a.target==="_blank")return;
  e.preventDefault();
  navigate(a.pathname);
});
window.addEventListener("popstate",function(){route(location.pathname)});
window.addEventListener("hashchange",function(){
  if(location.hash.indexOf("#/")===0)route();
});
var HAVHOME_DATA_READY=!(window.__HAVHOME_EXTERNAL_DATA__&&!window.__HAVHOME_DATA_LOADED__);
function loadHavhomeData(cb){
  if(HAVHOME_DATA_READY){cb();return;}
  if(window.__HAVHOME_DATA_LOADING__){window.__HAVHOME_DATA_QUEUE__.push(cb);return;}
  window.__HAVHOME_DATA_LOADING__=true;window.__HAVHOME_DATA_QUEUE__=[cb];
  var sc=document.createElement("script");sc.src="/assets/data.js?v="+(window.__HAVHOME_DATA_V__||"1");sc.defer=true;
  sc.onload=function(){window.__HAVHOME_DATA_LOADED__=true;HAVHOME_DATA_READY=true;initHavhomeData();var q=window.__HAVHOME_DATA_QUEUE__;window.__HAVHOME_DATA_QUEUE__=[];q.forEach(function(f){f()});};
  sc.onerror=function(){window.__HAVHOME_DATA_LOADING__=false;showToast("Could not load the full catalog — please refresh.");};
  document.head.appendChild(sc);
}
function initHavhomeData(){
  if(window.__HAVHOME_DATA_INIT__)return;window.__HAVHOME_DATA_INIT__=true;
  PRODUCTS.forEach(function(p,i){if(Array.isArray(p.con))p.con=p.con.join("; ");p.d=DETAILS[i];p.url=AMAZON_LINKS[i];p.slug=slugify(p.name);productBySlug[p.slug]=p;});
  CATS.forEach(function(c){catName[c.id]=c.name;catById[c.id]=c});
  GUIDES.forEach(function(g){guideById[g.id]=g;g.img="assets/blog/"+g.id+".webp";if(GUIDE_ALT[g.id])g.alt=GUIDE_ALT[g.id]});
  if(window.GUIDE_ENRICH)GUIDES.forEach(function(g){var e=GUIDE_ENRICH[g.id];if(e){if(e.intro)g.intro=e.intro;if(e.verdict)g.verdict=e.verdict;}});
  buildGuideFilters();buildCatNav();
}
/* GA4 Amazon/outbound click tracking (fix 2026-12-30): capture phase so
   middle/modifier clicks count too; any Amazon host, not only data-amazon;
   fires amazon_click + the GA4 key-event names amazon_outbound_click and
   outbound_click. Consent Mode still governs storage: denied = cookieless. */
(function(){function track(e){var t=e.target;var a=t&&t.closest?t.closest("a[href]"):null;if(!a)return;var host="";try{host=new URL(a.href).hostname}catch(err){}var isAmazon=a.hasAttribute("data-amazon")||/(^|\.)amazon\.[a-z.]+$/i.test(host)||host==="amzn.to";var isOutbound=host&&host!==location.hostname;if(!isAmazon&&!isOutbound)return;var now=Date.now();if(a.__havTracked&&now-a.__havTracked<1500)return;a.__havTracked=now;var params={link_url:a.href,link_domain:host,page_path:location.pathname,transport_type:"beacon"};window.dataLayer=window.dataLayer||[];if(isAmazon){window.dataLayer.push({event:"amazon_click",link_url:a.href,page_path:location.pathname});if(window.gtag){gtag('event','amazon_click',params);gtag('event','amazon_outbound_click',params);}}if(window.gtag)gtag('event','outbound_click',params);}document.addEventListener("click",track,true);document.addEventListener("auxclick",track,true);})();
(function(){var bar=document.getElementById('consentBar');if(!bar)return;
function readCookie(n){var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):null}
function writeCookie(n,v,maxAge){var c=n+'='+encodeURIComponent(v)+'; Path=/; SameSite=Lax';if(maxAge)c+='; Max-Age='+maxAge;if(/(^|\.)havhome\.com$/i.test(location.hostname))c+='; Domain=.havhome.com';if(location.protocol==='https:')c+='; Secure';document.cookie=c}
function saveChoice(v){try{localStorage.setItem('havhome-consent',v)}catch(e){}writeCookie('havhome_consent',v,15552000)}
var choice=readCookie('havhome_consent');if(choice!=='granted'&&choice!=='denied'){try{choice=localStorage.getItem('havhome-consent')}catch(e){choice=null}}
if(choice==='granted'||choice==='denied'){saveChoice(choice);bar.hidden=true;return}
var seen=readCookie('havhome_consent_seen');if(!seen){try{seen=sessionStorage.getItem('havhome-consent-seen')}catch(e){}}
if(seen){bar.hidden=true;return}
writeCookie('havhome_consent_seen','1',0);try{sessionStorage.setItem('havhome-consent-seen','1')}catch(e){}
bar.hidden=false;
function set(v){saveChoice(v);bar.hidden=true;if(window.gtag){gtag('consent','update',{analytics_storage:v==='granted'?'granted':'denied'});if(v==='granted')gtag('event','page_view',{page_path:location.pathname,page_title:document.title});}}
var y=document.getElementById('consentYes'),n=document.getElementById('consentNo');if(y)y.onclick=function(){set('granted')};if(n)n.onclick=function(){set('denied')};})();
if(HAVHOME_DATA_READY){initHavhomeData();renderAll();updateSavedUI();route(location.pathname);}
else{var sc0=document.getElementById("savedCount");if(sc0)sc0.textContent=Object.keys(saved).filter(function(k){return saved[k]}).length;}
