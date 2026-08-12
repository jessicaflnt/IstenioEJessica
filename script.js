/* =========================================================================================
   ██████╗  ██████╗ ███╗   ██╗████████╗███████╗██╗   ██╗██████╗  ██████╗
  ██╔════╝ ██╔═══██╗████╗  ██║╚══██╔══╝██╔════╝██║   ██║██╔══██╗██╔═══██╗
  ██║      ██║   ██║██╔██╗ ██║   ██║   █████╗  ██║   ██║██║  ██║██║   ██║
  ██║      ██║   ██║██║╚██╗██║   ██║   ██╔══╝  ██║   ██║██║  ██║██║   ██║
  ╚██████╗ ╚██████╔╝██║ ╚████║   ██║   ███████╗╚██████╔╝██████╔╝╚██████╔╝
   ╚═════╝  ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚══════╝ ╚═════╝ ╚═════╝  ╚═════╝

  =========================================================================================
   CONTEÚDO PERSONALIZÁVEL
   -------------------------------------------------------------
   >>> EDITE SOMENTE ESTA SEÇÃO PARA TROCAR FOTOS, TEXTOS, MÚSICAS, FILMES, ETC. <<<
   Não é necessário mexer em mais nada abaixo desta área para personalizar o site.

   COMO ADICIONAR UMA FOTO OU VÍDEO:
   - Troque o texto "COLOCAR_FOTO_AQUI" pelo link/caminho da imagem.
     Ex: "https://meusite.com/foto.jpg"  ou  "imagens/foto1.jpg"
   - Para vídeos do YouTube, use o link normal do vídeo em "url".
   - Enquanto o campo tiver "COLOCAR_..." o site mostrará um placeholder bonito no lugar.
========================================================================================= */
const CONTEUDO = {

  // ---------- INFORMAÇÕES GERAIS DO CASAL ----------
  casal: {
    nome1: "JÉSSICA",
    nome2: "ISTENIO",
    temporada: "1ª TEMPORADA",
    periodo: "2025 — 2026",
  },

  // ---------- HERO PRINCIPAL (topo da página) ----------
  hero: {
    heroImage: "imagens/hero.png", // foto grande de vocês dois
    frase: "365 dias.\nCentenas de histórias.\nInfinitas pequenas memórias.\nE uma certeza: eu te encontraria novamente.",
    ano: "2025",
    temporadas: "1 temporada",
    generos: "Romance • Comédia • Vida real",
  },

  // ---------- TRAILER DE ABERTURA ----------
  trailer: {
    // adicione quantas imagens quiser — cada uma vira um slide do trailer
    imagens: [
      "imagens/trailer1.jpg",
      "imagens/trailer2.jpeg",
      "imagens/trailer3.jpeg",
      "imagens/trailer4.jpeg",
      "imagens/trailer0.jpeg",
    ],
    frases: [
      "Tudo começou com duas pessoas.",
      "Alguns encontros.",
      "Muitos momentos.",
      "Algumas histórias que só nós entendemos.",
      "365 dias depois…",
    ],
  },

  // ---------- EPISÓDIOS ----------
  episodios: [
    {
      numero: "01",
      titulo: "COMO TUDO COMEÇOU",
      descricaoCurta: "Antes de sermos “nós”, éramos apenas duas pessoas que ainda não sabiam que estavam prestes a mudar a história uma da outra.",
      capa: "imagens/trailer5.png", // capa do card do episódio 1
      // NÃO ESCREVA A HISTÓRIA — a Jéssica vai preencher aqui depois:
      episode1Text: "16 de agosto.\n\nDepois de tantos anos, finalmente nos conhecemos. Talvez fosse para ser naquele dia. Não estávamos preparados para tudo que viria depois, mas acho que ninguém nunca está. Tudo começou em um aniversário, eu só estava indo comemorar um aniversário, sem saber que encontraria alguém que mudaria meus próximos dias.\n\nE quando tivemos nosso segundo beijo, tomamos a decisão mais emocionada que poderíamos ter tomado: continuar nos conhecendo, mesmo sem saber o que viria depois. E, aos poucos, talvez sem perceber, já estávamos entrando na vida um do outro.\n\nEu conhecendo o seu mundo e você conhecendo o meu. E, mesmo sem perceber, já estávamos construindo a nossa história.",
      episode1Images: [
        { image: "imagens/trailer6.png", caption: "Tudo começou com um aniversário." },
        { image: "imagens/trailer7.png", caption: "Segundo beijo, sem platéia, sem edredom (e com também)."},
        { image: "imagens/trailer8.png", caption: "Sem perceber, eu já estava entrando na sua vida." },
      ],
    },
    {
      numero: "02",
      titulo: "NOSSOS MELHORES MOMENTOS",
      descricaoCurta: "Alguns momentos foram grandes. Outros foram completamente bobos. Mas, de algum jeito, todos viraram parte da nossa história.",
      capa: "imagens/trailer9.jpg",
    },
    {
      numero: "03",
      titulo: "A NOSSA TRILHA SONORA 🎵",
      descricaoCurta: "Porque algumas músicas deixam de ser apenas músicas depois que passam a fazer parte da nossa história.",
      capa: "imagens/trailer10.jpeg",
    },
    {
      numero: "04",
      titulo: "OS FILMES DA NOSSA VIDA 🎬",
      descricaoCurta: "Porque todo casal tem aqueles filmes que viram memória. Mesmo quando um dos dois dormiu no meio.",
      capa: "imagens/trailer11.jpg",
    },
    {
      numero: "05",
      titulo: "CENAS QUE AINDA QUERO VIVER ✈️",
      descricaoCurta: "Porque se esses foram os primeiros capítulos, eu mal posso esperar para descobrir os próximos.",
      capa: "imagens/trailer12.jpg",
    },
  ],

  // ---------- MEMÓRIAS (galeria em tela cheia do EP. 02) ----------
  // type pode ser "image" ou "video". Para vídeo, "src" pode ser um link do YouTube (embed) ou de outro serviço.
  memories: [
    { type: "video", src: "imagens/video1.mp4", caption: "E, no meio dessa história, veio um capítulo que eu nunca imaginei viver. O diagnóstico. E mesmo quando tudo ficou mais difícil, você não foi embora. Você está aqui. E, enquanto essa história ainda está acontecendo, ter você ao meu lado faz toda a diferença." },
    { type: "video", src: "imagens/video2.mp4", caption: "E tem o nosso lado nerd.  A gente joga Valorant, Palworld, RPG, assiste filmes por horas e ainda se mete em eventos nerds como a CCXP. Eu amo que a gente sempre encontra alguma coisa nova para viver juntos, sem deixar de ser quem somos e sem precisar abrir mão dos nossos hobbies e gostos." },
    { type: "video", src: "imagens/video3.mp4", caption: "E não fomos só nós dois que nos conhecemos. Nossos amigos se tornaram amigos e nossas famílias se aproximaram. Aos poucos, nossos mundos foram se misturando. E hoje, quando penso em nós, penso também em todas as pessoas que vieram junto." },
    { type: "image", src: "imagens/memorias1.png", caption: "Não foram tantas viagens assim. Mas cada uma virou uma memória especial. Da CCXP aos lugares que ainda vamos conhecer, gosto de pensar que essa é só a primeira temporada dos nossos caminhos juntos." },
    { type: "image", src: "imagens/memorias2.png", caption: "Nem tudo virou uma grande aventura. Às vezes é só assistir filme, fazer um aplicativo, beber uma cerveja, inventar um rolê qualquer só para ficar juntos ou simplesmente segurar a mão um do outro. E acho que é justamente disso que eu mais gosto: da nossa vida nos pequenos detalhes." },
    { type: "image", src: "imagens/memorias3.png", caption: "Eu nem sabia andar de moto, hoje já tenho meu próprio capacete e estou aprendendo a andar. Mais uma coisa que mudou na minha vida!" },
  ],

  // ---------- MÚSICAS (EP. 03) ----------
  songs: [
    {
      title: "Monalisa",
      artist: "Jorge Vercilo",
      cover: "imagens/capa-musica1.jpg",
      url: "https://www.youtube.com/watch?v=XkMjajk7zo8&list=RDXkMjajk7zo8&start_radio=1", // link do YouTube ou Spotify
      comment: "A música que automaticamente me leva para você.",
    },
    {
      title: "Life Is A Highway",
      artist: "Rascal Flatts",
      cover: "imagens/capa-musica2.jpg",
      url: "https://www.youtube.com/watch?v=YC96tUusr1w&list=RDYC96tUusr1w&start_radio=1",
      comment: "A música que me lembra de todas as nossas viagens e aventuras.",
    },
    {
      title: "Eu preciso dizer que te amo",
      artist: "Dé, Bebel e Cazuza",
      cover: "imagens/capa-musica3.jpg",
      url: "https://www.youtube.com/watch?v=10fqZYuGigI&list=RD10fqZYuGigI&start_radio=1",
      comment: "A música que me faz lembrar de todas as vezes que eu disse (ou queria dizer) que te amo.",
    },
  ],

  // ---------- FILMES E SÉRIES (EP. 04) ----------
  movies: [
    {
      title: "Beastars",
      poster: "imagens/filmes4.jpg",
      year: "2026",
      rating: "★★★★★",
      comment: "Anime que assistimos juntos e passei metade reclamando que não era o que eu queria assistir (coelha safada) mas que no final me fez rir com você.",
    },
    {
      title: "Casa do Dragão",
      poster: "imagens/filmes2.jpg",
      year: "2026",
      rating: "★★★★★",
      comment: "a série que maratonamos juntos em uma viagem para São Roque e que assistimos juntos todos os últimos domingos.",
    },
    {
      title: "Superman",
      poster: "imagens/filmes3.jpg",
      year: "2025",
      rating: "★★★★★",
      comment: "O filme que virou assunto por muito tempo, e que ainda rende algumas conversas.",
    },
    {
      title: "Invocação do Mal",
      poster: "imagens/filmes1.jpg",
      year: "2025",
      rating: "★★★★★",
      comment: "Você lembra do filme? Eu lembro do momento. Nosso primeiro date do cinema, e ainda na sala VIP!",
    },
  ],

  // ---------- FUTURO (EP. 05) ----------
  future: {
    lugares: [
      { nome: "Gramado, RS - Brasil", imagem: "imagens/foto1.jpg", tag: "A CONFIRMAR" },
      { nome: "Matchu Pichu - Peru", imagem: "imagens/foto2.jpg", tag: "EM BREVE" },
      { nome: "Tokyo - Japan", imagem: "imagens/foto3.jpg", tag: "PRÓXIMO EPISÓDIO" },
    ],
    coisas: [
      { nome: "CCXP 2026", imagem: "imagens/foto4.jpg", tag: "CONFIRMADO" },
      { nome: "Corrida de Kart", imagem: "imagens/foto5.jpg", tag: "PRÓXIMO EPISÓDIO" },
    ],
    pequenas: [
      { nome: "Conhecer a diva Julia", imagem: "imagens/foto6.jpg", tag: "PRÓXIMO EPISÓDIO" },
      { nome: "Aprender um novo idioma", imagem: "imagens/foto7.jpg", tag: "EM BREVE" },
    ],
  },

  // ---------- CURIOSIDADES DA TEMPORADA (estatísticas) ----------
  stats: [
    { numero: "365", label: "dias juntos" },
    { numero: "muitas", label: "memórias" },
    { numero: "100%", label: "vontade de continuar" },
    { numero: "10", label: "séries assistidas" },
    { numero: "+ de 200", label: "Pals Capturados" },
    { numero: "3", label: "Aplicativos Finalizados" },
  ],

  // ---------- CENAS EXTRAS (botão "VER MAIS" dos créditos) ----------
  cenasExtras: [
    { type: "image", src: "imagens/foto8.jpg", caption: "Seremos padrinhos de casamento em Maio de 2027" },
    { type: "image", src: "imagens/foto9.jpeg", caption: "Iremos de Cosplay na CCXP 2026" },
    { type: "image", src: "imagens/foto10.jpeg", caption: "A industria de cinema ganhará muito dinheiro com a gente ainda esse ano" },
  ],

  // ---------- ÁUDIO AMBIENTE (botão ♫ discreto) ----------
  backgroundMusic: "musica.mp3", // link direto de um arquivo .mp3

  // ---------- EASTER EGGS ----------
  // "trigger" identifica onde o easter egg aparece no código (não precisa mudar isso).
  // Troque apenas a mensagem, ou adicione novos triggers seguindo o padrão dos elementos com classe "eggable" e atributo data-egg.
  easterEggs: {
    titulo: "Você encontrou uma cena secreta. ❤️",
    estrela: "Essa estrela é sobre nós dois. ✨",
    data: "Esse dia mudou tudo. 📅",
  },
};

/* =========================================================================================
   A PARTIR DAQUI: LÓGICA ESTRUTURAL DO SITE
   (não é necessário editar para trocar fotos e textos — tudo já é lido do objeto CONTEÚDO acima)
========================================================================================= */

// ---------- HELPERS ----------
function isPlaceholder(v){
  return !v || typeof v !== 'string' || v.trim() === '' || v.includes('COLOCAR_');
}
function iconFor(kind){
  if(kind==='video') return '🎬';
  if(kind==='song') return '🎵';
  if(kind==='poster') return '🎬';
  return '📷';
}
function mediaEl(src, label, kind){
  if(isPlaceholder(src)){
    return `<div class="ph"><div class="ph-inner"><span class="ph-icon">${iconFor(kind)}</span><span class="ph-label">${label}</span></div></div>`;
  }
  if(kind==='video'){
    if(isLocalVideoFile(src)){
      // vídeo local (.mp4, .webm, .mov) — usa o player nativo do navegador
      return `<video src="${src}" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:contain;background:#000;"></video>`;
    }
    const embed = toEmbedUrl(src);
    return `<iframe src="${embed}" allowfullscreen style="width:100%;height:100%;border:0;"></iframe>`;
  }
  return `<img src="${src}" alt="${label}" loading="lazy">`;
}
function isLocalVideoFile(src){
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src.trim());
}
function toEmbedUrl(url){
  if(url.includes('youtube.com/watch?v=')){
    const id = url.split('v=')[1].split('&')[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  if(url.includes('youtu.be/')){
    const id = url.split('youtu.be/')[1].split('?')[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  return url;
}

// ---------- INTRO SEQUENCE ----------
(function initIntro(){
  const steps = document.querySelectorAll('.intro-step');
  let i = 0;
  function next(){
    steps.forEach(s=>s.classList.remove('active'));
    if(i < steps.length){
      steps[i].classList.add('active');
      i++;
      if(i < steps.length){
        setTimeout(next, i===3 ? 0 : 2600);
      }
    }
  }
  setTimeout(next, 600);

  document.getElementById('btn-comecar').addEventListener('click', ()=>{
    document.getElementById('intro-screen').classList.add('hidden');
    setTimeout(startTrailer, 900);
  });
})();

// ---------- TRAILER SEQUENCE ----------
function startTrailer(){
  const screen = document.getElementById('trailer-screen');
  const slidesWrap = document.getElementById('trailer-slides');
  const finalEl = document.getElementById('trailer-final');
  screen.classList.add('active');

  const frases = CONTEUDO.trailer.frases;
  const imagens = CONTEUDO.trailer.imagens;
  const total = Math.max(frases.length, imagens.length);

  slidesWrap.innerHTML = '';
  for(let idx=0; idx<total; idx++){
    const bg = document.createElement('div');
    bg.className = 'trailer-bg';
    bg.id = 'tbg-'+idx;
    bg.innerHTML = mediaEl(imagens[idx % imagens.length], 'ADICIONE UMA FOTO DO TRAILER', 'image');
    const cap = document.createElement('div');
    cap.className = 'trailer-caption';
    cap.id = 'tcap-'+idx;
    cap.style.position='absolute'; cap.style.inset='0'; cap.style.display='flex';
    cap.style.alignItems='center'; cap.style.justifyContent='center';
    cap.textContent = frases[idx] || '';
    bg.appendChild(cap);
    slidesWrap.appendChild(bg);
  }

  let step = 0;
  function showStep(){
    document.querySelectorAll('.trailer-bg').forEach(b=>b.classList.remove('show'));
    document.querySelectorAll('.trailer-caption').forEach(c=>c.classList.remove('show'));
    if(step < total){
      const bg = document.getElementById('tbg-'+step);
      const cap = document.getElementById('tcap-'+step);
      if(bg) bg.classList.add('show');
      if(cap) setTimeout(()=>cap.classList.add('show'), 150);
      step++;
      setTimeout(showStep, 2000);
    } else {
      setTimeout(()=>{ finalEl.classList.add('show'); }, 300);
    }
  }
  showStep();

  document.getElementById('skip-trailer').onclick = enterMainSite;
  document.getElementById('btn-assistir').onclick = enterMainSite;
}

function enterMainSite(){
  document.getElementById('trailer-screen').classList.remove('active');
  document.getElementById('main-site').classList.add('active');
  document.body.style.overflow = 'auto';
  window.scrollTo(0,0);
}

// ---------- RENDER: HERO ----------
document.getElementById('hero-media').innerHTML = mediaEl(CONTEUDO.hero.heroImage, 'ADICIONE FOTO PRINCIPAL DO CASAL', 'image');
document.getElementById('hero-ano').textContent = CONTEUDO.hero.ano;
document.getElementById('hero-temporadas').textContent = CONTEUDO.hero.temporadas;
document.getElementById('hero-generos').textContent = CONTEUDO.hero.generos;
document.getElementById('hero-frase').innerHTML = CONTEUDO.hero.frase.replace(/\n/g,'<br>');

// ---------- RENDER: EPISODES LIST ----------
const epListEl = document.getElementById('episodes-list');
CONTEUDO.episodios.forEach((ep, idx)=>{
  const progressPct = idx===0 ? 100 : 0; // ep1 "assistido", resto por assistir — puramente decorativo
  const card = document.createElement('div');
  card.className = 'episode-card';
  card.innerHTML = `
    <div class="ep-thumb">
      ${mediaEl(ep.capa, `ADICIONE A CAPA DO EPISÓDIO ${ep.numero}`, 'image')}
      <div class="play-overlay"><div class="circle">▶</div></div>
      <div class="ep-progress"><i style="width:${progressPct}%"></i></div>
    </div>
    <div class="ep-body">
      <div class="ep-num">EP. ${ep.numero}</div>
      <div class="ep-title">${ep.titulo}</div>
      <div class="ep-desc">${ep.descricaoCurta}</div>
    </div>
  `;
  card.addEventListener('click', ()=> openEpisode(idx));
  epListEl.appendChild(card);
});

function openEpisode(idx){
  const ep = CONTEUDO.episodios[idx];
  if(idx === 0) return openModal('modal-episode', ()=>renderEp1(ep));
  if(idx === 1) return openModal('modal-ep2', ()=>renderEp2());
  if(idx === 2) return openModal('modal-ep3', ()=>renderEp3());
  if(idx === 3) return openModal('modal-ep4', ()=>renderEp4());
  if(idx === 4) return openScrollTo('futuro');
}
function openScrollTo(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

function renderEp1(ep){
  document.getElementById('ep-modal-hero').innerHTML = mediaEl(ep.capa, 'ADICIONE A FOTO DE CAPA DO EPISÓDIO 1', 'image');
  document.getElementById('ep-modal-eyebrow').textContent = 'EP. ' + ep.numero;
  document.getElementById('ep-modal-title').textContent = ep.titulo;
  document.getElementById('ep-modal-text').textContent = ep.episode1Text;
  const grid = document.getElementById('ep-modal-gallery');
  grid.innerHTML = '';
  const items = (ep.episode1Images || []).map(img => ({ type: 'image', src: img.image, caption: img.caption }));
  (ep.episode1Images || []).forEach((img, idx)=>{
    const fig = document.createElement('figure');
    fig.innerHTML = mediaEl(img.image, 'ADICIONE A FOTO DO PRIMEIRO DATE', 'image') + `<figcaption>${isPlaceholder(img.caption) ? '[ADICIONE UMA LEGENDA]' : img.caption}</figcaption>`;
    fig.addEventListener('click', ()=> openGallery(items, 'ADICIONE A FOTO DO PRIMEIRO DATE', idx));
    grid.appendChild(fig);
  });
}

// ---------- EP2: memórias / galeria fullscreen ----------
function renderEp2(){
  document.getElementById('ep2-modal-hero').innerHTML = mediaEl(CONTEUDO.episodios[1].capa, 'ADICIONE A CAPA DO EPISÓDIO 2', 'image');
}
document.getElementById('btn-ver-memorias').addEventListener('click', ()=>{
  closeAllModals();
  openGallery(CONTEUDO.memories, 'ADICIONE UMA FOTO OU VÍDEO DA MEMÓRIA');
});

let fgItems = [];
let fgIndex = 0;
function openGallery(items, placeholderLabel, startIndex){
  fgItems = items;
  fgIndex = startIndex || 0;
  document.getElementById('fullscreen-gallery').classList.add('open');
  renderGalleryItem(placeholderLabel);
}
function renderGalleryItem(placeholderLabel){
  const item = fgItems[fgIndex];
  const mediaWrap = document.getElementById('fg-media');
  mediaWrap.innerHTML = mediaEl(item.src, placeholderLabel || 'ADICIONE UMA FOTO', item.type);
  document.getElementById('fg-caption').textContent = isPlaceholder(item.caption) ? '[ADICIONE UMA LEGENDA]' : item.caption;
  document.getElementById('fg-counter').textContent = (fgIndex+1) + ' / ' + fgItems.length;
}
document.getElementById('fg-prev').addEventListener('click', ()=>{
  fgIndex = (fgIndex - 1 + fgItems.length) % fgItems.length;
  renderGalleryItem();
});
document.getElementById('fg-next').addEventListener('click', ()=>{
  fgIndex = (fgIndex + 1) % fgItems.length;
  renderGalleryItem();
});
document.querySelectorAll('[data-fg-close]').forEach(b=>b.addEventListener('click', ()=>{
  document.getElementById('fullscreen-gallery').classList.remove('open');
}));

// ---------- EP3: playlist ----------
function renderEp3(){
  document.getElementById('ep3-modal-hero').innerHTML = mediaEl(CONTEUDO.episodios[2].capa, 'ADICIONE A CAPA DO EPISÓDIO 3', 'image');
  const wrap = document.getElementById('playlist');
  wrap.innerHTML = '';
  CONTEUDO.songs.forEach(song=>{
    const row = document.createElement('div');
    row.className = 'song-row';
    row.innerHTML = `
      <div class="song-cover">${mediaEl(song.cover, 'CAPA', 'song')}</div>
      <div class="song-info">
        <div class="song-title">${isPlaceholder(song.title) ? '[NOME DA MÚSICA]' : song.title}</div>
        <div class="song-artist">${isPlaceholder(song.artist) ? '[ARTISTA]' : song.artist}</div>
        <div class="song-comment">${isPlaceholder(song.comment) ? '[ADICIONE UM COMENTÁRIO]' : song.comment}</div>
      </div>
      <button class="song-play">▶</button>
    `;
    row.querySelector('.song-play').addEventListener('click', ()=>{
      if(!isPlaceholder(song.url)) window.open(song.url, '_blank');
    });
    wrap.appendChild(row);
  });
}

// ---------- EP4: filmes ----------
function renderEp4(){
  document.getElementById('ep4-modal-hero').innerHTML = mediaEl(CONTEUDO.episodios[3].capa, 'ADICIONE A CAPA DO EPISÓDIO 4', 'image');
  const grid = document.getElementById('movies-grid');
  grid.innerHTML = '';
  CONTEUDO.movies.forEach((m, i)=>{
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <div class="movie-poster">
        ${mediaEl(m.poster, 'ADICIONE O PÔSTER DO FILME', 'poster')}
        <div class="movie-rating">${m.rating}</div>
      </div>
      <div class="movie-title">${isPlaceholder(m.title) ? '[NOME DO FILME]' : m.title}</div>
      <div class="movie-year">${m.year}</div>
    `;
    card.addEventListener('click', ()=> openMovie(i));
    grid.appendChild(card);
  });
}
function openMovie(i){
  const m = CONTEUDO.movies[i];
  document.getElementById('movie-modal-poster').innerHTML = mediaEl(m.poster, 'ADICIONE O PÔSTER DO FILME', 'poster');
  document.getElementById('movie-modal-title').textContent = isPlaceholder(m.title) ? '[NOME DO FILME]' : m.title;
  document.getElementById('movie-modal-rating').textContent = m.rating + '  ·  ' + m.year;
  document.getElementById('movie-modal-comment').textContent = isPlaceholder(m.comment) ? '[ADICIONE UM COMENTÁRIO]' : m.comment;
  openModal('modal-movie');
}

// ---------- CURIOSIDADES ----------
const statsGrid = document.getElementById('stats-grid');
CONTEUDO.stats.forEach(s=>{
  const el = document.createElement('div');
  el.innerHTML = `<div class="stat-num">${s.numero}</div><div class="stat-label">${s.label}</div>`;
  statsGrid.appendChild(el);
});

// ---------- FUTURO (com sugestões salvas em banco de dados via /api/future-items) ----------
const futureWrap = document.getElementById('future-cats');
const FUTURE_CATEGORIAS = {
  lugares: { title: 'Lugares que quero conhecer com você', items: CONTEUDO.future.lugares },
  coisas:  { title: 'Coisas que ainda quero fazer',        items: CONTEUDO.future.coisas  },
  pequenas:{ title: 'Pequenas coisas que ainda quero viver', items: CONTEUDO.future.pequenas },
};
let sugestoesSalvas = []; // itens que vieram do banco de dados (adicionados pelo Istenio ou pela Jéssica)

function criarFutureCard(item, isSugestao){
  const card = document.createElement('div');
  card.className = 'future-card';
  const tag = isSugestao ? 'SUGESTÃO DO ISTENIO ❤️' : item.tag;
  card.innerHTML = `
    <div class="future-thumb">
      ${mediaEl(item.imagem, 'ADICIONE UMA FOTO', 'image')}
      <div class="future-tag${isSugestao ? ' future-tag-sugestao' : ''}">${tag}</div>
    </div>
    <div class="future-name">${isPlaceholder(item.nome) ? '[ADICIONE O NOME]' : item.nome}</div>
  `;
  card.addEventListener('click', ()=>{
    document.getElementById('ep5-modal-eyebrow').textContent = tag;
    document.getElementById('ep5-modal-title').textContent = isPlaceholder(item.nome) ? '[ADICIONE O NOME]' : item.nome;
    document.getElementById('ep5-modal-text').textContent = 'Essa é uma cena que a gente ainda vai viver juntos.';
    openModal('modal-ep5');
  });
  return card;
}

function criarFutureAddCard(categoriaKey, row){
  const addCard = document.createElement('div');
  addCard.className = 'future-card future-add-card';
  addCard.innerHTML = `
    <button class="future-add-trigger">
      <span class="future-add-icon">＋</span>
      <span>Adicionar</span>
    </button>
    <form class="future-add-form" style="display:none;">
      <input type="text" maxlength="80" placeholder="Digite aqui..." required>
      <button type="submit">Enviar</button>
    </form>
  `;
  const trigger = addCard.querySelector('.future-add-trigger');
  const form = addCard.querySelector('.future-add-form');
  const input = addCard.querySelector('input');
  trigger.addEventListener('click', ()=>{
    trigger.style.display = 'none';
    form.style.display = 'flex';
    input.focus();
  });
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const nome = input.value.trim();
    if(!nome) return;
    const submitBtn = form.querySelector('button');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    try{
      const novoItem = await enviarSugestaoFutura(categoriaKey, nome);
      const card = criarFutureCard({ nome: novoItem.nome, imagem: 'COLOCAR_FOTO_AQUI' }, true);
      row.insertBefore(card, addCard);
      input.value = '';
      form.style.display = 'none';
      trigger.style.display = 'flex';
      showEgg('Sugestão adicionada! ❤️');
    }catch(err){
      console.error(err);
      showEgg('Não consegui salvar agora — tente de novo em instantes.');
    }finally{
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar';
    }
  });
  return addCard;
}

function renderFutureSection(){
  futureWrap.innerHTML = '';
  Object.keys(FUTURE_CATEGORIAS).forEach(categoriaKey=>{
    const group = FUTURE_CATEGORIAS[categoriaKey];
    const block = document.createElement('div');
    const row = document.createElement('div');
    row.className = 'future-row';

    group.items.forEach(item=> row.appendChild(criarFutureCard(item, false)));

    sugestoesSalvas
      .filter(s=> s.categoria === categoriaKey)
      .forEach(s=> row.appendChild(criarFutureCard({ nome: s.nome, imagem: 'COLOCAR_FOTO_AQUI' }, true)));

    row.appendChild(criarFutureAddCard(categoriaKey, row));

    block.innerHTML = `<div class="future-cat-title">${group.title}</div>`;
    block.appendChild(row);
    futureWrap.appendChild(block);
  });
}

// busca as sugestões já salvas assim que a página carrega (funciona depois de publicado no Vercel com o KV configurado)
async function carregarSugestoesFuturas(){
  try{
    const res = await fetch('/api/future-items');
    if(res.ok){
      sugestoesSalvas = await res.json();
    }
  }catch(err){
    // sem servidor disponível (ex: abrindo o arquivo direto no navegador) — segue só com os itens fixos
    console.warn('Sugestões do banco de dados não carregadas (normal fora do Vercel):', err.message);
  }
  renderFutureSection();
}

async function enviarSugestaoFutura(categoria, nome){
  const res = await fetch('/api/future-items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ categoria, nome }),
  });
  if(!res.ok) throw new Error('Falha ao salvar');
  const items = await res.json();
  sugestoesSalvas = items;
  return items[items.length - 1];
}

carregarSugestoesFuturas();

// ---------- VER MAIS (cenas extras) ----------
document.getElementById('btn-ver-mais').addEventListener('click', ()=>{
  openGallery(CONTEUDO.cenasExtras, 'ADICIONE UMA CENA EXTRA');
});

// ---------- PRÓXIMA TEMPORADA ----------
document.getElementById('btn-proxima-temporada').addEventListener('click', ()=> openModal('modal-next-season'));

// ---------- MODAL SYSTEM ----------
function openModal(id, renderFn){
  if(renderFn) renderFn();
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeAllModals(){
  document.querySelectorAll('.modal-overlay').forEach(m=>m.classList.remove('open'));
  document.body.style.overflow = 'auto';
}
document.querySelectorAll('[data-close]').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    e.target.closest('.modal-overlay').classList.remove('open');
    document.body.style.overflow = 'auto';
  });
});
document.querySelectorAll('.modal-overlay').forEach(ov=>{
  ov.addEventListener('click', (e)=>{
    if(e.target === ov){ ov.classList.remove('open'); document.body.style.overflow='auto'; }
  });
});

// ---------- NAV: scroll style + mobile menu ----------
window.addEventListener('scroll', ()=>{
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');
const menuOverlay = document.getElementById('menu-overlay');
burger.addEventListener('click', ()=>{
  mobileMenu.classList.toggle('open');
  menuOverlay.classList.toggle('open');
});
menuOverlay.addEventListener('click', ()=>{
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('open');
});
document.querySelectorAll('#mobile-menu a').forEach(a=>a.addEventListener('click', ()=>{
  mobileMenu.classList.remove('open');
  menuOverlay.classList.remove('open');
}));

// ---------- ÁUDIO AMBIENTE ----------
const audioBtn = document.getElementById('audio-toggle');
const bgAudio = document.getElementById('bg-audio');
if(!isPlaceholder(CONTEUDO.backgroundMusic)){
  bgAudio.src = CONTEUDO.backgroundMusic;
}
audioBtn.addEventListener('click', ()=>{
  if(isPlaceholder(CONTEUDO.backgroundMusic)){
    showEgg('Adicione o link da música em CONTEUDO.backgroundMusic ♫');
    return;
  }
  if(bgAudio.paused){
    bgAudio.play();
    audioBtn.classList.add('playing');
  } else {
    bgAudio.pause();
    audioBtn.classList.remove('playing');
  }
});

// ---------- EASTER EGGS ----------
function showEgg(msg){
  const toast = document.getElementById('egg-toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window._eggTimeout);
  window._eggTimeout = setTimeout(()=> toast.classList.remove('show'), 3200);
}
document.querySelectorAll('.eggable').forEach(el=>{
  el.addEventListener('click', ()=>{
    const key = el.dataset.egg;
    const msg = CONTEUDO.easterEggs[key] || 'Você encontrou uma cena secreta. ❤️';
    showEgg(msg);
  });
});
/* Para adicionar um novo easter egg em qualquer elemento do site:
   1) adicione as classes/atributo:  class="eggable" data-egg="minha_chave"
   2) adicione a chave correspondente dentro de CONTEUDO.easterEggs no topo deste arquivo
*/