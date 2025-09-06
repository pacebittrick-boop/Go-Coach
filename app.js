// Simple PWA app logic for CoachBox — Soccer Drills
const drills = [
  {
    id: 'fwd-1',
    position: 'forwards',
    title: '1v1 Dribble Challenge',
    instructions: 'Coach sets up a 15x10 yard channel. Attacker attempts to beat defender to score on small goal. Rotate players every 60s.',
    youtube: 'https://www.youtube.com/watch?v=Z0h3X7uX8sE',
    diagram: 'forward-1'
  },
  {
    id: 'mid-1',
    position: 'midfielders',
    title: 'Triangle Passing & Movement',
    instructions: 'Three players form a triangle, practice one-touch passing and moving to open space. Encourage communication.',
    youtube: 'https://www.youtube.com/watch?v=3lVv2L7cJr4',
    diagram: 'triangle'
  },
  {
    id: 'def-1',
    position: 'defenders',
    title: 'Defensive Line & Cover',
    instructions: 'Work on stepping up together, covering the space and channeling the attacker to the flank.',
    youtube: 'https://www.youtube.com/watch?v=Zb6J7K2L4jA',
    diagram: 'def-line'
  },
  {
    id: 'gk-1',
    position: 'goalkeepers',
    title: 'Shot Stopping Drill',
    instructions: 'GK faces 6-8 shots from varying distances. Focus on positioning and explosive footwork.',
    youtube: 'https://www.youtube.com/watch?v=2q4JHk7vT3M',
    diagram: 'gk-shots'
  }
];

const app = {
  init() {
    this.cache();
    this.bind();
    this.renderList('forwards');
    this.loadPlaylist();
  },
  cache() {
    this.posNav = document.getElementById('positionNav');
    this.drillList = document.getElementById('drillList');
    this.drillDetail = document.getElementById('drillDetail');
    this.backBtn = document.getElementById('backBtn');
    this.drillTitle = document.getElementById('drillTitle');
    this.diagram = document.getElementById('diagram');
    this.instructions = document.getElementById('instructions');
    this.youtubeLink = document.getElementById('youtubeLink');
    this.saveDrillBtn = document.getElementById('saveDrill');
    this.playlistItems = document.getElementById('playlistItems');
    this.clearPlaylistBtn = document.getElementById('clearPlaylist');
    this.installBtn = document.getElementById('installBtn');
  },
  bind() {
    this.posNav.addEventListener('click', (e)=> {
      if(e.target.tagName==='BUTTON'){
        [...this.posNav.querySelectorAll('button')].forEach(b=>b.classList.remove('active'));
        e.target.classList.add('active');
        this.renderList(e.target.dataset.pos);
      }
    });
    this.backBtn.addEventListener('click', ()=> {
      this.drillDetail.classList.add('hidden');
      this.drillList.classList.remove('hidden');
    });
    this.saveDrillBtn.addEventListener('click', ()=> this.saveCurrentDrill());
    this.clearPlaylistBtn.addEventListener('click', ()=> this.clearPlaylist());
    // install prompt handling
    window.addEventListener('beforeinstallprompt', (e)=>{
      e.preventDefault();
      this.deferredPrompt = e;
      this.installBtn.classList.remove('hidden');
      this.installBtn.addEventListener('click', ()=> {
        this.deferredPrompt.prompt();
        this.deferredPrompt.userChoice.then(()=> {
          this.installBtn.classList.add('hidden');
        });
      });
    });
  },
  renderList(position) {
    const list = drills.filter(d => d.position===position);
    this.drillList.innerHTML = '';
    if(list.length===0){
      this.drillList.innerHTML = '<p>No drills yet for this position.</p>';
      return;
    }
    list.forEach(d => {
      const card = document.createElement('div');
      card.className='drillCard';
      card.innerHTML = `<div>
        <strong>${d.title}</strong><div class="muted">${d.instructions.substring(0,80)}...</div>
      </div>`;
      const btn = document.createElement('button');
      btn.textContent='Open';
      btn.addEventListener('click', ()=> this.openDrill(d.id));
      card.appendChild(btn);
      this.drillList.appendChild(card);
    });
  },
  openDrill(id) {
    const d = drills.find(x=>x.id===id);
    if(!d) return;
    this.drillList.classList.add('hidden');
    this.drillDetail.classList.remove('hidden');
    this.drillTitle.textContent = d.title;
    this.instructions.textContent = d.instructions;
    this.youtubeLink.href = d.youtube;
    this.youtubeLink.textContent = 'Watch on YouTube';
    // basic SVG diagrams by id
    this.diagram.innerHTML = this.renderDiagram(d.diagram);
    this.currentDrill = d;
  },
  renderDiagram(name){
    // lightweight SVG diagrams — placeholders coaches can adapt
    if(name==='forward-1'){
      return `<svg width="100%" height="160" viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="300" height="160" fill="#f4fff4" />
        <circle cx="240" cy="80" r="10" fill="#0b6623"/><text x="248" y="84" font-size="12">Def</text>
        <circle cx="60" cy="80" r="10" fill="#ff5a5a"/><text x="68" y="84" font-size="12">Att</text>
        <line x1="72" y1="80" x2="228" y2="80" stroke="#0b6623" stroke-dasharray="4" />
        <rect x="265" y="60" width="20" height="40" fill="#c0eac0" stroke="#0b6623"/>
      </svg>`;
    } else if(name==='triangle'){
      return `<svg width="100%" height="160" viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="160" fill="#fff"/>
        <circle cx="60" cy="120" r="10"/><circle cx="150" cy="20" r="10"/><circle cx="240" cy="120" r="10"/>
        <polyline points="60,120 150,20 240,120" stroke="#0b6623" stroke-width="2" fill="none"/>
      </svg>`;
    } else if(name==='def-line'){
      return `<svg width="100%" height="160" viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="160" fill="#fff"/>
        <g fill="#0b6623"><circle cx="80" cy="80" r="8"/><circle cx="120" cy="80" r="8"/><circle cx="160" cy="80" r="8"/><circle cx="200" cy="80" r="8"/></g>
        <text x="20" y="95">Def Line</text>
      </svg>`;
    } else if(name==='gk-shots'){
      return `<svg width="100%" height="160" viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="160" fill="#fff"/>
        <rect x="10" y="40" width="40" height="80" fill="#cfe6d6"/>
        <circle cx="200" cy="60" r="8"/><circle cx="220" cy="100" r="8"/><circle cx="240" cy="80" r="8"/>
        <text x="60" y="30">Shots from varied angles</text>
      </svg>`;
    }
    return '<div>No diagram available.</div>';
  },
  saveCurrentDrill() {
    if(!this.currentDrill) return;
    const list = this.getPlaylist();
    if(list.find(x=>x.id===this.currentDrill.id)) return alert('Already in playlist');
    list.push(this.currentDrill);
    localStorage.setItem('coach_playlist', JSON.stringify(list));
    this.loadPlaylist();
    alert('Saved to playlist');
  },
  getPlaylist() {
    try{
      return JSON.parse(localStorage.getItem('coach_playlist')||'[]');
    }catch(e){return [];}
  },
  loadPlaylist() {
    const list = this.getPlaylist();
    this.playlistItems.innerHTML = '';
    list.forEach(d=>{
      const li = document.createElement('li');
      li.textContent = d.title;
      const open = document.createElement('button');
      open.textContent='Open';
      open.addEventListener('click', ()=> this.openDrill(d.id));
      const rem = document.createElement('button');
      rem.textContent='Remove';
      rem.addEventListener('click', ()=> this.removeFromPlaylist(d.id));
      li.appendChild(open); li.appendChild(rem);
      this.playlistItems.appendChild(li);
    });
  },
  removeFromPlaylist(id){
    let list = this.getPlaylist();
    list = list.filter(x=>x.id!==id);
    localStorage.setItem('coach_playlist', JSON.stringify(list));
    this.loadPlaylist();
  },
  clearPlaylist(){
    localStorage.removeItem('coach_playlist');
    this.loadPlaylist();
  }
};

window.addEventListener('load', ()=> app.init());
