// Nosso Cantinho — dados ficam no armazenamento local deste navegador.
const $ = (id) => document.getElementById(id);
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
function toast(message) {
  const el = $('toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 2300);
}
$('year').textContent = new Date().getFullYear();

// Contador: escolha a data especial no próprio site. Uma data futura é aceita,
// mas o contador só começa quando ela chegar.
const savedDate = localStorage.getItem('coupleStartDate');
if (savedDate) $('startDate').value = savedDate;
function updateCounter() {
  const value = $('startDate').value;
  if (!value) { ['days','hours','minutes','seconds'].forEach((id,i)=>$(id).textContent=i===0?'0':'00'); return; }
  const start = new Date(value + 'T00:00:00');
  const diff = Date.now() - start.getTime();
  if (diff < 0) {
    $('days').textContent='0'; $('hours').textContent='00'; $('minutes').textContent='00'; $('seconds').textContent='00';
    $('counterCaption').textContent='A contagem começa quando esse dia chegar. ♡'; return;
  }
  const seconds = Math.floor(diff/1000);
  $('days').textContent = Math.floor(seconds/86400).toLocaleString('pt-BR');
  $('hours').textContent = String(Math.floor(seconds%86400/3600)).padStart(2,'0');
  $('minutes').textContent = String(Math.floor(seconds%3600/60)).padStart(2,'0');
  $('seconds').textContent = String(seconds%60).padStart(2,'0');
  $('counterCaption').textContent='E ainda tem tanta coisa bonita pela frente. ♡';
}
$('startDate').addEventListener('change', e => { localStorage.setItem('coupleStartDate', e.target.value); updateCounter(); toast('Data especial atualizada ♡'); });
updateCounter(); setInterval(updateCounter,1000);

// Cartinhas
function renderLetters() {
  const letters = read('coupleLetters', []);
  $('savedLetters').innerHTML = '';
  letters.slice().reverse().forEach(letter => {
    const article = document.createElement('article'); article.className='saved-letter';
    const title = document.createElement('h4'); title.textContent=letter.title;
    const body = document.createElement('p'); body.textContent=letter.body;
    const date = document.createElement('small'); date.textContent=letter.date;
    const del = document.createElement('button'); del.className='delete-btn'; del.textContent='×'; del.setAttribute('aria-label','Apagar cartinha');
    del.addEventListener('click',()=>{write('coupleLetters',read('coupleLetters',[]).filter(x=>x.id!==letter.id));renderLetters();toast('Cartinha removida.');});
    article.append(del,title,body,date); $('savedLetters').append(article);
  });
}
$('letterBody').addEventListener('input',()=> $('letterCount').textContent=$('letterBody').value.length+'/1200');
$('saveLetter').addEventListener('click',()=>{
  const title=$('letterTitle').value.trim(), body=$('letterBody').value.trim();
  if(!title||!body){toast('Escreva um título e uma mensagem primeiro.');return;}
  const letters=read('coupleLetters',[]);
  letters.push({id:Date.now(),title,body,date:new Date().toLocaleDateString('pt-BR')});
  write('coupleLetters',letters); $('letterTitle').value=''; $('letterBody').value=''; $('letterCount').textContent='0/1200';
  renderLetters();toast('Cartinha guardada com carinho ♡');
});
renderLetters();

// Perguntas
const questions=[
 'Qual seria nosso passeio perfeito se dinheiro não fosse problema?',
 'Que música você acha que combina com a nossa história?',
 'Qual lembrança nossa você gostaria de reviver por um dia?',
 'Se a gente pudesse morar em qualquer lugar por um mês, onde seria?',
 'Que comida deveria ser oficialmente a nossa comida?',
 'Qual mania minha você acha engraçada?',
 'Como seria um domingo perfeito juntinhos?',
 'Que nome teria um filme sobre a nossa história?',
 'Qual coisa simples sempre melhora seu dia?',
 'Se pudéssemos adotar um bichinho agora, qual seria?',
 'Qual lugar você quer muito conhecer comigo?',
 'Que pequeno ritual deveríamos inventar só nosso?',
 'Qual personagem fictício seria nosso amigo?',
 'O que você gostaria que a gente aprendesse junto?',
 'Qual foi um momento em que você se sentiu muito querido(a)?'
];
let lastQuestion=-1;
$('newQuestion').addEventListener('click',()=>{
  let index; do{index=Math.floor(Math.random()*questions.length)}while(index===lastQuestion);
  lastQuestion=index; $('questionText').textContent=questions[index];
});

// Jogo da memória
const symbols=['♡','✿','☾','♫','☆','☁'];
let deck=[],first=null,lock=false,matches=0;
function startGame(){
  deck=[...symbols,...symbols].sort(()=>Math.random()-.5); first=null;lock=false;matches=0;
  $('gameStatus').textContent='0 de 6 pares encontrados';$('memoryGame').innerHTML='';
  deck.forEach((symbol,index)=>{
    const button=document.createElement('button');button.className='memory-tile';button.textContent='?';button.setAttribute('aria-label','Virar carta');
    button.addEventListener('click',()=>flip(button,symbol,index));$('memoryGame').append(button);
  });
}
function flip(button,symbol,index){
  if(lock||button.classList.contains('revealed')||button.classList.contains('matched'))return;
  button.textContent=symbol;button.classList.add('revealed');
  if(!first){first={button,symbol};return;}
  if(first.symbol===symbol){
    first.button.classList.add('matched');button.classList.add('matched');first=null;matches++;
    $('gameStatus').textContent=matches+' de 6 pares encontrados';
    if(matches===6){$('gameStatus').textContent='Vocês encontraram todos! ♡';toast('Que dupla boa de memória!');}
  }else{
    const previous=first.button;first=null;lock=true;
    setTimeout(()=>{previous.textContent='?';button.textContent='?';previous.classList.remove('revealed');button.classList.remove('revealed');lock=false;},750);
  }
}
$('restartGame').addEventListener('click',startGame);startGame();

// Playlist
const playlist=localStorage.getItem('couplePlaylist')||'';
if(playlist){$('playlistUrl').value=playlist;showPlaylist(playlist);}
function showPlaylist(url){
  const link=$('playlistLink');link.href=url;link.classList.remove('hidden');
}
$('savePlaylist').addEventListener('click',()=>{
  const url=$('playlistUrl').value.trim();
  try{
    const parsed=new URL(url);
    if(!['http:','https:'].includes(parsed.protocol))throw new Error();
    localStorage.setItem('couplePlaylist',url);showPlaylist(url);toast('Playlist guardada ♫');
  }catch{toast('Cole um link válido começando com https://');}
});

// Mural
const noteColors=['#fff8d9','#f9e4e5','#e9eee2'];
function renderNotes(){
  const notes=read('coupleNotes',[]);$('noteWall').innerHTML='';
  notes.forEach(note=>{
    const article=document.createElement('article');article.className='note';
    article.style.setProperty('--rotation',note.rotation+'deg');
    article.style.background=note.color;
    const text=document.createElement('p');text.textContent=note.text;
    const date=document.createElement('small');date.textContent=note.date;
    const del=document.createElement('button');del.textContent='×';del.setAttribute('aria-label','Apagar recado');
    del.addEventListener('click',()=>{write('coupleNotes',read('coupleNotes',[]).filter(n=>n.id!==note.id));renderNotes();toast('Recadinho removido.');});
    article.append(del,text,date);$('noteWall').append(article);
  });
}
$('addNote').addEventListener('click',()=>{
  const text=$('noteInput').value.trim();if(!text){toast('Escreva alguma coisinha primeiro.');return;}
  const notes=read('coupleNotes',[]);
  notes.push({id:Date.now(),text,date:new Date().toLocaleDateString('pt-BR'),color:noteColors[Math.floor(Math.random()*noteColors.length)],rotation:(Math.random()*4-2).toFixed(1)});
  write('coupleNotes',notes);$('noteInput').value='';renderNotes();toast('Recadinho fixado no mural ♡');
});
$('noteInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('addNote').click();});
renderNotes();

// Menu mobile
$('menuToggle').addEventListener('click',()=>document.querySelector('.topbar nav').classList.toggle('open'));
document.querySelectorAll('.topbar nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.topbar nav').classList.remove('open')));
