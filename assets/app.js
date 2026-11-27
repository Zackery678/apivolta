
(function(){
  var toggle=document.querySelector('.nav-toggle');
  var nav=document.getElementById('main-nav');
  if(toggle&&nav){toggle.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',open?'true':'false');
  });}
  document.querySelectorAll('[data-copy]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var target=document.getElementById(btn.getAttribute('data-copy'));
      if(!target){return;}
      var text=target.innerText;
      var done=function(){btn.textContent='Copied';setTimeout(function(){btn.textContent='Copy';},1600);};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){});}
      else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();
        try{document.execCommand('copy');done();}catch(e){}document.body.removeChild(ta);}
    });
  });
  var table=document.getElementById('model-table');
  if(table){
    var rows=[].slice.call(table.querySelectorAll('tbody tr'));
    var search=document.getElementById('model-search');
    var vendor=document.getElementById('vendor-filter');
    var cap=document.getElementById('cap-filter');
    var count=document.getElementById('model-count');
    function title(s){return s.split(' ').map(function(w){return w.charAt(0).toUpperCase()+w.slice(1);}).join(' ');}
    function fill(sel,attr,split){
      var seen={};
      rows.forEach(function(r){
        var v=r.getAttribute('data-'+attr)||'';
        (split?v.split('|'):[v]).forEach(function(x){if(x){seen[x]=true;}});
      });
      Object.keys(seen).sort().forEach(function(v){
        var o=document.createElement('option');o.value=v;var labels={'deepseek':'DeepSeek','minimax':'MiniMax','moonshot ai':'Moonshot AI','zhipu ai':'Zhipu AI','alibaba qwen':'Alibaba Qwen','tencent hunyuan':'Tencent Hunyuan'};o.textContent=labels[v]||title(v);sel.appendChild(o);
      });
    }
    fill(vendor,'vendor',false);fill(cap,'caps',true);
    var empty=document.createElement('tr');
    empty.innerHTML='<td colspan="6" class="muted small">No models match these filters.</td>';
    empty.hidden=true;table.tBodies[0].appendChild(empty);
    function apply(){
      var q=(search.value||'').trim().toLowerCase(),v=vendor.value,c=cap.value,n=0;
      rows.forEach(function(r){
        var ok=(!q||r.textContent.toLowerCase().indexOf(q)>-1)&&(!v||r.getAttribute('data-vendor')===v)&&(!c||(r.getAttribute('data-caps')||'').split('|').indexOf(c)>-1);
        r.hidden=!ok;if(ok){n++;}
      });
      empty.hidden=n>0;
      if(count){count.textContent=n+(n===1?' model':' models');}
    }
    [search,vendor,cap].forEach(function(el){if(el){el.addEventListener('input',apply);el.addEventListener('change',apply);}});
    apply();
  }
  var year=document.getElementById('year');if(year){year.textContent=new Date().getFullYear();}
})();
