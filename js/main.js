// ===== AI TOOLS DATA =====
const toolsData = [
  { id:1, name:"ChatGPT-5", category:"Text AI", desc:"Most advanced conversational AI with real-time web access, vision, and autonomous task execution.", rating:4.9, price:"Free/$20/mo", priceType:"freemium", icon:"💬", color:"#10a37f", users:"500M+", integrations:120, url:"https://chat.openai.com" },
  { id:2, name:"Claude 4 Opus", category:"Text AI", desc:"Anthropic's flagship model with 500K context window, superior reasoning and code generation.", rating:4.8, price:"Free/$25/mo", priceType:"freemium", icon:"🧠", color:"#7c3aed", users:"80M+", integrations:85, url:"https://claude.ai" },
  { id:3, name:"Grok-3", category:"Text AI", desc:"xAI's witty conversational model with real-time X integration and multimodal capabilities.", rating:4.6, price:"$8/mo", priceType:"paid", icon:"⚡", color:"#1da1f2", users:"45M+", integrations:40, url:"https://grok.x.ai" },
  { id:4, name:"Midjourney V7", category:"Image Gen", desc:"Photorealistic image generation with 3D rendering, video frames, and style consistency.", rating:4.9, price:"$10/mo", priceType:"paid", icon:"🎨", color:"#ff6b6b", users:"60M+", integrations:35, url:"https://midjourney.com" },
  { id:5, name:"DALL·E 4", category:"Image Gen", desc:"OpenAI's latest image model with perfect text rendering and seamless inpainting.", rating:4.7, price:"Free/$20/mo", priceType:"freemium", icon:"🖼️", color:"#10a37f", users:"90M+", integrations:60, url:"https://openai.com/dall-e" },
  { id:6, name:"Stable Diffusion 4", category:"Image Gen", desc:"Open-source image generation with unmatched customization and local deployment.", rating:4.6, price:"Free", priceType:"free", icon:"🌀", color:"#a855f7", users:"40M+", integrations:200, url:"https://stability.ai" },
  { id:7, name:"Cursor AI", category:"Code", desc:"AI-first code editor with multi-file editing, codebase understanding, and autonomous debugging.", rating:4.8, price:"Free/$20/mo", priceType:"freemium", icon:"⌨️", color:"#00d4ff", users:"15M+", integrations:50, url:"https://cursor.sh" },
  { id:8, name:"GitHub Copilot X", category:"Code", desc:"AI pair programmer with workspace agent, PR reviews, and natural language debugging.", rating:4.7, price:"$10/mo", priceType:"paid", icon:"🤖", color:"#238636", users:"25M+", integrations:90, url:"https://github.com/features/copilot" },
  { id:9, name:"Runway Gen-3 Alpha", category:"Video", desc:"Professional video generation and editing with motion brush, lip sync, and 4K output.", rating:4.7, price:"$12/mo", priceType:"paid", icon:"🎬", color:"#ff006e", users:"8M+", integrations:30, url:"https://runway.ml" },
  { id:10, name:"Sora Pro", category:"Video", desc:"OpenAI's text-to-video model creating cinematic 60-second clips with physics simulation.", rating:4.8, price:"$20/mo", priceType:"paid", icon:"🎥", color:"#10a37f", users:"12M+", integrations:25, url:"https://openai.com/sora" },
  { id:11, name:"Perplexity Pro", category:"Productivity", desc:"AI search engine with real-time citations, deep research, and multi-source analysis.", rating:4.7, price:"Free/$20/mo", priceType:"freemium", icon:"🔍", color:"#20b2aa", users:"35M+", integrations:45, url:"https://perplexity.ai" },
  { id:12, name:"Notion AI Q", category:"Productivity", desc:"AI workspace with auto-docs, project management agent, and knowledge base synthesis.", rating:4.6, price:"$10/mo", priceType:"paid", icon:"📝", color:"#fff", users:"50M+", integrations:70, url:"https://notion.so" },
  { id:13, name:"ElevenLabs Ultra", category:"Audio", desc:"Hyper-realistic voice cloning, music generation, and real-time dubbing in 60 languages.", rating:4.8, price:"Free/$5/mo", priceType:"freemium", icon:"🎵", color:"#f59e0b", users:"20M+", integrations:55, url:"https://elevenlabs.io" },
  { id:14, name:"Suno V4", category:"Audio", desc:"Full song generation from text prompts with studio-quality vocals and instrumentation.", rating:4.5, price:"Free/$8/mo", priceType:"freemium", icon:"🎶", color:"#ec4899", users:"15M+", integrations:20, url:"https://suno.ai" },
  { id:15, name:"Jasper 2026", category:"Business", desc:"Enterprise AI for marketing with brand voice, campaign automation, and analytics.", rating:4.4, price:"$49/mo", priceType:"paid", icon:"📊", color:"#4ade80", users:"10M+", integrations:80, url:"https://jasper.ai" },
  { id:16, name:"Synthesia Studio", category:"Video", desc:"AI avatar video creation with 200+ avatars, custom clones, and multi-language support.", rating:4.5, price:"$30/mo", priceType:"paid", icon:"👤", color:"#6366f1", users:"5M+", integrations:40, url:"https://synthesia.io" },
  { id:17, name:"Gamma AI", category:"Productivity", desc:"AI-powered presentations, documents, and websites created from simple prompts.", rating:4.5, price:"Free/$10/mo", priceType:"freemium", icon:"📑", color:"#f97316", users:"8M+", integrations:25, url:"https://gamma.app" },
  { id:18, name:"Firefly Ultra", category:"Image Gen", desc:"Adobe's commercially-safe AI image generation with Photoshop and Illustrator integration.", rating:4.6, price:"$5/mo", priceType:"paid", icon:"✨", color:"#ff3366", users:"30M+", integrations:45, url:"https://firefly.adobe.com" },
  { id:19, name:"Replit Agent", category:"Code", desc:"AI that builds, deploys, and maintains full-stack applications from natural language.", rating:4.5, price:"Free/$25/mo", priceType:"freemium", icon:"💻", color:"#f26522", users:"12M+", integrations:35, url:"https://replit.com" },
  { id:20, name:"Descript 2026", category:"Audio", desc:"AI-powered video/podcast editor with voice cloning, filler word removal, and transcription.", rating:4.6, price:"Free/$24/mo", priceType:"freemium", icon:"🎙️", color:"#00c4cc", users:"6M+", integrations:30, url:"https://descript.com" },
  { id:21, name:"Canva Magic Studio", category:"Image Gen", desc:"AI-powered design suite with Magic Design, text-to-image, and brand kit automation.", rating:4.5, price:"Free/$13/mo", priceType:"freemium", icon:"🎯", color:"#00c4cc", users:"180M+", integrations:100, url:"https://canva.com" },
  { id:22, name:"Grammarly Ultra", category:"Text AI", desc:"AI writing assistant with tone detection, rewriting, and real-time fact-checking.", rating:4.4, price:"Free/$12/mo", priceType:"freemium", icon:"✍️", color:"#15c39a", users:"70M+", integrations:60, url:"https://grammarly.com" },
  { id:23, name:"Gemini Ultra", category:"Text AI", desc:"Google's multimodal AI with 2M token context, grounding, and deep Google integration.", rating:4.8, price:"Free/$20/mo", priceType:"freemium", icon:"♊", color:"#4285f4", users:"200M+", integrations:150, url:"https://gemini.google.com" },
  { id:24, name:"Copilot Studio", category:"Business", desc:"Microsoft's AI agent builder for enterprise workflows, data analysis, and automation.", rating:4.3, price:"$30/mo", priceType:"paid", icon:"🏢", color:"#0078d4", users:"20M+", integrations:110, url:"https://copilot.microsoft.com" },
  { id:25, name:"Pika Labs 2.0", category:"Video", desc:"Creative video generation with scene editing, lip sync, and style transfer capabilities.", rating:4.4, price:"Free/$8/mo", priceType:"freemium", icon:"🎞️", color:"#7c3aed", users:"4M+", integrations:15, url:"https://pika.art" },
  { id:26, name:"Udio Pro", category:"Audio", desc:"AI music creation with genre mastery, stem separation, and commercial licensing.", rating:4.3, price:"Free/$10/mo", priceType:"freemium", icon:"🎸", color:"#e11d48", users:"3M+", integrations:10, url:"https://udio.com" },
  { id:27, name:"Lovable", category:"Code", desc:"AI full-stack app builder that creates production-ready web applications from prompts.", rating:4.5, price:"Free/$20/mo", priceType:"freemium", icon:"❤️", color:"#ff5c8a", users:"2M+", integrations:20, url:"https://lovable.dev" },
  { id:28, name:"Zapier AI", category:"Business", desc:"AI-powered workflow automation connecting 7000+ apps with natural language triggers.", rating:4.4, price:"Free/$20/mo", priceType:"freemium", icon:"⚙️", color:"#ff4a00", users:"15M+", integrations:7000, url:"https://zapier.com" },
  { id:29, name:"Otter.ai Pro", category:"Productivity", desc:"AI meeting assistant with real-time transcription, action items, and meeting summaries.", rating:4.3, price:"Free/$17/mo", priceType:"freemium", icon:"📋", color:"#3b82f6", users:"10M+", integrations:35, url:"https://otter.ai" },
  { id:30, name:"Ideogram 2.0", category:"Image Gen", desc:"Best-in-class text-in-image rendering with photorealistic and artistic style options.", rating:4.5, price:"Free/$7/mo", priceType:"freemium", icon:"🖋️", color:"#8b5cf6", users:"5M+", integrations:15, url:"https://ideogram.ai" },
  { id:31, name:"Leonardo AI Pro", category:"Image Gen", desc:"Professional AI art platform with real-time canvas, 3D texture generation, and motion.", rating:4.4, price:"Free/$10/mo", priceType:"freemium", icon:"🎭", color:"#a855f7", users:"8M+", integrations:25, url:"https://leonardo.ai" },
  { id:32, name:"Windsurf Editor", category:"Code", desc:"AI-powered IDE with Cascade flow, multi-file editing, and deep codebase understanding.", rating:4.6, price:"Free/$15/mo", priceType:"freemium", icon:"🏄", color:"#06b6d4", users:"5M+", integrations:30, url:"https://codeium.com" },
  { id:33, name:"HeyGen 2.0", category:"Video", desc:"AI spokesperson videos with instant avatar creation, translation, and brand customization.", rating:4.4, price:"$24/mo", priceType:"paid", icon:"🗣️", color:"#8b5cf6", users:"3M+", integrations:20, url:"https://heygen.com" },
  { id:34, name:"Copy.ai Enterprise", category:"Business", desc:"AI-powered GTM platform with workflow automation, content generation, and sales intelligence.", rating:4.3, price:"Free/$36/mo", priceType:"freemium", icon:"📈", color:"#7c3aed", users:"7M+", integrations:50, url:"https://copy.ai" },
  { id:35, name:"Riverside AI", category:"Audio", desc:"AI-powered podcast & video recording with studio-quality output and AI editing.", rating:4.4, price:"Free/$15/mo", priceType:"freemium", icon:"🎧", color:"#059669", users:"4M+", integrations:25, url:"https://riverside.fm" },
  { id:36, name:"Luma Dream Machine", category:"Video", desc:"High-quality 3D and video generation from text and images with neural radiance fields.", rating:4.3, price:"Free/$10/mo", priceType:"freemium", icon:"💫", color:"#a78bfa", users:"3M+", integrations:15, url:"https://lumalabs.ai" },
  { id:37, name:"v0 by Vercel", category:"Code", desc:"AI that generates React/Next.js UI components from text descriptions and screenshots.", rating:4.5, price:"Free/$20/mo", priceType:"freemium", icon:"▲", color:"#fff", users:"4M+", integrations:20, url:"https://v0.dev" },
  { id:38, name:"Writesonic 2026", category:"Text AI", desc:"AI content platform with SEO articles, brand voice, and real-time web research.", rating:4.2, price:"Free/$16/mo", priceType:"freemium", icon:"📰", color:"#6366f1", users:"6M+", integrations:30, url:"https://writesonic.com" },
  { id:39, name:"Pictory AI", category:"Video", desc:"AI video creation from scripts and articles with auto-captions and branding.", rating:4.2, price:"$19/mo", priceType:"paid", icon:"📹", color:"#ec4899", users:"2M+", integrations:15, url:"https://pictory.ai" },
  { id:40, name:"Tome AI", category:"Productivity", desc:"AI-powered storytelling and presentation platform with dynamic layouts and research.", rating:4.3, price:"Free/$16/mo", priceType:"freemium", icon:"📖", color:"#a855f7", users:"5M+", integrations:20, url:"https://tome.app" },
  { id:41, name:"Murf AI", category:"Audio", desc:"AI voice generator with 200+ voices, voice cloning, and video voiceover capabilities.", rating:4.3, price:"Free/$23/mo", priceType:"freemium", icon:"🔊", color:"#3b82f6", users:"3M+", integrations:20, url:"https://murf.ai" },
  { id:42, name:"Anthropic Workbench", category:"Business", desc:"Enterprise AI platform for deploying custom Claude agents with safety controls.", rating:4.5, price:"Custom", priceType:"paid", icon:"🔬", color:"#d4a574", users:"50K+", integrations:40, url:"https://anthropic.com" },
  { id:43, name:"Bolt.new", category:"Code", desc:"Browser-based AI app builder with instant preview, deployment, and full-stack support.", rating:4.4, price:"Free/$20/mo", priceType:"freemium", icon:"⚡", color:"#f59e0b", users:"3M+", integrations:15, url:"https://bolt.new" },
  { id:44, name:"Tavus AI", category:"Video", desc:"Personalized video at scale with AI presenter cloning and dynamic variable insertion.", rating:4.1, price:"$39/mo", priceType:"paid", icon:"📧", color:"#06b6d4", users:"500K+", integrations:25, url:"https://tavus.io" },
  { id:45, name:"Beautiful.ai", category:"Productivity", desc:"AI presentation maker with smart templates, auto-formatting, and team collaboration.", rating:4.3, price:"$12/mo", priceType:"paid", icon:"🎪", color:"#ff6b6b", users:"4M+", integrations:15, url:"https://beautiful.ai" },
  { id:46, name:"Loom AI", category:"Productivity", desc:"AI-enhanced video messaging with auto-summaries, chapters, and action item extraction.", rating:4.4, price:"Free/$13/mo", priceType:"freemium", icon:"📐", color:"#625df5", users:"25M+", integrations:45, url:"https://loom.com" },
  { id:47, name:"Wordtune", category:"Text AI", desc:"AI writing companion with rewriting, summarization, and multilingual support.", rating:4.2, price:"Free/$10/mo", priceType:"freemium", icon:"🔤", color:"#5046e5", users:"10M+", integrations:15, url:"https://wordtune.com" },
  { id:48, name:"Krisp 2.0", category:"Audio", desc:"AI noise cancellation, meeting transcription, and real-time meeting notes.", rating:4.4, price:"Free/$8/mo", priceType:"freemium", icon:"🔇", color:"#7c3aed", users:"5M+", integrations:30, url:"https://krisp.ai" },
  { id:49, name:"Taskade AI", category:"Productivity", desc:"AI-powered project management with autonomous agents, mind maps, and team workflows.", rating:4.2, price:"Free/$8/mo", priceType:"freemium", icon:"✅", color:"#f97316", users:"3M+", integrations:25, url:"https://taskade.com" },
  { id:50, name:"Framer AI", category:"Code", desc:"AI website builder with responsive layouts, animations, and CMS integration.", rating:4.4, price:"Free/$15/mo", priceType:"freemium", icon:"🌐", color:"#0055ff", users:"6M+", integrations:20, url:"https://framer.com" }
];

const testimonials = [
  { quote:"AI Tools Hub saved me 10+ hours per week finding the right tools. The curated directory is a game-changer!", author:"Sarah Chen", role:"Product Manager at Stripe" },
  { quote:"Finally, a place that actually compares AI tools objectively. Switched to 3 better tools after finding them here.", author:"Marcus Johnson", role:"Freelance Designer" },
  { quote:"The category filters and ratings helped our team standardize on the best AI stack. Productivity up 40%!", author:"Priya Patel", role:"CTO at TechFlow" },
  { quote:"I submit my own tools here and the exposure is incredible. Got 10K new users in the first month!", author:"David Kim", role:"Indie Developer" },
  { quote:"The reviews are honest and detailed. Saved our startup $2000/month by finding free alternatives.", author:"Elena Rodriguez", role:"Startup Founder" }
];

const categories = [
  { name:"Text AI", icon:"💬", desc:"Chatbots, writing assistants, and language models", slug:"text-ai" },
  { name:"Image Gen", icon:"🎨", desc:"AI image generation, editing, and enhancement", slug:"image-gen" },
  { name:"Code", icon:"⌨️", desc:"AI coding assistants, IDEs, and app builders", slug:"code" },
  { name:"Video", icon:"🎬", desc:"Video generation, editing, and avatar creation", slug:"video" },
  { name:"Audio", icon:"🎵", desc:"Voice synthesis, music generation, and podcasting", slug:"audio" },
  { name:"Productivity", icon:"📝", desc:"AI-powered productivity and collaboration tools", slug:"productivity" },
  { name:"Business", icon:"📊", desc:"Enterprise AI, marketing, and automation", slug:"business" }
];

function renderStars(r){let s='';for(let i=0;i<5;i++) s+=i<Math.round(r)?'★':'☆';return s;}

function createToolCard(t) {
  return `<div class="tool-card" data-category="${t.category}" onclick="window.open('${t.url}','_blank')">
    <div class="tool-card-header">
      <div class="tool-card-icon" style="background:${t.color}20;color:${t.color}">${t.icon}</div>
      <div><div class="tool-card-title">${t.name}</div><div class="tool-card-category">${t.category}</div></div>
    </div>
    <div class="tool-card-desc">${t.desc}</div>
    <div class="tool-card-footer">
      <div class="tool-rating"><span>${renderStars(t.rating)}</span> ${t.rating}</div>
      <div class="tool-price ${t.priceType==='paid'?'paid':''}">${t.price}</div>
    </div>
    <div class="tool-card-stats">
      <div class="tool-stat"><strong>${t.users}</strong>Users</div>
      <div class="tool-stat"><strong>${t.integrations}+</strong>Integrations</div>
    </div>
  </div>`;
}

function initTheme(){const s=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',s);document.querySelectorAll('.theme-toggle').forEach(b=>{b.innerHTML=s==='dark'?'☀️':'🌙';});}
function toggleTheme(){const c=document.documentElement.getAttribute('data-theme');const n=c==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);localStorage.setItem('theme',n);document.querySelectorAll('.theme-toggle').forEach(b=>{b.innerHTML=n==='dark'?'☀️':'🌙';});}
function toggleMobileNav(){document.querySelector('.nav-links')?.classList.toggle('open');}
function openSearch(){document.getElementById('searchModal')?.classList.add('active');setTimeout(()=>document.getElementById('globalSearchInput')?.focus(),100);}
function closeSearch(){document.getElementById('searchModal')?.classList.remove('active');}
function openLogin(){document.getElementById('loginModal')?.classList.add('active');}
function closeLogin(){document.getElementById('loginModal')?.classList.remove('active');}

let carouselPos=0;
function initCarousel(){
  const track=document.getElementById('carouselTrack');
  if(!track)return;
  const featured=toolsData.filter(t=>[1,4,7,10,11].includes(t.id));
  track.innerHTML=featured.map(t=>`<div class="carousel-card">
    <span class="featured-badge">⭐ Featured</span>
    <div class="tool-card-header"><div class="tool-card-icon" style="background:${t.color}20;color:${t.color}">${t.icon}</div>
    <div><div class="tool-card-title">${t.name}</div><div class="tool-card-category">${t.category}</div></div></div>
    <div class="tool-card-desc">${t.desc}</div>
    <div class="tool-card-footer"><div class="tool-rating"><span>${renderStars(t.rating)}</span> ${t.rating}</div><div class="tool-price">${t.price}</div></div>
    <div class="tool-card-actions"><a href="${t.url}" target="_blank" class="btn btn-primary btn-sm" onclick="event.stopPropagation()">Try Now →</a></div>
  </div>`).join('');
}
function moveCarousel(dir){const track=document.getElementById('carouselTrack');if(!track)return;const cw=track.querySelector('.carousel-card')?.offsetWidth+24||374;const mx=track.scrollWidth-track.parentElement.offsetWidth;carouselPos=Math.max(0,Math.min(carouselPos+dir*cw,mx));track.style.transform=`translateX(-${carouselPos}px)`;}

function initToolsGrid(){const g=document.getElementById('toolsGrid');if(!g)return;g.innerHTML=toolsData.slice(0,12).map(t=>createToolCard(t)).join('');}

function filterHomeTools(cat){
  document.querySelectorAll('.home-filter .filter-btn').forEach(b=>b.classList.remove('active'));
  if(event&&event.target)event.target.classList.add('active');
  const g=document.getElementById('toolsGrid');if(!g)return;
  const f=cat==='All'?toolsData.slice(0,12):toolsData.filter(t=>t.category===cat).slice(0,12);
  g.innerHTML=f.map(t=>createToolCard(t)).join('');
}

function initDirectory(){const g=document.getElementById('directoryGrid');if(!g)return;renderDirectory(toolsData);}
function renderDirectory(tools){const g=document.getElementById('directoryGrid');if(!g)return;g.innerHTML=tools.map(t=>createToolCard(t)).join('');const c=document.getElementById('toolCount');if(c)c.textContent=`${tools.length} tools found`;}
function filterDirectory(){
  const q=(document.getElementById('dirSearch')?.value||'').toLowerCase();
  const cat=document.getElementById('dirCategory')?.value||'All';
  const price=document.getElementById('dirPrice')?.value||'All';
  const sort=document.getElementById('dirSort')?.value||'rating';
  let f=toolsData.filter(t=>{
    const mq=!q||t.name.toLowerCase().includes(q)||t.desc.toLowerCase().includes(q);
    const mc=cat==='All'||t.category===cat;
    const mp=price==='All'||t.priceType===price;
    return mq&&mc&&mp;
  });
  if(sort==='rating')f.sort((a,b)=>b.rating-a.rating);
  else if(sort==='name')f.sort((a,b)=>a.name.localeCompare(b.name));
  else if(sort==='popular')f.sort((a,b)=>parseInt(b.users)-parseInt(a.users));
  renderDirectory(f);
}
function setView(mode){
  const g=document.getElementById('directoryGrid');if(!g)return;
  document.querySelectorAll('.view-toggle button').forEach(b=>b.classList.remove('active'));
  if(event&&event.target)event.target.classList.add('active');
  if(mode==='list'){g.classList.remove('tools-grid');g.classList.add('tools-list');g.style.gridTemplateColumns='1fr';}
  else{g.classList.remove('tools-list');g.classList.add('tools-grid');g.style.gridTemplateColumns='';}
}

function initCategories(){
  const g=document.getElementById('categoriesGrid');if(!g)return;
  g.innerHTML=categories.map(c=>{
    const count=toolsData.filter(t=>t.category===c.name).length;
    return `<div class="category-card" onclick="showCategory('${c.name}')"><div class="category-card-icon">${c.icon}</div><h3>${c.name}</h3><p>${c.desc}</p><span class="tool-count">${count} tools</span></div>`;
  }).join('');
}
function showCategory(cat){
  const l=document.getElementById('categoryTools'),ti=document.getElementById('categoryTitle');
  if(!l)return;ti.textContent=cat;
  const f=toolsData.filter(t=>t.category===cat);
  l.innerHTML=`<div class="tools-grid">${f.map(t=>createToolCard(t)).join('')}</div>`;
  l.scrollIntoView({behavior:'smooth',block:'start'});
}

let tIdx=0;
function initTestimonials(){
  const s=document.getElementById('testimonialSlider');if(!s)return;
  s.innerHTML=testimonials.map((t,i)=>`<div class="testimonial-item ${i===0?'active':''}"><div class="testimonial-quote">"${t.quote}"</div><div class="testimonial-author">${t.author}</div><div class="testimonial-role">${t.role}</div></div>`).join('')+
  `<div class="testimonial-dots">${testimonials.map((_,i)=>`<div class="testimonial-dot ${i===0?'active':''}" onclick="goToTestimonial(${i})"></div>`).join('')}</div>`;
  setInterval(()=>goToTestimonial((tIdx+1)%testimonials.length),5000);
}
function goToTestimonial(i){tIdx=i;document.querySelectorAll('.testimonial-item').forEach((e,j)=>e.classList.toggle('active',j===i));document.querySelectorAll('.testimonial-dot').forEach((e,j)=>e.classList.toggle('active',j===i));}

function initSubmitForm(){const f=document.getElementById('submitToolForm');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();const t=document.getElementById('submitToast');t.style.display='block';t.style.opacity='1';f.reset();setTimeout(()=>{t.style.opacity='0';setTimeout(()=>t.style.display='none',400);},3000);});}
function subscribeNewsletter(e){e.preventDefault();const i=e.target.querySelector('input');if(i.value){i.value='';alert('🎉 Thanks for subscribing! You\'ll receive our weekly AI tools digest.');}}

function initScrollAnimations(){
  const obs=new IntersectionObserver(entries=>{entries.forEach(en=>{if(en.isIntersecting)en.target.classList.add('visible');});},{threshold:0.1});
  document.querySelectorAll('.fade-in').forEach(el=>obs.observe(el));
}

function globalSearch(e){
  const q=e.target.value.toLowerCase();const r=document.getElementById('searchResults');if(!r)return;
  if(q.length<2){r.innerHTML='';return;}
  const m=toolsData.filter(t=>t.name.toLowerCase().includes(q)||t.desc.toLowerCase().includes(q)).slice(0,6);
  r.innerHTML=m.map(t=>`<a href="${t.url}" target="_blank" style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:8px;color:var(--text-primary);transition:all 0.2s" onmouseover="this.style.background='var(--bg-card)'" onmouseout="this.style.background='transparent'"><span style="font-size:1.5rem">${t.icon}</span><div><strong>${t.name}</strong><br><small style="color:var(--text-muted)">${t.category} · ${t.rating}★</small></div></a>`).join('');
}

document.addEventListener('DOMContentLoaded',()=>{
  initTheme();initCarousel();initToolsGrid();initTestimonials();initDirectory();initCategories();initSubmitForm();initScrollAnimations();
  document.getElementById('searchModal')?.addEventListener('click',e=>{if(e.target.id==='searchModal')closeSearch();});
  document.getElementById('loginModal')?.addEventListener('click',e=>{if(e.target.id==='loginModal')closeLogin();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSearch();closeLogin();}});
  window.addEventListener('scroll',()=>{const n=document.querySelector('.navbar');if(n)n.style.boxShadow=window.scrollY>50?'0 4px 30px rgba(0,0,0,0.3)':'none';});
});
