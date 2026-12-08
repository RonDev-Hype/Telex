const R=new Date('2026-12-15T00:00:00'),cd=document.getElementById('cd'),dl=document.getElementById('dl');
function t(){const d=R-Date.now();if(d<=0){cd.innerHTML='';return}
 dl.classList.add('off');dl.removeAttribute('href');document.getElementById('dlt').textContent='Releases December 15, 2026';
 const v=[['Days',d/864e5],['Hours',d/36e5%24],['Min',d/6e4%60],['Sec',d/1e3%60]];
 cd.innerHTML=v.map(x=>`<div class="g"><b>${Math.floor(x[1])}</b><span>${x[0]}</span></div>`).join('');setTimeout(t,1000)}t();

(function(){var a=document.getElementById('dl'),h=location.hostname,r=location.pathname.split('/')[1];
 if(h.endsWith('.github.io')&&r)a.href='https://github.com/'+h.split('.')[0]+'/'+r+'/releases/download/beta/telex.apk';
 var s=document.querySelector('.sup a');
 if(h.endsWith('.github.io')&&r)s.href='https://github.com/'+h.split('.')[0]+'/'+r+'/issues',s.textContent='Open a support issue';})();
