/* Acabamento: velocidade, acessibilidade, resumo PDF e Modo apresentação */
(function(){
'use strict';
function isEN(){return (document.documentElement.lang||'').toLowerCase().indexOf('en')===0;}
/* Velocidade + textos alternativos */
document.querySelectorAll('img').forEach(function(img,i){
 if(i>0&&!img.hasAttribute('loading'))img.loading='lazy';
 if(!img.hasAttribute('decoding'))img.decoding='async';
 if(!img.hasAttribute('alt'))img.alt=img.getAttribute('title')||img.getAttribute('aria-label')||'';
});
document.querySelectorAll('iframe').forEach(function(f){if(!f.hasAttribute('loading'))f.loading='lazy';if(!f.hasAttribute('title'))f.title=isEN()?'Embedded content':'Conteudo incorporado';});
/* Botoes discretos fora do menu: no rodape/contato, senao fim do main */
var tools=document.createElement('div');tools.className='er-tools';tools.setAttribute('aria-label',isEN()?'Portfolio tools':'Ferramentas do portfolio');
var pdf=document.createElement('a');pdf.id='er-pdf';
var presBtn=document.createElement('button');presBtn.type='button';presBtn.id='er-pres-btn';
tools.appendChild(pdf);tools.appendChild(presBtn);
var host=document.querySelector('footer')||document.querySelector('#contato')||document.querySelector('main')||document.body;
host.appendChild(tools);
function labels(){
 var en=isEN();
 pdf.href=en?'resumo-en.html':'resumo.html';
 pdf.textContent=en?'One-page summary (PDF)':'Resumo em PDF (1 página)';
 pdf.setAttribute('aria-label',en?'Open one-page portfolio summary to download as PDF':'Abrir resumo do portfolio de uma pagina para baixar em PDF');
 presBtn.textContent=en?'Presentation mode':'Modo apresentação';
}
labels();
new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
/* Modo apresentação: um case por vez, tela cheia, setas/teclas */
var overlay=null,slides=[],idx=0,lastFocus=null;
function cleanText(el,sel,max){var out=[];el.querySelectorAll(sel).forEach(function(n){var t=(n.textContent||'').trim().replace(/\s+/g,' ');if(t&&out.indexOf(t)<0&&out.length<max&&!/sintetic|demonstrativ|inventad|synthetic|R\$|%/.test(t))out.push(t);});return out;}
function buildSlides(){
 var en=isEN();slides=[];
 slides.push({kicker:en?'Portfolio':'Portfolio',title:'Eric Rocha',lines:[en?'Data and BI Analyst - Power BI and HTML BI':'Analista de Dados e BI - Power BI e BI em HTML',en?'Cases, method and contact, one at a time. Use the arrow keys.':'Cases, metodo e contato, um por vez. Use as setas do teclado.']});
 document.querySelectorAll('#projetos article.case, #projetos article, #cases article').forEach(function(c){
  var h=c.querySelector('h3,h2');if(!h)return;
  var lines=cleanText(c,'p,li',5);
  slides.push({kicker:en?'Case':'Case',title:h.textContent.trim(),lines:lines});
 });
 var metodo=document.querySelector('#metodo');
 if(metodo){var mh=metodo.querySelector('h2,h3');slides.push({kicker:en?'Method':'Metodo',title:mh?mh.textContent.trim():(en?'Method':'Metodo'),lines:cleanText(metodo,'p,li',5)});}
 slides.push({kicker:en?'Contact':'Contato',title:en?'Thank you':'Obrigado',lines:['ericvrocha.github.io/portfolio','github.com/ericvrocha','linkedin.com/in/oericrocha']});
}
function render(){
 var en=isEN(),s=slides[idx];if(!s)return;
 overlay.querySelector('.er-count').textContent=(idx+1)+' / '+slides.length;
 overlay.querySelector('.er-kicker').textContent=s.kicker;
 overlay.querySelector('.er-title').textContent=s.title;
 var box=overlay.querySelector('.er-lines');box.innerHTML='';
 s.lines.forEach(function(t){var p=document.createElement('p');p.textContent=t;box.appendChild(p);});
 overlay.querySelector('.er-prev').disabled=idx===0;
 overlay.querySelector('.er-next').disabled=idx===slides.length-1;
 overlay.querySelector('.er-prev').textContent=en?'Previous':'Anterior';
 overlay.querySelector('.er-next').textContent=en?'Next':'Próximo';
 overlay.querySelector('.er-close').textContent=en?'Close (Esc)':'Fechar (Esc)';
 overlay.querySelector('.er-hint').textContent=en?'Arrow keys, Space, Page Up/Down, Home/End':'Setas, Espaço, Page Up/Down, Home/End';
}
function go(n){idx=Math.max(0,Math.min(slides.length-1,n));render();}
function closePres(){
 if(!overlay)return;overlay.classList.remove('open');overlay.hidden=true;
 if(document.fullscreenElement)document.exitFullscreen().catch(function(){});
 document.removeEventListener('keydown',onKey,true);
 if(lastFocus)lastFocus.focus();
}
function onKey(e){
 if(!overlay||overlay.hidden)return;
 var k=e.key;
 if(k==='Escape'){e.preventDefault();closePres();}
 else if(k==='ArrowRight'||k==='ArrowDown'||k==='PageDown'||k===' '){e.preventDefault();go(idx+1);}
 else if(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(idx-1);}
 else if(k==='Home'){e.preventDefault();go(0);}
 else if(k==='End'){e.preventDefault();go(slides.length-1);}
}
function openPres(){
 buildSlides();idx=0;lastFocus=document.activeElement;
 if(!overlay){
  overlay=document.createElement('div');overlay.className='er-pres';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',isEN()?'Presentation mode':'Modo apresentação');
  overlay.innerHTML='<div class="er-pres-bar"><strong>Eric Rocha</strong><span class="er-count" aria-live="polite"></span><button type="button" class="er-close"></button></div><div class="er-slide" aria-live="polite"><p class="er-kicker"></p><h2 class="er-title" tabindex="-1"></h2><div class="er-lines"></div></div><div class="er-pres-nav"><button type="button" class="er-prev"></button><span class="er-hint"></span><button type="button" class="er-next"></button></div>';
  document.body.appendChild(overlay);
  overlay.querySelector('.er-close').addEventListener('click',closePres);
  overlay.querySelector('.er-prev').addEventListener('click',function(){go(idx-1);});
  overlay.querySelector('.er-next').addEventListener('click',function(){go(idx+1);});
 }
 overlay.hidden=false;overlay.classList.add('open');render();
 document.addEventListener('keydown',onKey,true);
 if(overlay.requestFullscreen)overlay.requestFullscreen().catch(function(){});
 overlay.querySelector('.er-title').focus();
}
presBtn.addEventListener('click',openPres);
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&overlay&&!overlay.hidden){/* mantem overlay visivel; Esc fecha */}});
})();
