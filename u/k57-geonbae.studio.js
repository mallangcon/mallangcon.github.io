window.__SRT={"name": "k57-geonbae.en.srt", "text": "1\n00:00:00,150 --> 00:00:03,250\nQuiz time! What does this mean?\n\n2\n00:00:03,350 --> 00:00:04,464\n건배\n(geon-bae)\n\n3\n00:00:04,564 --> 00:00:10,076\nPick one. Three. Two. One.\n\n4\n00:00:10,176 --> 00:00:14,116\nThe answer is B. Cheers!\n\n5\n00:00:14,216 --> 00:00:16,440\n건… 배\n(geon… bae)\n\n6\n00:00:16,540 --> 00:00:22,838\nLocal tip. With elders, turn your head away to drink. It shows respect.\n\n7\n00:00:22,938 --> 00:00:30,174\nFollow mallangcon_korean. One phrase a day, before your trip.\n"};
window.__T={"es": {"title": "Quiz de coreano: ¿qué significa 건배? 🇰🇷 #shorts", "description": "건배 (geon-bae)\nA. ¡Adiós!  B. ¡Salud!  C. ¡Perdón!\n¡Comenta A, B o C antes de la respuesta! 👇\n\n🧩 건 = seco · 배 = copa\n💡 Consejo local: Con personas mayores, gira la cabeza al beber. Es señal de respeto.\n\nSíguenos en @mallangcon_korean: una frase en coreano al día.\n\n#aprendercoreano #coreano #viajeacorea #corea #seul #shorts #learnkorean"}, "id": {"title": "Kuis bahasa Korea: apa arti 건배? 🇰🇷 #shorts", "description": "건배 (geon-bae)\nA. Dadah!  B. Bersulang!  C. Maaf!\nTulis A, B, atau C di komentar sebelum jawabannya keluar 👇\n\n🧩 건 = kering · 배 = gelas\n💡 Tips lokal: Dengan orang yang lebih tua, palingkan wajah saat minum. Tanda hormat.\n\nFollow @mallangcon_korean: satu frasa Korea setiap hari.\n\n#belajarbahasakorea #bahasakorea #liburankekorea #korea #seoul #shorts #learnkorean"}, "ja": {"title": "韓国語クイズ: 건배 の意味は？🇰🇷 #shorts", "description": "건배 (geon-bae)\nA. さようなら！  B. 乾杯！  C. ごめんなさい！\n答えが出る前に A・B・C でコメントしてね 👇\n\n🧩 건 = 乾 · 배 = 杯\n💡 ローカルの豆知識: 目上の人と飲むときは顔をそむけて飲むのが礼儀です。\n\n@mallangcon_korean をフォロー！毎日ひとつ韓国語フレーズ。\n\n#韓国語 #韓国語勉強 #韓国旅行 #ソウル旅行 #韓国 #shorts #learnkorean"}, "pt-BR": {"title": "Quiz de coreano: o que significa 건배? 🇰🇷 #shorts", "description": "건배 (geon-bae)\nA. Tchau!  B. Saúde!  C. Desculpa!\nComente A, B ou C antes da revelação 👇\n\n🧩 건 = seco · 배 = copo\n💡 Dica local: Com pessoas mais velhas, vire o rosto ao beber. É sinal de respeito.\n\nSiga @mallangcon_korean: uma frase em coreano por dia.\n\n#aprendercoreano #coreano #viagemcoreia #coreia #seul #shorts #learnkorean"}};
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
