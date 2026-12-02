
(() => {
'use strict';
document.addEventListener('error',function(e){const img=e.target;if(!img.matches||!img.matches('img.advisor-photo'))return;const remote=img.dataset.remote;const fallback=img.dataset.fallback;if(remote&&remote!=='#'){img.dataset.remote='';img.src=remote;}else if(fallback&&fallback!=='#'){img.dataset.fallback='';img.src=fallback;}else{img.hidden=true;img.nextElementSibling.hidden=false;}},true);

const d=window.SITE, cn=document.documentElement.lang==='zh-CN';
const t=(en,zh)=>cn?zh:en;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=s=>{s=String(s||'');return /^(https?:\/\/|mailto:)/i.test(s)||/^(assets\/|files\/)[\w./-]+$/.test(s)?esc(s):'#'};
const a=(url,label)=>url?`<a href="${href(url)}">${esc(label)}</a>`:'';
const icon=(path)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
const link=(url,label,path)=>url?`<a href="${href(url)}">${icon(path)}<span>${esc(label)}</span></a>`:'';
const cap='<path d="M2 9l10-5 10 5-10 5-10-5zM6 11v6c4 3 8 3 12 0v-6"/>';
const chain='<path d="M10 13a4 4 0 006 0l4-4a4 4 0 00-6-6l-2 2M14 11a4 4 0 00-6 0l-4 4a4 4 0 006 6l2-2"/>';
const mail='<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>';
const file='<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/>';
const name=t(d.name,d.nameCN), other=t(d.nameCN,d.name);
const sections=[['about',t('About','关于')],['education',t('Education','教育')],['research',t('Research','研究方向')],['publications',t('Publications','论文')],['projects',t('Projects','项目')],['awards',t('Awards','荣誉')],['contact',t('Contact','联系')]];
document.title=`${name} | ${d.tagline}`;
document.getElementById('header').innerHTML=`<nav class="nav" aria-label="${t('Main navigation','主导航')}"><a class="brand" href="#about">${esc(d.name)} / ${esc(d.tagline)}</a><div class="navlinks">${sections.map(([id,s])=>`<a href="#${id}">${s}</a>`).join('')}<a class="lang" href="${cn?'index.html':'about-cn.html'}">${cn?'English':'中文'}</a></div></nav>`;
const role=[t(d.positionEN,d.positionCN),t(d.affiliationEN,d.affiliationCN)].filter(Boolean);
document.getElementById('sidebar').innerHTML=`<img class="portrait" src="${href(d.portrait)}" alt="${esc(name)}"><div><h2 class="name" style="border:0;padding:0">${esc(name)}</h2><p class="cnname">${esc(other)}</p>${role.map(r=>`<p class="role">${esc(r)}</p>`).join('')}</div><div class="social">${link(d.email?'mailto:'+d.email:'','Email',mail)}${link(d.scholar,'Google Scholar',cap)}${link(d.github,'GitHub',chain)}${link(d.orcid,'ORCID',chain)}${link(d.cv,'CV',file)}</div><hr class="side-rule"><p class="side-note">${t('AI for Science · AI Agents & LLMs · Computer Vision','AI4S · 智能体与大语言模型 · 计算机视觉')}</p>`;
const section=(id,title,html)=>html?`<section id="${id}"><h2>${title}</h2>${html}</section>`:'';
const list=(entries=[])=>entries.map(x=>`<div class="listrow"><strong>${x.url?a(x.url,t(x.en,x.cn)):esc(t(x.en,x.cn))}</strong>${x.date?` <span class="date">${esc(x.date)}</span>`:''}${t(x.detailEN,x.detailCN)?`<div class="small">${esc(t(x.detailEN,x.detailCN))}</div>`:''}</div>`).join('');
const advisorList=(entries=[])=>entries.map(x=>`<div class="advisor-row">${x.photo?`<a class="advisor-photo-link" href="${href(x.photoSource||x.homepage)}" aria-label="${esc(t(x.en,x.cn))}"><img class="advisor-photo" src="${href(x.photoLocal||x.photo)}" data-remote="${href(x.photoLocal?x.photo:x.photoFallback||'')}" data-fallback="${href(x.photoLocal?x.photoFallback||'':'')}" alt="${esc(t(x.en,x.cn))}" loading="lazy" referrerpolicy="no-referrer"><span class="advisor-initials" hidden>${esc(x.en.split(' ').filter(v=>!v.endsWith('.')&&v!=='Researcher').slice(0,2).map(v=>v[0]).join(''))}</span></a>`:''}<div><strong>${a(x.url,t(x.en,x.cn))||esc(t(x.en,x.cn))}</strong><div class="small">${esc(t(x.detailEN,x.detailCN))}</div><div class="paperlinks">${x.homepage&&x.homepage!==x.url?a(x.homepage,t('Homepage','个人主页')):''}${x.source&&x.source!==x.homepage?a(x.source,t('Faculty profile','教师介绍')):''}</div></div></div>`).join('');
const publications=[...d.publications];
const renderPubs=(items)=>{let lastYear=null;return items.map(p=>{
 const head=lastYear===p.year?'':`<div class="year">${esc(p.year)}</div>`;lastYear=p.year;
 const authors=esc(p.authors).replace(/Haoyu Bian(\*)?/g,'<strong>Haoyu Bian$1</strong>');
 return head+`<article class="pub">${p.paper?`<a class="pub-title" href="${href(p.paper)}">${esc(p.title)}</a>`:`<span class="pub-title">${esc(p.title)}</span>`}<p class="authors">${authors}</p><p class="venue">${esc(p.venue)}</p>${p.highlight?`<p class="pub-highlight">${esc(p.highlight)}</p>`:''}${t(p.noteEN,p.noteCN)?`<p class="small">${esc(t(p.noteEN,p.noteCN))}</p>`:''}${p.paper||p.code||p.project||(p.extras||[]).length?`<div class="paperlinks">${a(p.paper,t('Paper','论文'))}${a(p.code,t('Code','代码'))}${a(p.project,t('Challenge','赛事'))}${(p.extras||[]).map(x=>a(x.url,x.label)).join('')}</div>`:""}</article>`;
}).join('');};
const accepted=renderPubs(publications.filter(p=>p.category==='accepted'));
const pubs=renderPubs(publications.filter(p=>p.category==='published'));
const preprints=renderPubs(publications.filter(p=>p.category==='preprint'));
const news=d.news.map(n=>`<div class="news-row"><time class="date" datetime="${esc(n.date)}">${esc(n.date)}</time><div>${esc(t(n.en,n.cn))} ${a(n.url,t('Paper','论文'))}</div></div>`).join('');
document.getElementById('main').innerHTML=`
<section id="about"><p class="eyebrow">${t('Academic Homepage','个人学术主页')}</p><h1>${t('About Me','关于我')}</h1><p class="tagline">${esc(d.tagline)}</p><p class="bio">${esc(t(d.bioEN,d.bioCN))}</p><p class="bio">${t('I welcome academic discussions and research collaboration.','欢迎学术交流与科研合作。')}</p></section>
${section('research',t('Research Interests','研究方向'),`<div class="interest-grid">${d.interests.map(r=>`<div class="interest"><h3>${esc(t(r.en,r.cn))}</h3><p>${esc(t(r.detailEN,r.detailCN))}</p></div>`).join('')}</div>`)}
${section('news',t('News','学术动态'),`<div class="news">${news}</div>`)}
${section('advisors',t('Advisors and Research Mentors','导师与合作指导教师'),advisorList(d.advisors))}
${section('education',t('Education','教育背景'),list(d.education))}
${section('experience',t('Research Experience','科研经历'),list(d.experience))}
${section('accepted',t('Accepted & Forthcoming Papers','录用与待刊论文'),accepted)}
${section('publications',t('Publications','论文成果'),`<p class="small">${t('For more publications, please visit my','更多论文请参阅我的')} ${a(d.scholar,'Google Scholar')}.</p>${pubs}`)}
${section('preprints',t('Preprints','预印本'),preprints)}
${section('projects',t('Projects','实践项目'),list(d.projects))}
${section('awards',t('Honors & Awards','荣誉与奖励'),list(d.awards))}
${section('activities',t('Other Activities','其他经历'),list(d.activities))}
${section('services',t('Academic Service','学术服务'),list(d.services))}
${section('contact',t('Contact','联系方式'),`<p>${t('Interested in discussing research?','欢迎就研究问题开展交流。')} ${d.email?a('mailto:'+d.email,d.email):a(d.scholar,'Google Scholar')}</p>${d.github?`<p>${a(d.github,'GitHub')}</p>`:''}`)}
`;
document.getElementById('footer').textContent=`© ${new Date().getFullYear()} ${d.name} · Powered by GitHub Pages`;
})();
