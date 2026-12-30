window.__SRT={"name": "k61-gachigayo.en.srt", "text": "1\n00:00:00,150 --> 00:00:04,138\nMaking friends in Korea? Say this.\n\n2\n00:00:04,238 --> 00:00:05,808\n같이 가요\n(ga-chi ga-yo)\n\n3\n00:00:05,908 --> 00:00:09,206\nIt means, let's go together.\n\n4\n00:00:09,306 --> 00:00:11,707\n같이… 가요\n(ga-chi… ga-yo)\n\n5\n00:00:11,807 --> 00:00:15,387\nYour turn. Say it with me.\n\n6\n00:00:15,487 --> 00:00:17,057\n같이 가요\n(ga-chi ga-yo)\n\n7\n00:00:17,157 --> 00:00:24,723\nLocal tip. Say it with a rising tone, 같이 가요? Now it's an invitation.\n\n8\n00:00:24,823 --> 00:00:31,891\nFollow mallangcon_korean. One phrase a day, before your trip.\n"};
window.__T={"es": {"title": "Cómo decir 'Vamos juntos' en coreano 🇰🇷 같이 가요 #shorts", "description": "같이 가요 (ga-chi ga-yo) = Vamos juntos.\n\n🧩 같이 = juntos · 가요 = vamos\n💡 Consejo local: Con tono de pregunta (같이 가요?) significa «¿vamos juntos?».\n\nSíguenos en @mallangcon_korean: una frase en coreano al día.\n\n#aprendercoreano #coreano #viajeacorea #corea #seul #shorts #learnkorean"}, "id": {"title": "Cara bilang 'Ayo pergi bareng' dalam bahasa Korea 🇰🇷 같이 가요 #shorts", "description": "같이 가요 (ga-chi ga-yo) = Ayo pergi bareng.\n\n🧩 같이 = bersama · 가요 = ayo pergi\n💡 Tips lokal: Dengan nada bertanya (같이 가요?) artinya \"Mau pergi bareng?\"\n\nFollow @mallangcon_korean: satu frasa Korea setiap hari.\n\n#belajarbahasakorea #bahasakorea #liburankekorea #korea #seoul #shorts #learnkorean"}, "ja": {"title": "韓国語で「一緒に行きましょう」は？🇰🇷 같이 가요 #shorts", "description": "같이 가요 (ga-chi ga-yo) = 一緒に行きましょう。\n\n🧩 같이 = 一緒に · 가요 = 行きましょう\n💡 ローカルの豆知識: 語尾を上げて「같이 가요?」と言うと「一緒に行きませんか？」になります。\n\n@mallangcon_korean をフォロー！毎日ひとつ韓国語フレーズ。\n\n#韓国語 #韓国語勉強 #韓国旅行 #ソウル旅行 #韓国 #shorts #learnkorean"}, "pt-BR": {"title": "Como dizer 'Vamos juntos' em coreano 🇰🇷 같이 가요 #shorts", "description": "같이 가요 (ga-chi ga-yo) = Vamos juntos.\n\n🧩 같이 = juntos · 가요 = vamos\n💡 Dica local: Com tom de pergunta (같이 가요?) quer dizer «vamos juntos?».\n\nSiga @mallangcon_korean: uma frase em coreano por dia.\n\n#aprendercoreano #coreano #viagemcoreia #coreia #seul #shorts #learnkorean"}};
window.__LANGS={"es": "스페인어", "id": "인도네시아어", "ja": "일본어", "pt-BR": "포르투갈어(브라질)"};

(function(){
function all(root,sel,acc=[]){root.querySelectorAll('*').forEach(e=>{if(e.matches(sel))acc.push(e);if(e.shadowRoot)all(e.shadowRoot,sel,acc)});return acc}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// 1) '파일 업로드' 때 파일 선택창 대신 __SRT 를 넣는다
if(!window.__srtHook){const o=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type==='file'&&window.__SRT){const dt=new DataTransfer();dt.items.add(new File([window.__SRT.text],window.__SRT.name,{type:'application/x-subrip'}));this.files=dt.files;this.dispatchEvent(new Event('input',{bubbles:true}));this.dispatchEvent(new Event('change',{bubbles:true}));return}return o.call(this)};window.__srtHook=1}
// 2) 언어 4개 추가
window.__addLangs=async()=>{const r=[];for(const L of Object.values(window.__LANGS)){if(document.querySelector('main').innerText.includes('\n'+L+'\n')){r.push(L+':있음');continue}
 const b=all(document,'button').find(b=>b.innerText.trim()==='언어 추가'&&b.getBoundingClientRect().width>0);b.click();await sleep(800);
 const it=all(document,'tp-yt-paper-item,[role=option]').find(e=>e.innerText.trim()===L&&e.getBoundingClientRect().height>0);
 if(!it){r.push(L+':못찾음');document.body.click();continue}it.click();await sleep(1000);r.push(L+':추가')}return r};
// 3) 번역 창이 열린 상태에서 실행: 창의 언어를 읽어 제목·설명을 채운다
window.__fill=async()=>{await sleep(800);const name=document.body.innerText.match(/번역\(번역자[^\n]*\n+[^\n]*\n+([^\n]+)/)?.[1];
 const code=Object.keys(window.__LANGS).find(c=>window.__LANGS[c]===name);const t=window.__T[code];if(!t)return '언어 못찾음:'+name;
 const tas=all(document,'textarea').filter(e=>!e.disabled&&e.getBoundingClientRect().width>0);const set=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set;
 const ti=tas.find(e=>e.getAttribute('aria-label')==='제목*'),de=tas.find(e=>e.getAttribute('aria-label')==='설명');
 for(const [el,v] of [[ti,t.title],[de,t.description]]){el.focus();set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));el.blur()}
 return [name,ti.value.length,de.value.length]};
return 'ready';})()
