(() => {
  const box = document.getElementById('boxView');
  if (!box || document.getElementById('sisSpinGame')) return;

  const questions = [
    { q: 'What is a period?', a: ['A visit from a moon penguin', 'A little blood and tissue leaving the uterus', 'A new dance move'], correct: 1 },
    { q: 'Are everyone’s cycles exactly the same?', a: ['Yes, like matching socks', 'No, cycles can vary from person to person', 'Only on Tuesdays'], correct: 1 },
    { q: 'What can you do if your flow is heavier than usual?', a: ['A tiny umbrella', 'Layer your pads for extra coverage', 'A slice of pizza'], correct: 1 },
    { q: 'Can you move and play while on your period?', a: ['Yes, if you feel up to it', 'Only while wearing a cape', 'No, the moon says no'], correct: 0 },
    { q: 'What might feel soothing for period cramps?', a: ['A warm heating pad used safely', 'A frozen shoe', 'A tap-dancing broccoli'], correct: 0 },
    { q: 'Who can you talk to about a period question?', a: ['A trusted adult or health professional', 'Only a secret squirrel', 'Nobody, ever'], correct: 0 },
    { q: 'When do people start their first period?', a: ['Everyone starts on the same birthday', 'It varies from person to person', 'Whenever a unicorn sneezes'], correct: 1 },
    { q: 'What should you do if period pain feels severe or worrying?', a: ['Ask a trusted adult or health professional for help', 'Ask your socks for advice', 'Challenge a potato to a race'], correct: 0 },
    { q: 'How often should you change a sanitary pad?', a: ['Once a week', 'Generally every 4-6 hours, or sooner if it becomes full.', 'Only when you remember'], correct: 1 },
    { q: 'Periods stop when you sleep.', a: ['True', 'False! Your period continues while you sleep.', 'Only if you stay awake all night'], correct: 1 },
    { q: 'Do you have to tell your friends when you get your period?', a: ["No. You don't have to. Your period is personal, and you decide who you share that information with.", 'Yes, every friend must know right away', 'Only your best friend gets to decide'], correct: 0 },
    { q: 'What should you do if your period starts at school?', a: ["Don't panic. Visit the school nurse or ask a trusted adult for a pad and help if you are unprepared.", 'Hide in the bathroom all day', 'Wait quietly and hope someone notices'], correct: 0 },
    { q: 'Is it okay to feel scared when you get your first period?', a: ["Absolutely! It's a new experience, and it's okay to have questions.", 'Only if the moon is full', 'Ask a nervous potato'], correct: 0 },
    { q: 'What if you get your period while wearing white pants?', a: ['Take a breath, tie a jacket around your waist if needed, and find a trusted person who can help.', 'Turn your pants into a flag', 'Hide in a cloud of glitter'], correct: 0 },
    { q: 'Should you feel embarrassed about buying period products?', a: ['Never. Taking care of yourself is nothing to hide.', 'Hide behind a shopping cart', 'Ask a dragon to shop'], correct: 0 },
    { q: 'What should every girl keep in her backpack?', a: ['A small period pouch with pads, clean underwear, wipes, and a disposal bag.', 'A tiny marching band', 'A teapot for a penguin'], correct: 0 },
    { q: 'What should you do if you run out of pads at a sleepover?', a: ["Ask your host, a trusted adult, or another girl for help. There's no shame in it.", 'Ask a pillow for advice', 'Build a blanket fort'], correct: 0 },
    { q: "Is it okay to cancel plans because you aren't feeling up to them?", a: ["Yes! You can listen to your body and communicate how you're feeling.", 'Ask a squirrel to vote', 'Cancel with a kazoo'], correct: 0 },
    { q: 'What should you do if period discomfort interferes with school or everyday activities?', a: ["Tell a trusted adult. You don't have to push through severe discomfort.", 'Ask your backpack to take notes', 'Wait for a marching band'], correct: 0 },
    { q: 'What if a boy makes a joke about your period?', a: ["You don't owe him an explanation. You can calmly tell him it's not something to make fun of.", 'Ask a frog to explain it', 'Tell a banana joke'], correct: 0 },
    { q: "Is it okay to ask questions about periods even if you think they're silly?", a: ["Yes! No question is too silly when you're learning about yourself.", 'Wear a funny hat first', 'Only shoelaces may ask'], correct: 0 },
    { q: 'What does being a Period Sis mean?', a: ['Supporting yourself and other girls with kindness, confidence, and understanding.', 'Captain of a moon ship', 'Collecting rubber ducks'], correct: 0 },
    { q: 'Should you make fun of another girl for having a period accident?', a: ['Never. Show kindness and help her feel comfortable.', 'Start a silly dance contest', 'Ask a rubber duck to judge'], correct: 0 }
  ];

  const style = document.createElement('style');
  style.textContent = `
    #sisSpinGame{position:relative;overflow:hidden;margin:20px 0;padding:20px;border:2px solid #efc5d5;border-radius:24px;background:linear-gradient(145deg,#fffafd,#fff0f6 70%,#fff9fc);box-shadow:0 10px 24px rgba(125,65,99,.12);color:#4d3044}
    #sisSpinGame h2{margin:0 0 6px;font-size:1.4rem;color:#723c5c} #sisSpinGame p{margin:9px 0}
    #sisSpinGame .spin-stage{display:flex;align-items:center;justify-content:center;gap:22px;flex-wrap:wrap;padding:12px 0}
    #sisSpinGame .spin-avatar{width:116px;min-height:180px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 8px 7px rgba(105,65,91,.16))}
    #sisSpinGame .spin-avatar svg{width:112px!important;height:180px!important;max-width:100%}
    #sisSpinGame .wheel-wrap{position:relative;width:224px;height:224px;margin:16px auto 24px;filter:drop-shadow(0 12px 10px rgba(90,47,77,.24))}
    #sisSpinGame .wheel{position:relative;width:100%;height:100%;border:8px solid #9d4c78;border-radius:50%;box-sizing:border-box;overflow:hidden;background-color:#fff8fc;box-shadow:inset 0 4px 7px rgba(255,255,255,.95),inset 0 -8px 12px rgba(91,42,73,.2),0 3px 0 #743655;transition:transform 2.45s cubic-bezier(.12,.75,.18,1)}
    #sisSpinGame .wheel::before{content:'';position:absolute;inset:7px;border:2px solid rgba(255,255,255,.83);border-radius:50%;box-shadow:inset 0 0 0 1px rgba(123,58,91,.16);pointer-events:none;z-index:1}
    #sisSpinGame .wheel::after{content:'';position:absolute;left:9%;top:7%;width:43%;height:23%;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,0));transform:rotate(-27deg);filter:blur(2px);pointer-events:none;z-index:1}
    #sisSpinGame .wheel span{position:absolute;left:50%;top:50%;z-index:2;display:flex;align-items:center;justify-content:center;width:22px;height:22px;border:1px solid rgba(255,255,255,.9);border-radius:50%;background:rgba(255,255,255,.78);box-shadow:0 1px 4px rgba(79,39,64,.2);font-weight:900;font-size:10px;line-height:1;color:#673b58}
    #sisSpinGame .wheel-hub{position:absolute;z-index:4;left:50%;top:50%;width:48px;height:48px;display:grid;place-items:center;transform:translate(-50%,-50%);border:0;border-radius:50%;background:#f4b1cf;box-shadow:0 3px 8px rgba(63,28,55,.28)}
    #sisSpinGame .wheel-pointer{position:absolute;left:50%;top:-7px;transform:translateX(-50%);z-index:6;width:0;height:0;border-left:15px solid transparent;border-right:15px solid transparent;border-top:31px solid #b84f82;filter:drop-shadow(0 3px 2px rgba(72,35,59,.38))}
    #sisSpinGame button{font:inherit;cursor:pointer;border:0;border-radius:13px;padding:11px 15px;background:#a84f7c;color:#fff;font-weight:700;box-shadow:0 3px 0 #783856;transition:transform .12s ease,background .12s ease}
    #sisSpinGame button:hover{background:#81355d;transform:translateY(-1px)} #sisSpinGame button:focus-visible{outline:3px solid #f1a8ca;outline-offset:3px} #sisSpinGame button:disabled{opacity:.72;cursor:default;transform:none}
    #sisSpinGame .spin-go{display:block;margin:0 auto} #sisSpinGame .spin-answers{display:flex;flex-direction:column;align-items:stretch;gap:8px;max-width:520px;margin:10px auto}
    #sisSpinGame .spin-answers button{background:#fff;color:#643d57;border:1px solid #edc6d8;box-shadow:0 2px 0 #e4b5cb;text-align:left}
    #sisSpinGame .spin-answers button:hover{background:#ffe8f2} #sisSpinGame .spin-answers button:disabled{opacity:.78}
    #sisSpinGame .spin-question{font-weight:800;text-align:center;color:#63364f;font-size:1.1rem;min-height:1.5em}
    #sisSpinGame .spin-message{min-height:1.5em;text-align:center;font-weight:700;color:#744361}
    #sisSpinGame .spin-progress,#sisSpinGame .spin-stickers{text-align:center;color:#704762;font-size:.95rem}
    #sisSpinGame .spin-sticker-panel{margin-top:10px;padding:8px 12px;border-radius:14px;background:rgba(255,255,255,.68);border:1px solid #f0d2df}
    #sisSpinGame .spin-wiggle{animation:sis-wiggle .5s ease-in-out} @keyframes sis-wiggle{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-7px) rotate(-4deg)}75%{transform:translateX(7px) rotate(4deg)}}
    
    
    #sisSpinGame .sticker-pop{position:absolute;left:50%;top:46%;z-index:9;transform:translate(-50%,-50%);padding:10px 16px;border-radius:18px;background:#fff;color:#81355d;border:2px solid #f2c2d7;box-shadow:0 5px 18px rgba(92,38,70,.24);font-weight:900;animation:sis-pop 1.7s ease forwards;white-space:nowrap}
    @keyframes sis-pop{0%{opacity:0;scale:.65}15%,75%{opacity:1;scale:1.05}100%{opacity:0;scale:.95}}
    @media(max-width:600px){#sisSpinGame .spin-stage{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);align-items:center;gap:clamp(8px,3vw,14px);width:100%;max-width:390px;margin:0 auto}#sisSpinGame .spin-avatar{width:100%;min-width:0;min-height:0}#sisSpinGame .spin-avatar svg{width:100%!important;height:auto!important;max-width:112px;max-height:180px}#sisSpinGame .wheel-wrap{width:min(100%,224px);height:auto;aspect-ratio:1;margin:12px auto 18px}}
    @media(prefers-reduced-motion:reduce){#sisSpinGame .wheel{transition:none}#sisSpinGame .spin-wiggle,#sisSpinGame .sticker-pop{animation:none}}
  `;
  document.head.appendChild(style);

  const game = document.createElement('section');
  game.id = 'sisSpinGame';
  game.setAttribute('aria-label','Sis Spin game');
  game.innerHTML = '<h2> Sis Spin!</h2><p>Spin with your Sis, answer a question, and collect stickers!</p><div class="spin-stage"><div class="spin-avatar" aria-label="Your Sis"></div><div class="wheel-wrap"><div class="wheel" aria-hidden="true"></div><div class="wheel-hub" aria-hidden="true"></div><div class="wheel-pointer" aria-hidden="true"></div></div></div><button class="spin-go" type="button">Spin!</button><p class="spin-question" aria-live="polite">Ready when you are!</p><div class="spin-answers"></div><p class="spin-message" role="status" aria-live="polite"></p><div class="spin-sticker-panel"><p class="spin-progress" role="status" aria-live="polite"></p><p><strong>Sticker collection</strong></p><p class="spin-stickers" aria-live="polite"></p></div>';
  box.appendChild(game);

  const wheel = game.querySelector('.wheel');
  const avatar = game.querySelector('.spin-avatar');
  const go = game.querySelector('.spin-go');
  const question = game.querySelector('.spin-question');
  const answers = game.querySelector('.spin-answers');
  const message = game.querySelector('.spin-message');
  const stickers = game.querySelector('.spin-stickers');
  const progress = game.querySelector('.spin-progress');
  const lifetimeKey = 'periodSisSpinStickersV1';
  const dailyKey = 'periodSisSpinDailyProgressV1';
  const weeklyKey = 'periodSisSpinWeeklyCollectionV1';
  const rotationKey = 'sisSpinWeeklyQuestionRotationV1';
  const lastKey = 'sisSpinLastQuestionV1';
  const now = new Date();
  const dayStamp = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const weekStart = new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const dayOfWeek = weekStart.getDay() || 7;
  weekStart.setDate(weekStart.getDate()-dayOfWeek+1);
  const weekStamp = `${weekStart.getFullYear()}-${String(weekStart.getMonth()+1).padStart(2,'0')}-${String(weekStart.getDate()).padStart(2,'0')}`;
  let lifetimeCount = 0, dailyCount = 0, dailyAwarded = false, weeklyCount = 0, rotation = 0;
  try {
    lifetimeCount = Math.max(0,Math.floor(Number(localStorage.getItem(lifetimeKey))||0));
    const savedDay = JSON.parse(localStorage.getItem(dailyKey)||'null');
    if (savedDay && savedDay.date === dayStamp) { dailyCount = Math.min(10,Math.max(0,Number(savedDay.count)||0)); dailyAwarded = !!savedDay.awarded; }
    const savedWeek = JSON.parse(localStorage.getItem(weeklyKey)||'null');
    if (savedWeek && savedWeek.week === weekStamp) weeklyCount = Math.max(0,Number(savedWeek.count)||0);
  } catch (_) {}
  const refreshProgress = () => { progress.textContent = `${dailyCount} of 10 today`; };
  const stickerDesigns=[{kind:'sis',fill:'#e9d9f4',ink:'#57356f',poses:['wave']},{kind:'flower',name:'daisy',petals:8,fill:'#ffd6e7',ink:'#a74472'},{kind:'flower',name:'rose',petals:12,fill:'#f3b8ce',ink:'#a5335f'},{kind:'flower',name:'tulip',petals:6,fill:'#f7c8d7',ink:'#9f4265'},{kind:'flower',name:'sunflower',petals:10,fill:'#ffe49b',ink:'#98702a'},{kind:'flower',name:'cherry blossom',petals:5,fill:'#ffd5e5',ink:'#a64f79'},{kind:'flower',name:'lily',petals:7,fill:'#e9ddff',ink:'#66518d'},{kind:'flower',name:'poppy',petals:9,fill:'#ffb9bd',ink:'#9b3e55'},{kind:'flower',name:'bluebell',petals:11,fill:'#cbdcff',ink:'#4e6394'},{kind:'flower',name:'hibiscus',petals:13,fill:'#ffc4dc',ink:'#963e69'},{kind:'flower',name:'lotus',petals:14,fill:'#f7c7e9',ink:'#995184'},{kind:'flower',name:'dandelion',petals:15,fill:'#fff0a8',ink:'#92732b'},{kind:'flower',name:'peony',petals:16,fill:'#f4c5d9',ink:'#9b4b6b'},{kind:'heart',fill:'#f6c6dc',ink:'#a12758'},{kind:'crown',fill:'#f6d8a9',ink:'#77511d'},{kind:'shield',fill:'#bfe4d2',ink:'#28614f'},{kind:'flower',name:'violet',petals:17,fill:'#d9c8f5',ink:'#63508a'},{kind:'flower',name:'cosmos',petals:18,fill:'#f6c4cf',ink:'#99506a'},{kind:'flower',name:'camellia',petals:19,fill:'#f8d3d9',ink:'#99505a'},{kind:'flower',name:'marigold',petals:20,fill:'#ffd5a1',ink:'#9b6130'},{kind:'flower',name:'snapdragon',petals:21,fill:'#f6c6e4',ink:'#853a67'},{kind:'flower',name:'gardenia',petals:22,fill:'#fff0d8',ink:'#95725b'},{kind:'flower',name:'zinnia',petals:23,fill:'#f4a7b9',ink:'#8f344f'},{kind:'flower',name:'magnolia',petals:24,fill:'#ead3f6',ink:'#6d4b83'},{kind:'flower',name:'anemone',petals:25,fill:'#bfdcf4',ink:'#3e6289'},{kind:'flower',name:'freesia',petals:26,fill:'#f9e89a',ink:'#8c7127'},{kind:'flower',name:'lavender',petals:27,fill:'#d7c8f4',ink:'#645080'},{kind:'flower',name:'iris',petals:28,fill:'#b7b8ed',ink:'#51457d'},{kind:'flower',name:'pansy',petals:29,fill:'#e9b9e1',ink:'#7b3e74'},{kind:'flower',name:'daffodil',petals:30,fill:'#ffe08a',ink:'#927022'},{kind:'flower',name:'calendula',petals:31,fill:'#ffbd83',ink:'#9a5727'},{kind:'flower',name:'geranium',petals:32,fill:'#efa1a7',ink:'#8a3944'},{kind:'flower',name:'primrose',petals:33,fill:'#ffefad',ink:'#86732f'},{kind:'flower',name:'orchid',petals:34,fill:'#dcbbe9',ink:'#704677'},{kind:'flower',name:'azalea',petals:35,fill:'#f5b3cf',ink:'#923c67'},{kind:'flower',name:'sweet pea',petals:36,fill:'#bfe6d5',ink:'#3e7660'}]; const stickerIcons=(count)=>Array.from({length:count},(_,i)=>{const d=stickerDesigns[i]||{kind:'flower',name:`flower ${i+1}`,petals:5+i,fill:['#ffd6e7','#f3b8ce','#ffe49b','#cbdcff','#d9c8f5','#f7c7e9','#ffd5a1','#f4c5d9','#c4efdf','#f8d3d9','#f4a7b9','#dcbbe9'][i%12],ink:['#a74472','#a5335f','#98702a','#4e6394','#63508a','#995184','#9b6130','#9b4b6b','#3f765d','#99505a','#8f344f','#704677'][i%12]};const pose=d.kind==='sis'?d.poses[Math.floor(i/stickerDesigns.length)%d.poses.length]:'';const source=document.querySelector('#avatar svg');let avatarArt='';if(d.kind==='sis'&&source){const copy=source.cloneNode(true);copy.setAttribute('x','14');copy.setAttribute('y',pose==='jump'?'11':'14');copy.setAttribute('width','36');copy.setAttribute('height','42');if(pose==='jump')copy.setAttribute('transform','rotate(-7 32 32)');avatarArt=copy.outerHTML;}const id='puffy'+i;const defs='<defs><linearGradient id="'+id+'g" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".28" stop-color="'+d.fill+'"/><stop offset="1" stop-color="'+d.ink+'" stop-opacity=".45"/></linearGradient><filter id="'+id+'s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="2" stdDeviation="1.5" flood-color="'+d.ink+'" flood-opacity=".4"/></filter></defs>';let art='';if(d.kind==='heart'){const p='M32 53 10 31C-2 17 17 4 32 19 47 4 66 17 54 31Z';art='<path d="'+p+'" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round" filter="url(#'+id+'s)"/><path d="'+p+'" fill="url(#'+id+'g)" stroke="'+d.ink+'" stroke-width="2.2"/><path d="M16 25Q18 15 27 17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>';}else if(d.kind==='flower'){let petals='';for(let n=0;n<(d.petals||8);n++){const a=n*360/(d.petals||8);petals+='<ellipse cx="32" cy="16" rx="8" ry="13" transform="rotate('+a+' 32 32)" fill="#fff" stroke="#fff" stroke-width="7"/><ellipse cx="32" cy="16" rx="8" ry="13" transform="rotate('+a+' 32 32)" fill="url(#'+id+'g)" stroke="'+d.ink+'" stroke-width="1.6"/>';}art=petals+'<circle cx="32" cy="32" r="10" fill="#fff" stroke="#fff" stroke-width="6"/><circle cx="32" cy="32" r="9" fill="#ffe9a8" stroke="'+d.ink+'" stroke-width="2"/><ellipse cx="29" cy="27" rx="4" ry="2" fill="#fff" opacity=".8"/>';}else if(d.kind==='crown'){const p='M10 48 7 19 22 30 32 10 42 30 57 19 54 48Z';art='<path d="'+p+'" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round" filter="url(#'+id+'s)"/><path d="'+p+'" fill="url(#'+id+'g)" stroke="'+d.ink+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 51H54" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M10 51H54" stroke="'+d.ink+'" stroke-width="3" stroke-linecap="round"/><path d="M17 41Q30 45 48 41" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>';}else if(d.kind==='shield'){const p='M32 6 55 15V31Q53 47 32 58 11 47 9 31V15Z';art='<path d="'+p+'" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round" filter="url(#'+id+'s)"/><path d="'+p+'" fill="url(#'+id+'g)" stroke="'+d.ink+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M18 21Q32 13 46 21" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="m22 32 7 7 14-15" fill="none" stroke="'+d.ink+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';}else{const poses={wave:'M21 31Q13 24 13 17Q13 12 17 10M17 16 12 12M17 16 19 10',cheer:'M21 31Q13 24 13 14M43 31Q51 24 51 14M13 17 8 11M51 17 56 11',peace:'M42 32Q51 29 52 21L50 11M52 21 57 11',hip:'M42 33Q51 35 51 42Q50 48 43 47',jump:'M21 31Q13 22 13 13M43 31Q51 22 51 13M13 17 8 11M51 17 56 11M24 50 17 57M40 50 47 57'};const gesture=poses[pose]||poses.wave;art='<circle cx="32" cy="32" r="26" fill="#fff" stroke="#fff" stroke-width="6" filter="url(#'+id+'s)"/><circle cx="32" cy="32" r="24" fill="url(#'+id+'g)" stroke="'+d.ink+'" stroke-width="2"/><path d="'+gesture+'" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="'+gesture+'" fill="none" stroke="'+d.ink+'" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>'+avatarArt+'<path d="'+gesture+'" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="'+gesture+'" fill="none" stroke="'+d.ink+'" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 14Q25 8 34 10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>';}const svg='<svg viewBox="0 0 64 64" width="54" height="54" role="img" aria-label="'+(d.kind==='sis'?'Sis '+pose+' pose':d.kind)+' puffy sticker" style="overflow:visible;filter:drop-shadow(0 3px 2px #6d456044)">'+defs+art+'</svg>';return '<span title="'+d.kind+(pose?' '+pose:'')+' puffy sticker" style="display:inline-flex;align-items:center;justify-content:center;width:58px;height:58px;margin:2px;vertical-align:middle">'+svg+'</span>';}).join(''); const refreshStickers = () => { stickers.innerHTML='<div style="padding:8px;border:2px dashed #e8a7ce;border-radius:12px;background:#fff7fb;margin:6px 0"><strong>This week · '+weeklyCount+'</strong><div aria-label="This week earned stickers">'+(weeklyCount?stickerIcons(weeklyCount):'—')+(weeklyCount>stickerDesigns.length?' +'+(weeklyCount-stickerDesigns.length):'')+'</div></div><div style="padding:8px;border:2px dashed #e8a7ce;border-radius:12px;background:#fff7fb;margin:6px 0"><strong>Lifetime · '+lifetimeCount+'</strong><div aria-label="Lifetime earned stickers">'+(lifetimeCount?stickerIcons(lifetimeCount):'—')+(lifetimeCount>stickerDesigns.length?' +'+(lifetimeCount-stickerDesigns.length):'')+'</div></div>'; };
  refreshProgress(); refreshStickers();

  const refreshAvatar = () => {
    const source = document.querySelector('#avatar svg');
    if (source) { const clone = source.cloneNode(true); clone.setAttribute('aria-label','Your custom Sis'); avatar.replaceChildren(clone); }
    else avatar.textContent = 'Your Sis is getting ready!';
  };
  refreshAvatar();

  const shuffle = list => { for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];} return list; };
  const validUnique = (list,max) => Array.isArray(list) ? list.filter((n,i)=>Number.isInteger(n)&&n>=0&&n<max&&list.indexOf(n)===i) : [];
  const allIndices = questions.map((_,i)=>i);
  let weekSet=[], weekDeck=[], reserve=[];
  try {
    const saved=JSON.parse(localStorage.getItem(rotationKey)||'null');
    if(saved && saved.week===weekStamp && validUnique(saved.set,questions.length).length===10){
      weekSet=validUnique(saved.set,questions.length);
      weekDeck=validUnique(saved.deck,10);
      reserve=validUnique(saved.reserve,questions.length).filter(i=>!weekSet.includes(i));
    } else {
      reserve=saved ? validUnique(saved.reserve,questions.length) : shuffle([...allIndices]);
      if(reserve.length<10){
        const avoid=saved ? validUnique(saved.set,questions.length) : [];
        reserve=reserve.concat(shuffle(allIndices.filter(i=>!reserve.includes(i)&&!avoid.includes(i))));
      }
      weekSet=reserve.splice(0,10);
      weekDeck=shuffle(weekSet.map((_,i)=>i));
      localStorage.setItem(rotationKey,JSON.stringify({week:weekStamp,set:weekSet,deck:weekDeck,reserve}));
    }
  } catch (_) {
    reserve=shuffle([...allIndices]); weekSet=reserve.splice(0,10); weekDeck=shuffle(weekSet.map((_,i)=>i));
  }
  if(weekSet.length!==10){reserve=shuffle([...allIndices]);weekSet=reserve.splice(0,10);weekDeck=shuffle(weekSet.map((_,i)=>i));}
  const saveRotation=()=>{try{localStorage.setItem(rotationKey,JSON.stringify({week:weekStamp,set:weekSet,deck:weekDeck,reserve}));}catch(_){}};

  const palette = ['#f6c6dc','#f6d8a9','#bfe4d2','#b9d7f5','#e0c5ef','#f8d1c5','#c5e2e8','#f4c5c9','#f4d9e7','#d3e9d8'];
  const slice = 360 / 10; const gradientStartAngle = -90; const labelRadius = 64;
  const stops = ['#000 0deg 0.8deg',...Array.from({length:10},(_,i) => `${palette[i%palette.length]} ${i*slice+0.8}deg ${(i+1)*slice-0.8}deg,#000 ${(i+1)*slice-0.8}deg ${(i+1)*slice+0.8}deg`)].join(',');
  wheel.style.background = `radial-gradient(circle at 30% 23%,rgba(255,255,255,.48),transparent 48%),conic-gradient(from -90deg,${stops})`;
  for (let i=0;i<10;i++) {
    const label = document.createElement('span');
    const angle = gradientStartAngle+i*slice+slice/2;
    label.textContent = String(i+1);
    label.style.transform = `translate(-50%,-50%) rotate(${angle}deg) translateY(-${labelRadius}px) rotate(${-angle}deg)`;
    wheel.appendChild(label);
  }

  const confetti=()=>{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(!document.getElementById('sisConfettiStyle')){const css=document.createElement('style');css.id='sisConfettiStyle';css.textContent='.confetti-piece{position:absolute;top:-10px;pointer-events:none;z-index:8;animation:sis-confetti-fall var(--duration) cubic-bezier(.2,.6,.4,1) var(--delay) forwards}@keyframes sis-confetti-fall{to{transform:translate3d(var(--drift),300px,0) rotate(var(--rot));opacity:0}}';document.head.appendChild(css);}const colors=['#f28db6','#f6c85f','#8acfb6','#83bde9','#b99ae2','#ff9c80'];for(let i=0;i<32;i++){const piece=document.createElement('i');piece.className='confetti-piece';piece.setAttribute('aria-hidden','true');const shape=i%4;piece.style.width=(4+Math.random()*7)+'px';piece.style.height=(shape===3?12+Math.random()*10:4+Math.random()*8)+'px';piece.style.backgroundColor=colors[Math.floor(Math.random()*colors.length)];piece.style.borderRadius=shape===2?'50%':shape===3?'6px 2px':'1px';piece.style.left=(Math.random()*100)+'%';piece.style.setProperty('--drift',(Math.random()*130-65)+'px');piece.style.setProperty('--rot',Math.floor(Math.random()*720-360)+'deg');piece.style.setProperty('--duration',(1.1+Math.random()*.8)+'s');piece.style.setProperty('--delay',(Math.random()*.18)+'s');game.appendChild(piece);setTimeout(()=>piece.remove(),2200);}}; const showSticker = () => {
    const pop = document.createElement('div'); pop.className='sticker-pop'; pop.setAttribute('role','status'); pop.textContent='New sticker earned!'; game.appendChild(pop); setTimeout(()=>pop.remove(),1800);
  };
  const nextQuestion = () => {
    if(!weekDeck.length) weekDeck=shuffle(weekSet.map((_,i)=>i));
    let slot=weekDeck.shift();
    let idx=weekSet[slot];
    let last=null; try{last=Number(localStorage.getItem(lastKey));}catch(_){}
    if(weekDeck.length && idx===last){const j=1+Math.floor(Math.random()*(weekDeck.length));[slot,weekDeck[j-1]]=[weekDeck[j-1],slot];idx=weekSet[slot];}
    saveRotation();
    try{localStorage.setItem(lastKey,String(idx));}catch(_){}
    return {slot,idx};
  };

  go.addEventListener('click',()=>{
    refreshAvatar(); go.disabled=true; answers.replaceChildren(); message.textContent=''; question.textContent='Spinning…';
    const draw=nextQuestion(); const item=questions[draw.idx];
    const target=(360-(draw.slot*slice+slice/2)+360)%360;
    rotation += 1800 + ((target-(rotation%360)+360)%360);
    wheel.style.transform=`rotate(${rotation}deg)`;
    const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(()=>{
      question.textContent=`Question ${draw.slot+1} of 10: ${item.q}`;
      item.a.forEach((text,i)=>{
        const button=document.createElement('button'); button.type='button'; button.textContent=text;
        button.addEventListener('click',()=>{
          if(i!==item.correct){
            message.textContent=['Oops! Your Sis did a silly wiggle. Try again!','Boop! Your Sis says, “Not quite!” Try again!','Oops-a-daisy! Your Sis is doing the wiggly dance!'][Math.floor(Math.random()*3)];
            avatar.classList.remove('spin-wiggle'); void avatar.offsetWidth; avatar.classList.add('spin-wiggle'); button.disabled=true;
            return;
          }
          answers.querySelectorAll('button').forEach(b=>{b.disabled=true;});
          if(dailyCount<10) dailyCount=Math.min(10,dailyCount+1);
          let earnsSticker=false;
          if(dailyCount===10&&!dailyAwarded){
            earnsSticker=true; dailyAwarded=true; lifetimeCount+=1; weeklyCount+=1;
            try{localStorage.setItem(lifetimeKey,String(lifetimeCount));localStorage.setItem(weeklyKey,JSON.stringify({week:weekStamp,count:weeklyCount}));}catch(_){}
          }
          try{localStorage.setItem(dailyKey,JSON.stringify({date:dayStamp,count:dailyCount,awarded:dailyAwarded}));}catch(_){}
          refreshProgress();refreshStickers();confetti();
          message.textContent=earnsSticker?`That's 10 today! New sticker earned. Answer: ${item.a[item.correct]}`:`You got it! Answer: ${item.a[item.correct]}`;
          if(earnsSticker)showSticker();
          go.disabled=false;go.textContent='Spin again!';
        });
        answers.appendChild(button);
      });
    },reduced?40:2500);
  });
})();
