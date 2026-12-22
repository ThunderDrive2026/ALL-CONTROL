const $=id=>document.getElementById(id);
let driving=false;
function setMode(){driving=!driving;document.body.classList.toggle('driving',driving);$('modeBtn').textContent=driving?'PHONE':'CAR';$('modeLabel').textContent=driving?'• CAR MODE':'• IPHONE MODE';$('greeting').textContent=driving?'Car Mode aktif.':'Selamat datang.';$('subheading').textContent=driving?'Paparan ringkas dengan kawalan lebih besar.':'Semua akses penting, dalam satu tempat.';$('driveToggle').textContent=driving?'ON':'OFF';$('driveToggle').classList.toggle('on',driving)}
$('modeBtn').addEventListener('click',setMode);$('driveToggle').addEventListener('click',setMode);
function openModal(title,txt,body=''){$('modalTitle').textContent=title;$('modalText').textContent=txt;$('modalBody').innerHTML=body;$('modal').hidden=false}
$('closeModal').addEventListener('click',()=>$('modal').hidden=true);
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))$('modal').hidden=true});
$('browserBtn').addEventListener('click',()=>openModal('Browser','Masukkan alamat laman web untuk dibuka.','<input id="webAddress" placeholder="https://example.com" inputmode="url"><button class="toggle" id="goWeb">OPEN WEBSITE</button>'));
$('modalBody').addEventListener('click',e=>{if(e.target.id==='goWeb'){let v=document.getElementById('webAddress').value.trim();if(v){if(!/^https?:\\/\\//i.test(v))v='https://'+v;window.open(v,'_blank','noopener')}}});
$('settingsBtn').addEventListener('click',()=>openModal('Settings','Versi awal ALL CONTROL. Fungsi sambungan kenderaan sebenar memerlukan pembangunan dan kelulusan platform.','<p>Nama: ALL CONTROL</p><p>Versi: 1.0 prototype</p><p>Tema: Carbon Black / Electric Blue</p>'));
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}))}
