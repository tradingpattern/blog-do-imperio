(function(){
  var input=document.getElementById('busca-input');
  if(!input)return;
  var cards=Array.prototype.slice.call(document.querySelectorAll('[data-busca]'));
  var vazio=document.getElementById('busca-vazio');
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  function filtrar(){
    var q=norm(input.value.trim());var visiveis=0;
    cards.forEach(function(c){
      var ok=!q||norm(c.getAttribute('data-busca')).indexOf(q)>-1;
      c.style.display=ok?'':'none';if(ok)visiveis++;
    });
    if(vazio)vazio.style.display=visiveis?'none':'block';
  }
  input.addEventListener('input',filtrar);
  var form=document.getElementById('busca-form');
  if(form)form.addEventListener('submit',function(e){e.preventDefault();filtrar();});
})();
