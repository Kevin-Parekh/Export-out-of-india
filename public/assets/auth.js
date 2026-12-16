(function(){
  var d=document;
  function api(path,opts){
    opts=opts||{};opts.credentials='same-origin';
    if(opts.body&&typeof opts.body!=='string'){opts.body=JSON.stringify(opts.body);opts.headers={'Content-Type':'application/json'};opts.method=opts.method||'POST';}
    return fetch(path,opts).then(function(r){return r.json().catch(function(){return {};}).then(function(j){j._status=r.status;return j;});});
  }
  window.eoiApi=api;
  function show(el,msg,ok){if(!el)return;el.hidden=false;el.className='msg '+(ok?'ok':'err');el.textContent=msg;}
  function next(){var m=/[?&]next=([^&]+)/.exec(location.search);var n=m?decodeURIComponent(m[1]):'account.html';return /^[a-z0-9\-]+\.html$/i.test(n)?n:'account.html';}
  function money(n){return '₹'+Number(n).toLocaleString('en-IN');}
  function esc(s){var t=d.createElement('div');t.textContent=s==null?'':String(s);return t.innerHTML;}
  function date(ts){return new Date(ts*1000).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});}

  // ---- sign in / sign up page ----
  var tabs=d.querySelectorAll('.tabs button');
  if(tabs.length){
    var login=d.getElementById('loginForm'),signup=d.getElementById('signupForm');
    function tab(which){
      tabs.forEach(function(t){t.setAttribute('aria-selected',String(t.dataset.tab===which));});
      login.hidden=which!=='login';signup.hidden=which!=='signup';if(forgot)forgot.hidden=true;if(reset)reset.hidden=true;
    }
    var forgot=d.getElementById('forgotForm'),reset=d.getElementById('resetForm'),tabbar=d.querySelector('.tabs');
    function only(f){[login,signup,forgot,reset].forEach(function(x){x.hidden=x!==f;});tabbar.hidden=(f===forgot||f===reset);}
    tabs.forEach(function(t){t.addEventListener('click',function(){tab(t.dataset.tab);});});
    var tk=/#reset=([A-Za-z0-9_\-]+)/.exec(location.hash);
    if(tk){only(reset);}else if(location.hash==='#forgot'){only(forgot);}else{tab(location.hash==='#create'?'signup':'login');}
    d.getElementById('forgotLink').addEventListener('click',function(e){e.preventDefault();only(forgot);});
    d.getElementById('backLogin').addEventListener('click',function(e){e.preventDefault();tab('login');tabbar.hidden=false;});
    forgot.addEventListener('submit',function(e){
      e.preventDefault();var m=d.getElementById('forgotMsg');m.hidden=true;var b=forgot.querySelector('button[type=submit]');b.disabled=true;
      api('/api/forgot',{body:{email:forgot.email.value,website:forgot.website.value}}).then(function(r){
        b.disabled=false;
        if(r.ok){show(m,'If this email has an account, our team has been notified and will send you a one time reset link.',true);}else{show(m,r.error||'Could not send the request.');}
      }).catch(function(){b.disabled=false;show(m,'Network error. Please try again.');});
    });
    reset.addEventListener('submit',function(e){
      e.preventDefault();var m=d.getElementById('resetMsg');m.hidden=true;
      if(reset.password.value!==reset.password2.value){show(m,'Passwords do not match.');return;}
      var b=reset.querySelector('button[type=submit]');b.disabled=true;
      api('/api/reset',{body:{token:tk?tk[1]:'',password:reset.password.value}}).then(function(r){
        b.disabled=false;
        if(r.ok){history.replaceState(null,'',location.pathname);reset.reset();tab('login');tabbar.hidden=false;var lm=d.getElementById('loginMsg');show(lm,'Password updated. Please sign in.',true);}else{show(m,r.error||'Could not reset the password.');}
      }).catch(function(){b.disabled=false;show(m,'Network error. Please try again.');});
    });
    login.addEventListener('submit',function(e){
      e.preventDefault();var m=d.getElementById('loginMsg');m.hidden=true;
      var b=login.querySelector('button[type=submit]');b.disabled=true;
      api('/api/login',{body:{email:login.email.value,password:login.password.value}}).then(function(r){
        b.disabled=false;
        if(r.ok){location.href=next();}else{show(m,r.error||'Could not sign in. Please try again.');}
      }).catch(function(){b.disabled=false;show(m,'Network error. Please try again.');});
    });
    signup.addEventListener('submit',function(e){
      e.preventDefault();var m=d.getElementById('signupMsg');m.hidden=true;
      var f=signup;
      if(f.password.value!==f.password2.value){show(m,'Passwords do not match.');return;}
      var b=f.querySelector('button[type=submit]');b.disabled=true;
      api('/api/signup',{body:{name:f.name.value,email:f.email.value,phone:f.phone.value,company:f.company.value,segment:f.segment.value,password:f.password.value,website:f.website.value}}).then(function(r){
        b.disabled=false;
        if(r.ok){location.href=next();}else{show(m,r.error||'Could not create the account. Please try again.');}
      }).catch(function(){b.disabled=false;show(m,'Network error. Please try again.');});
    });
  }

  // ---- account page ----
  var acct=d.getElementById('account');
  if(acct){
    api('/api/me',{method:'GET'}).then(function(me){
      if(me._status===401){location.href='signin.html?next=account.html';return;}
      d.getElementById('hello').textContent='Welcome, '+me.user.name.split(' ')[0];
      d.getElementById('who').textContent=me.user.email+(me.user.company?' · '+me.user.company:'');
      if(me.user.is_admin){var a=d.getElementById('adminLink');if(a)a.hidden=false;}
      renderRequests(me.requests);
      api('/api/plans',{method:'GET'}).then(function(p){renderPlans(p.plans||[],me.requests);});
    });
    d.getElementById('signout').addEventListener('click',function(){api('/api/logout',{method:'POST',body:{}}).then(function(){location.href='index.html';});});
  }
  function renderRequests(reqs){
    var box=d.getElementById('requests');
    if(!reqs.length){box.innerHTML='<p style="color:var(--muted)">No requests yet. Choose a plan above to get started.</p>';return;}
    box.innerHTML='<div class="table-wrap"><table><thead><tr><th>Plan</th><th>Requested</th><th>Status</th></tr></thead><tbody>'+reqs.map(function(r){return '<tr><td><strong>'+esc(r.plan_name)+'</strong></td><td>'+date(r.created_at)+'</td><td><span class="statusb '+esc(r.status)+'">'+esc(r.status)+'</span></td></tr>';}).join('')+'</tbody></table></div>';
  }
  function renderPlans(plans,reqs){
    var box=d.getElementById('planList');
    box.innerHTML=plans.map(function(p,i){
      var open=reqs.some(function(r){return r.plan_id===p.id&&['requested','contacted','active'].indexOf(r.status)>-1;});
      return '<div class="plan'+(i===1?' feat':'')+'"><h3>'+esc(p.name)+'</h3><p class="sub">'+esc(p.tagline)+'</p><div class="price">'+money(p.price_inr)+'<small>'+esc(p.price_note)+'</small></div><ul class="ticks" style="margin-top:1.2rem">'+p.features.map(function(f){return '<li>'+esc(f)+'</li>';}).join('')+'</ul>'+(p.fine_print?'<p class="fine">'+esc(p.fine_print)+'</p>':'')+'<button class="btn '+(i===1?'btn-primary':'btn-dark')+'" data-plan="'+esc(p.id)+'"'+(open?' disabled':'')+'>'+(open?'Request received':'Choose this plan')+'</button></div>';
    }).join('');
    box.querySelectorAll('button[data-plan]').forEach(function(b){b.addEventListener('click',function(){
      var m=d.getElementById('planMsg');m.hidden=true;b.disabled=true;
      api('/api/request',{body:{plan_id:b.dataset.plan,note:d.getElementById('planNote').value}}).then(function(r){
        if(r.ok){show(m,'Request received. We will contact you to confirm the next steps and share payment details.',true);
          api('/api/me',{method:'GET'}).then(function(me){renderRequests(me.requests);b.textContent='Request received';});}
        else{b.disabled=false;show(m,r.error||'Could not submit the request.');}
      });
    });});
  }

  // ---- admin page ----
  var adm=d.getElementById('admin');
  if(adm){
    api('/api/admin/overview',{method:'GET'}).then(function(o){
      if(o._status===401){location.href='signin.html?next=admin.html';return;}
      if(o._status===403){adm.innerHTML='<p class="msg err">Not authorised.</p>';return;}
      d.getElementById('counts').textContent=o.counts.users+' users, '+o.counts.requests+' plan requests, '+o.counts.enquiries+' enquiries';
      var st=['requested','contacted','active','closed','declined'];
      d.getElementById('reqRows').innerHTML=o.requests.map(function(r){
        return '<tr><td>'+date(r.created_at)+'</td><td><strong>'+esc(r.name)+'</strong><br><small>'+esc(r.email)+(r.phone?' · '+esc(r.phone):'')+'</small></td><td>'+esc(r.company||'')+'<br><small>'+esc(r.segment||'')+'</small></td><td>'+esc(r.plan_name)+(r.note?'<br><small>'+esc(r.note)+'</small>':'')+'</td><td><select data-id="'+r.id+'">'+st.map(function(s){return '<option'+(s===r.status?' selected':'')+'>'+s+'</option>';}).join('')+'</select></td></tr>';
      }).join('')||'<tr><td colspan="5">None yet.</td></tr>';
      adm.querySelectorAll('select[data-id]').forEach(function(s){s.addEventListener('change',function(){api('/api/admin/status',{body:{id:Number(s.dataset.id),status:s.value}});});});
      d.getElementById('rstRows').innerHTML=(o.resets||[]).map(function(r){
        return '<tr><td>'+date(r.created_at)+'</td><td><strong>'+esc(r.name)+'</strong><br><small>'+esc(r.email)+'</small></td><td><div class="revealbox"><button class="btn btn-dark" data-rid="'+r.id+'">Create link</button><input readonly hidden aria-label="Reset link"></div></td></tr>';
      }).join('')||'<tr><td colspan="3">None.</td></tr>';
      adm.querySelectorAll('button[data-rid]').forEach(function(b){b.addEventListener('click',function(){
        api('/api/admin/reset',{body:{id:Number(b.dataset.rid)}}).then(function(r){var i=b.parentNode.querySelector('input');if(r.ok){i.hidden=false;i.value=r.link;i.select();b.textContent='Link valid 60 min';}else{i.hidden=false;i.value=r.error||'Failed';}});
      });});
      d.getElementById('enqRows').innerHTML=o.enquiries.map(function(e){
        return '<tr><td>'+date(e.created_at)+'</td><td><strong>'+esc(e.name)+'</strong><br><small>'+esc(e.email)+(e.phone?' · '+esc(e.phone):'')+'</small></td><td>'+esc(e.company||'')+'<br><small>'+esc(e.product||'')+'</small></td><td><small>'+esc(e.markets||'')+' · '+esc(e.stage||'')+'</small><br>'+esc(e.message||'')+'</td></tr>';
      }).join('')||'<tr><td colspan="4">None yet.</td></tr>';
    });
  }

  // ---- contact form: store in D1, fall back to email draft ----
  var f=d.getElementById('enquiry');
  if(f){
    var EMAIL='hello@exportoutofindia.com';
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var g=function(n){var x=f.elements[n];return x?x.value.trim():'';};
      var mk=[].slice.call(f.querySelectorAll('input[name=market]:checked')).map(function(x){return x.value;}).join(', ');
      var payload={name:g('name'),company:g('company'),email:g('email'),phone:g('phone'),product:g('product'),markets:mk,stage:g('stage'),message:g('message'),website:g('website')};
      var m=d.getElementById('sent');m.hidden=true;
      api('/api/enquiry',{body:payload}).then(function(r){
        if(r.ok){f.reset();show(m,'Thank you. We have your enquiry and will reply by email.',true);}
        else if(r._status===429||r._status===400){show(m,r.error||'Please check your details.');}
        else{throw new Error('x');}
      }).catch(function(){
        var body='Name: '+payload.name+'\nCompany: '+payload.company+'\nEmail: '+payload.email+'\nPhone: '+payload.phone+'\nProduct: '+payload.product+'\nMarkets: '+mk+'\nStage: '+payload.stage+'\n\n'+payload.message;
        location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Export advisory enquiry: '+(payload.company||payload.name))+'&body='+encodeURIComponent(body);
        show(m,'Our form is unavailable, so your email app should open with the details. If it does not, write to '+EMAIL+'.');
      });
    });
  }
})();
