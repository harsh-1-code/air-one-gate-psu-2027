"use strict";
const el=id=>document.getElementById(id),esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nums=sections.map((_,i)=>[...new Set(papers.filter(p=>p[0]===i).flatMap(p=>p[3]))]);
const fmt=n=>n.toLocaleString('en-IN'),size=40,key="air-one-go-stars-v1";
let section=1,paper=-1,page=0,only=false,stars=new Set();
try{stars=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
const href=(s,p=-1)=>'?section='+s+(p>=0?'&paper='+p:'');
function update(){
 let total=paper<0?nums[section]:papers[paper][3],terms=el('query').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
 let list=total.filter(i=>(!only||stars.has(questions[i][0]))&&terms.every(t=>(questions[i][1]+' '+questions[i][2]).toLowerCase().includes(t)));
 let pages=Math.max(1,Math.ceil(list.length/size));page=Math.min(page,pages-1);
 el('count').textContent=fmt(list.length)+' discussions';el('saved').textContent=only?'★ Saved only':'☆ Saved';el('saved').setAttribute('aria-pressed',only);
 el('results').innerHTML=list.slice(page*size,(page+1)*size).map(i=>{let [url,title,tags]=questions[i],saved=stars.has(url);return '<article class="result"><button class="star" aria-label="Bookmark '+esc(title)+'" aria-pressed="'+saved+'" onclick="toggle('+i+')">'+(saved?'★':'☆')+'</button><a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(title)+' ↗<small>'+esc(tags)+'</small></a></article>'}).join('')||'<p class="lab-empty">'+(!total.length?'Is paper ke liye source par questions nahi mile.':'Koi matching question nahi mila. Search ya Saved filter badlo.')+'</p>';
 el('page').textContent='Page '+(page+1)+' / '+pages;
 el('bottom').innerHTML='<button class="btn secondary" onclick="move(-1)" '+(!page?'disabled':'')+'>← Previous</button><small>'+el('page').textContent+'</small><button class="btn primary" onclick="move(1)" '+(page+1>=pages?'disabled':'')+'>Next →</button>';
}
function move(n){page+=n;update();el('count').scrollIntoView({block:'center'})}
function toggle(i){let u=questions[i][0];if(stars.has(u))stars.delete(u);else stars.add(u);try{localStorage.setItem(key,JSON.stringify([...stars]))}catch{alert('Bookmarks sirf current tab mein available hain.')}update()}
function load(){
 let p=new URLSearchParams(location.search);section=sections[Number(p.get('section')??1)]?Number(p.get('section')??1):1;
 paper=Number(p.get('paper')??-1);if(papers[paper]?.[0]!==section)paper=-1;
 el('sections').innerHTML=sections.map((s,i)=>'<a class="lab-link '+(section===i?'active':'')+'" href="'+href(i)+'">'+esc(s)+'<span>'+fmt(nums[i].length)+'</span></a>').join('');
 el('mobile').innerHTML=sections.map((s,i)=>'<option value="'+i+'" '+(section===i?'selected':'')+'>'+esc(s)+'</option>').join('');
 el('meta').textContent=sections.length+' sections · '+papers.length+' paper entries · '+fmt(questions.length)+' unique discussions';
 el('heading').textContent=sections[section]+' PYQs';
 let choices=papers.map((v,i)=>[v,i]).filter(([v])=>v[0]===section);
 el('paper').innerHTML='<option value="-1">All papers</option>'+choices.map(([[,name,,ids],i])=>'<option value="'+i+'" '+(i===paper?'selected':'')+'>'+esc(name)+' · '+ids.length+'</option>').join('');
 el('years').innerHTML=choices.map(([[,name,,ids],i])=>'<a class="'+(i===paper?'chosen':'')+'" href="'+href(section,i)+'">'+esc(name)+(ids.length?'':' · unavailable')+'</a>').join('');
 el('links').innerHTML=(paper>=0?'<a target="_blank" rel="noopener" href="'+esc(papers[paper][2])+'">GATE Overflow · '+esc(papers[paper][1])+' ↗</a>':'')+(section===0?' <a class="btn secondary" href="https://gateoverflow.in/topic-exams" target="_blank" rel="noopener">Topic-wise tests ↗</a>':'');
 page=0;update()
}
el('paper').onchange=e=>{history.pushState({},'',href(section,Number(e.target.value)));load()};
el('mobile').onchange=e=>location.href=href(Number(e.target.value));
el('query').oninput=()=>{page=0;update()};el('saved').onclick=()=>{only=!only;page=0;update()};window.onpopstate=load;load();
