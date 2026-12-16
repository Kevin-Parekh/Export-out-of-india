(function(){
  var d=document;
  // signed-in hint (real auth is the HttpOnly cookie; this only switches nav links)
  if(/(?:^|; )eoi_in=1/.test(d.cookie)){d.body.classList.add('in');}
  // mobile nav
  var b=d.querySelector('.burger'),m=d.querySelector('.menu');
  if(b&&m){b.addEventListener('click',function(){var o=m.hasAttribute('data-open');o?m.removeAttribute('data-open'):m.setAttribute('data-open','');b.setAttribute('aria-expanded',String(!o));});}
  var y=d.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
  // reveal
  var rv=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1});
    rv.forEach(function(el){io.observe(el);});
  }else{rv.forEach(function(el){el.classList.add('in');});}

  // TOC highlight
  var toc=d.querySelectorAll('.toc a');
  if(toc.length&&'IntersectionObserver' in window){
    var map={};toc.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){toc.forEach(function(a){a.classList.remove('on');});var a=map[e.target.id];if(a)a.classList.add('on');}});},{rootMargin:'-20% 0px -70% 0px'});
    Object.keys(map).forEach(function(id){var s=d.getElementById(id);if(s)so.observe(s);});
  }

  // FTA filter
  var chips=d.querySelectorAll('.chip[data-filter]');
  if(chips.length){
    chips.forEach(function(c){c.addEventListener('click',function(){
      chips.forEach(function(x){x.setAttribute('aria-pressed','false');});
      c.setAttribute('aria-pressed','true');
      var f=c.getAttribute('data-filter');
      d.querySelectorAll('.fta[data-status]').forEach(function(a){a.hidden=!(f==='all'||a.getAttribute('data-status')===f);});
    });});
  }

  // FTA finder
  var sel=d.getElementById('finder'),out=d.getElementById('finder-out');
  if(sel&&out){
    var D={
      uk:{t:'United Kingdom',s:'In force since 15 July 2026 (CETA)',a:'Ask your buyer or importer which UK duty line applies to your HS code. Keep origin evidence ready so the preferential rate can be claimed. Check UK product conformity rules, which still apply regardless of tariff.'},
      eu:{t:'European Union',s:'Concluded 27 January 2026. Signing scheduled 16 December 2026. Not yet in force.',a:'Do not price on the assumption of zero duty yet. Plan now: classify your product, map origin, and build EU conformity and importer arrangements so you are ready when it enters into force. Check whether your goods fall under EU CBAM.'},
      efta:{t:'Switzerland, Norway, Iceland, Liechtenstein',s:'India-EFTA TEPA in force since 1 October 2025',a:'Preferential duty is available subject to rules of origin. Confirm the tariff line and origin proof with your buyer before quoting.'},
      oman:{t:'Oman',s:'India-Oman CEPA in force since 1 June 2026',a:'Review the CEPA tariff schedule for your HS code and prepare a certificate of origin. Gulf conformity and labelling rules still apply.'},
      uae:{t:'United Arab Emirates',s:'India-UAE CEPA in force (since 2022)',a:'Check the CEPA schedule for your product, apply for a certificate of origin and confirm UAE labelling, halal or conformity needs for your category.'},
      nz:{t:'New Zealand',s:'India-NZ FTA in force since 20 October 2026',a:'India gets duty free access to 100 percent of New Zealand tariff lines under the pact. Biosecurity and product standards still apply, especially for food, wood and plant products.'},
      au:{t:'Australia',s:'India-Australia ECTA in force',a:'Check the ECTA schedule for your HS code, obtain a certificate of origin, and confirm TGA, biosecurity or chemical rules for your category.'},
      us:{t:'United States',s:'Interim framework of 6 February 2026. Interim agreement reported substantially concluded 15 December 2026. This is not a free trade agreement.',a:'Most Indian goods face an 18 percent US tariff under the framework, and the legal and tariff position has been moving. Quote with a tariff clause, confirm the current rate with your US importer of record, and keep FDA or other agency requirements separate from tariff planning.'},
      ca:{t:'Canada',s:'CEPA talks reported in final stages (November 2026). No agreement in force.',a:'Treat Canada as standard MFN duty for now. Prepare Health Canada, labelling and bilingual requirements, which matter more than duty for most small exporters.'},
      other:{t:'Other destination',s:'Depends on the country',a:'Tell us the destination and HS code. Earlier agreements cover markets such as ASEAN, Japan, South Korea and Mauritius. We will check the schedule and origin rules for you.'}
    };
    sel.addEventListener('change',function(){
      var r=D[sel.value];
      if(!r){out.innerHTML='<p>Select a destination to see agreement status and what to do next.</p>';return;}
      out.innerHTML='<h4></h4><p><strong>Status:</strong> <span class="s"></span></p><p class="a"></p><p><a href="contact.html" style="color:#E2BE7A">Ask us to check your HS code</a></p>';
      out.querySelector('h4').textContent=r.t;
      out.querySelector('.s').textContent=r.s;
      out.querySelector('.a').textContent=r.a;
    });
  }

  // checklist
  var list=d.getElementById('checklist');
  if(list){
    var key='eoi-checklist',saved={};
    try{saved=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){}
    var boxes=list.querySelectorAll('input[type=checkbox]'),fill=d.getElementById('bar'),txt=d.getElementById('barTxt');
    function upd(){
      var n=0;boxes.forEach(function(x){if(x.checked)n++;});
      var p=Math.round(n/boxes.length*100);
      if(fill)fill.style.width=p+'%';
      if(txt)txt.textContent=n+' of '+boxes.length+' complete ('+p+'%)';
      var s={};boxes.forEach(function(x){s[x.id]=x.checked;});
      try{localStorage.setItem(key,JSON.stringify(s));}catch(e){}
    }
    boxes.forEach(function(x){if(saved[x.id])x.checked=true;x.addEventListener('change',upd);});
    upd();
  }

  // landed cost calculator (illustrative)
  var calc=d.getElementById('calc');
  if(calc){
    var ids=['price','cogs','ship','duty','fee','fx','ret','ads'];
    var el={};ids.forEach(function(i){el[i]=d.getElementById('c_'+i);});
    var inr=function(n){return (n<0?'-':'')+'₹'+Math.abs(Math.round(n)).toLocaleString('en-IN');};
    function run(){
      var v={};ids.forEach(function(i){v[i]=parseFloat(el[i].value)||0;});
      var duty=v.price*v.duty/100,fee=v.price*v.fee/100,fx=v.price*v.fx/100;
      var retLoss=(v.ret/100)*(v.ship*2+v.cogs*0.15);
      var cost=v.cogs+v.ship+duty+fee+fx+retLoss+v.ads;
      var profit=v.price-cost,pct=v.price?profit/v.price*100:0;
      d.getElementById('r_profit').textContent=inr(profit);
      d.getElementById('r_profit').className='big'+(profit<0?' neg':'');
      d.getElementById('r_pct').textContent=pct.toFixed(1)+'% of selling price';
      var rows={r_cogs:v.cogs,r_ship:v.ship,r_duty:duty,r_fee:fee,r_fx:fx,r_ret:retLoss,r_ads:v.ads};
      Object.keys(rows).forEach(function(k){d.getElementById(k).textContent=inr(rows[k]);});
    }
    ids.forEach(function(i){el[i].addEventListener('input',run);});run();
  }
})();
