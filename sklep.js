(function(){
 var PR={creme:{n:'Alchemy Crème',c:399,p:'50 ml',i:'img/creme-480.webp',u:'alchemy-creme.html'},serum:{n:'Alchemy Sérum',c:349,p:'30 ml',i:'img/serum-480.webp',u:'alchemy-serum.html'},elixir:{n:'Alchemy Élixir',c:299,p:'30 ml',i:'img/elixir-480.webp',u:'alchemy-elixir.html'},rytual:{n:'Cały rytuał Alchemy',c:890,p:'Crème 50 ml, Sérum 30 ml, Élixir 30 ml (15% mniej niż osobno)',i:'img/zestaw-480.webp',u:'rytual.html'}};
 var K={};
 function wczytaj(){try{K=JSON.parse(localStorage.getItem('cv_kosz')||'{}')||{}}catch(e){K={}}}
 function zapisz(){try{localStorage.setItem('cv_kosz',JSON.stringify(K))}catch(e){}licznik()}
 function licznik(){var n=0;for(var k in K)n+=K[k];var e=document.getElementById('ile');if(e)e.textContent=n}
 function zl(x){return x.toLocaleString('pl-PL')+' zł'}
 wczytaj();licznik();

 // menu
 var b=document.getElementById('hamb'),m=document.getElementById('menu');
 if(b){b.addEventListener('click',function(){var o=document.body.classList.toggle('otwarte');b.setAttribute('aria-expanded',o);b.textContent=o?'Zamknij':'Menu'})}

 // ilosc na karcie produktu
 var il=document.getElementById('ilosc'),q=1;
 document.querySelectorAll('.ilosc button').forEach(function(x){x.addEventListener('click',function(){q=Math.max(1,Math.min(9,q+(x.classList.contains('plus')?1:-1)));il.textContent=q})});

 // dodawanie
 document.querySelectorAll('.dodaj').forEach(function(x){x.addEventListener('click',function(){
  var p=x.dataset.p;
  K[p]=(K[p]||0)+(x.dataset.zil?q:1);
  zapisz();var t=x.innerHTML;x.textContent='Dodano do koszyka';setTimeout(function(){x.innerHTML=t},1500);
 })});

 // koszyk
 var ko=document.getElementById('koszyk');
 function rysuj(){
  if(!ko)return;var w='',s=0,n=0;
  for(var k in K){if(!PR[k]||!K[k])continue;var p=PR[k];s+=p.c*K[k];n+=K[k];
   w+='<tr><td style="width:88px"><img src="'+p.i+'" width="72" height="72" alt=""></td><td><a href="'+p.u+'"><b>'+p.n+'</b></a><br><small>'+p.p+'</small></td><td><div class="ilosc" style="display:inline-flex"><button type="button" data-k="'+k+'" data-d="-1" aria-label="Mniej">−</button><span>'+K[k]+'</span><button type="button" data-k="'+k+'" data-d="1" aria-label="Więcej">+</button></div></td><td style="text-align:right;white-space:nowrap"><b>'+zl(p.c*K[k])+'</b></td></tr>'}
  if(!n){ko.innerHTML='<p class="pusty">Koszyk jest pusty. <a href="sklep.html">Przejdź do sklepu</a></p>';return}
  ko.innerHTML='<table class="kosz-tab">'+w+'</table><div class="kosz-sum"><div><span>Produkty</span><span>'+zl(s)+'</span></div><div><span>Dostawa InPost</span><span>0 zł</span></div><div><span>Próbki</span><span>gratis</span></div><div class="raz"><span>Razem</span><span>'+zl(s)+'</span></div><button class="btn btn-zakup" type="button" style="width:100%;margin-top:14px" id="dalej">Przejdź do zamówienia</button><p class="uwaga" id="dalejInfo">Kod rabatowy wpiszesz w kolejnym kroku. Płatność BLIK lub kartą przez Przelewy24.</p></div>';
  ko.querySelectorAll('.ilosc button').forEach(function(x){x.addEventListener('click',function(){var k=x.dataset.k;K[k]=Math.max(0,(K[k]||0)+(+x.dataset.d));if(!K[k])delete K[k];zapisz();rysuj()})});
  document.getElementById('dalej').addEventListener('click',function(){document.getElementById('dalejInfo').textContent='W wersji roboczej zamówienie nie jest składane. Kroki zamówienia (InPost, Przelewy24) podłączymy w sklepie.'});
 }
 rysuj();

 // opinie: filtr
 document.querySelectorAll('.filtry button').forEach(function(x){x.addEventListener('click',function(){
  document.querySelectorAll('.filtry button').forEach(function(y){y.classList.toggle('akt',y===x)});
  document.querySelectorAll('#opWszystkie .opinia').forEach(function(o){o.style.display=(!x.dataset.f||o.dataset.p===x.dataset.f)?'':'none'});
 })});

 // formularz kontaktowy (podglad)
 var f=document.getElementById('formK');
 if(f)f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('formInfo').textContent='W wersji roboczej formularz nie wysyła wiadomości. W sklepie trafi na cudovero@cudovero.com.'});

 // przewijane listy
 document.querySelectorAll('.kropki').forEach(function(k){var l=document.getElementById(k.dataset.lista);if(!l)return;var d=k.querySelectorAll('i');
  l.addEventListener('scroll',function(){var c=l.children,best=0,bd=1e9;for(var i=0;i<c.length;i++){var dd=Math.abs(c[i].getBoundingClientRect().left-l.getBoundingClientRect().left);if(dd<bd){bd=dd;best=i}}d.forEach(function(x,i){x.classList.toggle('akt',i===best)})},{passive:true});
  var down=false,sx=0,sl=0;l.addEventListener('mousedown',function(e){down=true;sx=e.pageX;sl=l.scrollLeft;l.style.scrollSnapType='none'});
  window.addEventListener('mouseup',function(){if(down){down=false;l.style.scrollSnapType=''}});l.addEventListener('mousemove',function(e){if(down){e.preventDefault();l.scrollLeft=sl-(e.pageX-sx)}});
 });
})();
