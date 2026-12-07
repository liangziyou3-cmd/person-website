const root = document.documentElement;
const header = document.querySelector('.site-header');
const cursorMark = document.querySelector('.cursor-mark');
const navLinks = document.querySelectorAll('nav a');
const langToggle = document.querySelector('.lang-toggle');
const sections = [...navLinks].map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

const copy = {
  zh: {
    hire:'联系 Cecilia', heroExperience:'↓ 查看经历', heroProjects:'✦ 查看 AI 项目', experienceIntro:'展示我如何在真实业务中把模型能力、Agent 编排、评测标准和增长目标串成可落地的产品闭环。', projectsIntro:'从视觉创作、交互项目到 AI 小产品，呈现我对用户场景、反馈机制和产品转化的判断。', galleryIntro:'记录我对产品设计和产品构图的观察。', educationIntro:'交互、开发、设计管理与工程创新背景，适合跨产品、设计、算法和工程团队协作。', aliRole:'AIGC 模型产品实习 · Wan MaaS', neteaseRole:'用户增长实习生 · 《天下·万象》手游', projectAxiomTitle:'AI 人格特质分析小程序', projectAxiomDesc:'独立全栈开发融合 AIGC 视觉生成的心理测验互动小程序，通过结构化 Prompt 与即梦 AI 生图能力生成高共鸣人格视觉卡片。线上版本： <a class="inline-link" href="https://axiom.nyota.cn" target="_blank" rel="noreferrer">axiom.nyota.cn</a>', projectMySpaceTitle:'为妥瑞症青少年设计的压力管理腕带 My Space', projectMySpaceDesc:'围绕青少年压力管理的可穿戴方案，可迁移到情绪识别、个性化反馈与 AI 陪伴型产品设计。', projectTowerTitle:'塔香亭', projectTowerDesc:'以文化空间体验和可持续设计为线索，可延展到 AI 导览、内容生成与线下服务流程设计。', projectAlleyDesc:'游戏化交互体验，从目标、反馈和路径设计理解复杂任务中的引导机制。', projectBlossomDesc:'结合装置与软件体验的表达型项目，适合延展到多模态输入、情绪表达和生成式互动。', nusLanguage:'具备优秀的外语协作能力。', scutDegree:'信息与交互专业 · GPA 3.87/4.0', navAbout:'关于我', navExperience:'经历', navProjects:'项目', navGallery:'画廊', navEducation:'教育', navContact:'联系',
    profileEyebrow:'个人简介', skillsTitle:'从模型能力到用户增长的闭环能力', experienceTitle:'AIGC 产品实战经历', projectsTitle:'AI 产品与创作项目', galleryTitle:'画廊', educationTitle:'教育背景与语言能力',
    contactTitle:'寻找 AI 产品 / 模型产品 / 模型应用产品方向机会。',
    heroCopy:'<span>熟悉 Wan MaaS 模型链路，能把底层能力转译为 C 端创作玩法。</span><span>聚焦 Agent Workflow、结构化 Prompt、Query 意图拆解与 Video Skills，让复杂生成流程更易用。</span><span>用 Vibe Coding 快速验证 AI 产品想法，并通过真实用户反馈持续迭代。</span>',
    heroActions:'<span class="button primary" data-magnetic><span aria-hidden="true">↓</span>查看经历</span>',
    about:'我是一个好奇心很强、喜欢探索新事物的人。喜欢攀岩，因为它需要在不确定的路线里判断、尝试和突破；也喜欢羽毛球，享受和队友配合、一起赢下每一场球的感觉。做 AI 产品时，我也带着这种状态：敢拆复杂问题，愿意反复试，期待把模型能力做成真正受用户喜欢的产品。',
    skill1:'理解 Wan 多模态模型能力，并将其转化为普通用户可用的创作入口。', skill2:'设计意图拆解、反问补全、Skill 调度与创意方向推荐。', skill3:'建立多场景 Benchmark、Bad Case 归因库与评测规范。', skill4:'通过玩法设计、入口优化和用户反馈推动产品增长。', skill5:'用 Cursor 与前端工作流快速实现 AI 小产品和效率工具。',
    aliIntro:'围绕 Wan 多模态模型的产品化落地，参与模型能力组件化、Agent Workflow 设计与多模态评测，将复杂生成能力转化为更易理解、可复用的创作体验。',
    ali1:'基于真实用户 Query 构建意图理解体系，将自然语言需求拆解为核心主体、视觉风格、动态运镜等结构化标签。', ali2:'参与 Agent Workflow 设计，覆盖意图识别、缺失信息判断、反问补全、Prompt 组织与模型调用。', ali3:'推动 Video Skills 能力组件化，将复杂视频生成能力封装为可复用、易调用的产品组件。', ali4:'参与 Wan 多模态模型评测，建立覆盖 16 类核心场景、1000+ Case 的 Benchmark，支持能力边界判断与产品迭代。',
    neIntro:'同时关注玩家反馈分析效率与新手期真实体验：一方面用 AI 优化反馈分类和问题流转，另一方面从玩家视角优化新手指南及关键操作体验。',
    ne1:'基于游戏客诉与社群反馈，优化 AI 辅助玩家反馈分类流程，将分类准确率从 80% 提升至 92%+。', ne2:'结合正负样本提示词优化与策划标注数据对齐，提升模型对游戏业务术语和问题类型的理解。', ne3:'搭建反馈可视化工作流，帮助团队更快识别高频问题并推动跨团队跟进。', ne4:'参与新手指南与关键操作体验优化，梳理玩家理解游戏机制和完成核心操作时的障碍，降低新手期认知负荷。',
    nusDate:'在读 · 预计 2028 年 1 月毕业', nusDegree:'Master of Engineering · Engineering Design (Software Engineering)', metricLabels:['社群用户规模','新用户激活率','生成内容下载率','评测 Benchmark Cases'], aliMetricLabels:['高频 Video Skills 封装','平均输入耗时下降','创作操作步骤下降','模型盲评优选率提升'], neMetricLabels:['体验问题响应周期','AI 自动归类准确率','新手模块留存提升','跨团队迭代效率提升'], profilePills:['Agent 编排','结构化 Prompt','Query 意图拆解','AIGC 评测体系','C 端增长'],
    contactDesc:'欢迎联系我聊聊多模态模型、Agent 创作工作流、Video Skills、评测体系与 AI 产品体验。'
  },
  en: {
    hire:'Get in touch', heroExperience:'↓ Explore experience', heroProjects:'✦ View AI projects', experienceIntro:'How I connect model capabilities, Agent orchestration, evaluation standards, and growth goals into practical product outcomes.', projectsIntro:'A selection of visual, interaction, and AI product projects reflecting how I think about user contexts, feedback loops, and product adoption.', galleryIntro:'A visual archive of my observations on product design and composition.', educationIntro:'A cross-disciplinary background in interaction, development, design management, and engineering innovation.', aliRole:'AIGC Product Intern · Wan MaaS', neteaseRole:'User Growth Intern · Tianxia: Wanxiang Mobile Game', projectAxiomTitle:'AI Personality Insight Mini Program', projectAxiomDesc:'Independently built an interactive personality quiz that combines structured prompts with AI image generation to create shareable personality visuals. Live: <a class="inline-link" href="https://axiom.nyota.cn" target="_blank" rel="noreferrer">axiom.nyota.cn</a>', projectMySpaceTitle:'My Space · Stress-management Wearable for Teens with Tourette Syndrome', projectMySpaceDesc:'A wearable concept for teen stress management, exploring emotion recognition, personalized feedback, and AI companion experiences.', projectTowerTitle:'Pagoda Fragrance Pavilion', projectTowerDesc:'A cultural-space and sustainable-design concept with opportunities for AI guidance, content generation, and connected offline services.', projectAlleyDesc:'A gamified interaction project exploring how goals, feedback, and pathways can guide users through complex tasks.', projectBlossomDesc:'An expressive installation-and-software experience exploring multimodal input, emotional expression, and generative interaction.', nusLanguage:'Cross-cultural communication and collaboration.', scutDegree:'Information & Interaction Design · GPA 3.87/4.0', navAbout:'About', navExperience:'Experience', navProjects:'Projects', navGallery:'Gallery', navEducation:'Education', navContact:'Contact',
    profileEyebrow:'Profile', skillsTitle:'Connecting model capabilities to user growth', experienceTitle:'AI Product Experience', projectsTitle:'AI Products & Creative Projects', galleryTitle:'Visual Archive', educationTitle:'Education & Languages',
    contactTitle:'Open to opportunities in AI Product, Model Product, and AI Applications.',
    heroCopy:'<span>Experienced in the Wan MaaS workflow, translating model capabilities into accessible creative experiences.</span><span>Focused on Agent Workflows, structured prompts, query intent understanding, and Video Skills.</span><span>Rapidly validate AI product ideas through Vibe Coding and iterate with real user feedback.</span>',
    about:'I am naturally curious and enjoy exploring unfamiliar things. I like climbing because it takes judgment, experimentation, and persistence on uncertain routes. I also enjoy badminton and the energy of working with teammates. I bring the same mindset to AI product work: breaking down complex problems, testing ideas, and turning model capabilities into products people genuinely enjoy.',
    skill1:'Translate Wan multimodal capabilities into accessible creative experiences.', skill2:'Design intent decomposition, clarification, skill orchestration, and creative recommendations.', skill3:'Build scenario-based benchmarks, bad-case taxonomies, and evaluation guidelines.', skill4:'Improve product growth through experience design, entry-point optimization, and feedback.', skill5:'Use Cursor and frontend workflows to rapidly build AI products and productivity tools.',
    aliIntro:'Focused on bringing Wan multimodal capabilities into products through reusable components, Agent Workflow design, and multimodal evaluation—making complex generation easier to understand and use.',
    ali1:'Built an intent-understanding framework from real user queries, structuring requests into subject, visual style, camera movement, and other attributes.', ali2:'Contributed to Agent Workflow design across intent recognition, missing-information detection, clarification, prompt composition, and model invocation.', ali3:'Advanced Video Skills modularization, packaging complex video-generation capabilities into reusable product components.', ali4:'Contributed to Wan multimodal evaluation with benchmarks covering 16 core scenarios and 1,000+ cases to assess capability boundaries and guide iteration.',
    neIntro:'Worked across two connected areas: improving the efficiency of player-feedback analysis with AI, and improving the actual onboarding experience through clearer tutorials and key interaction flows.',
    ne1:'Optimized an AI-assisted player-feedback classification workflow using game support tickets and community feedback, improving classification accuracy from 80% to 92%+.', ne2:'Refined prompt examples and aligned outputs with planner-annotated data to improve understanding of game terminology and issue categories.', ne3:'Built a visual feedback workflow to help teams identify recurring issues and coordinate cross-functional follow-up.', ne4:'Contributed to tutorial and key-operation improvements by identifying barriers players faced when learning game mechanics and completing core actions, reducing onboarding cognitive load.',
    nusDate:'Currently enrolled · Expected graduation: January 2028', nusDegree:'Master of Engineering · Engineering Design (Software Engineering)', metricLabels:['Community reach','New-user activation','Generated-content download rate','Evaluation benchmark cases'], aliMetricLabels:['Video Skills components','Average input time reduced','Creation steps reduced','Blind model preference score'], neMetricLabels:['Issue response cycle','AI classification accuracy','New-user retention improvement','Cross-functional iteration efficiency'], profilePills:['Agent Orchestration','Structured Prompting','Query Intent Understanding','AIGC Evaluation','Consumer Product Growth'],
    contactDesc:'Feel free to reach out to discuss multimodal models, Agent workflows, Video Skills, evaluation systems, and AI product experiences.'
  }
};

function setLanguage(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  document.body.dataset.language = lang;
  const t = copy[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => { const key = el.dataset.i18n; if (t[key]) el.innerHTML = t[key]; });
  const setText = (selector, value) => { const el = document.querySelector(selector); if (el) el.textContent = value; };
  setText('.hero-copy', '');
  const heroCopy = document.querySelector('.hero-copy'); if (heroCopy) heroCopy.innerHTML = t.heroCopy;
  const about = document.querySelector('.about-copy > p:not(.eyebrow)'); if (about) about.textContent = t.about;
  const skillDescriptions = document.querySelectorAll('.skill-card p'); [t.skill1,t.skill2,t.skill3,t.skill4,t.skill5].forEach((v,i)=>{if(skillDescriptions[i]) skillDescriptions[i].textContent=v;});
  const cards = document.querySelectorAll('.experience-card');
  if (cards[0]) { cards[0].querySelector('.experience-body > p').textContent=t.aliIntro; const li=cards[0].querySelectorAll('.detail-list li'); [t.ali1,t.ali2,t.ali3,t.ali4].forEach((v,i)=>{if(li[i])li[i].textContent=v;}); }
  if (cards[1]) { cards[1].querySelector('.experience-body > p').textContent=t.neIntro; const li=cards[1].querySelectorAll('.detail-list li'); [t.ne1,t.ne2,t.ne3,t.ne4].forEach((v,i)=>{if(li[i])li[i].textContent=v;}); }
  const edu = document.querySelectorAll('.education-card'); if (edu[1]) { edu[1].querySelector('span').textContent=t.nusDate; edu[1].querySelector('p').textContent=t.nusDegree; }
  const contactDesc = document.querySelector('.contact-copy > p:last-child'); if (contactDesc) contactDesc.textContent=t.contactDesc;
  document.querySelectorAll('.profile-pills span').forEach((el,i)=>{if(t.profilePills[i])el.textContent=t.profilePills[i];});
  document.querySelectorAll('.metric-strip > div span').forEach((el,i)=>{if(t.metricLabels[i])el.textContent=t.metricLabels[i];});
  document.querySelectorAll('.experience-card .impact-grid span').forEach((el,i)=>{const labels=i<4?t.aliMetricLabels:t.neMetricLabels;if(labels[i%4])el.textContent=labels[i%4];});
  const educationCards=document.querySelectorAll('.education-card'); if(educationCards[0]){educationCards[0].querySelector('h3').textContent=lang==='en'?'South China University of Technology':'华南理工大学'; const bullets=educationCards[0].querySelectorAll('li'); const enCourses=['Python Programming · 95','Software System Design & Development · 92','Fundamentals of Smart Hardware · 93','Interaction Design & Programming · 90','Design Management · 92']; const zhCourses=['Python 程序设计 95','软件系统设计与开发 92','智能硬件基础 93','交互设计与编程 90','设计管理 92']; bullets.forEach((el,i)=>{if((lang==='en'?enCourses:zhCourses)[i])el.textContent=(lang==='en'?enCourses:zhCourses)[i];});} if(educationCards[1]) educationCards[1].querySelector('h3').textContent=lang==='en'?'National University of Singapore':'新加坡国立大学';
  const current = document.querySelector('.lang-current'); const next = document.querySelector('.lang-next'); if(current)current.textContent=lang==='zh'?'中':'EN'; if(next)next.textContent=lang==='zh'?'EN':'中';
  langToggle?.setAttribute('aria-pressed', String(lang==='en'));
  try { localStorage.setItem('cecilia-language', lang); } catch (_) {}
}

langToggle?.addEventListener('click', () => setLanguage(document.body.dataset.language === 'en' ? 'zh' : 'en'));
let initialLang = 'zh'; try { initialLang = localStorage.getItem('cecilia-language') || 'zh'; } catch (_) {}
setLanguage(initialLang);

const navObserver = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (!entry.isIntersecting) return; navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`)); }); }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 });
sections.forEach((section) => navObserver.observe(section));
const revealObserver = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item, index) => { item.style.transitionDelay = `${Math.min(index * 28, 220)}ms`; revealObserver.observe(item); });
const syncHeader = () => { header?.classList.toggle('is-scrolled', window.scrollY > 24); root.style.setProperty('--scroll-y', `${window.scrollY}`); };
syncHeader(); window.addEventListener('scroll', syncHeader, { passive: true });
if (!prefersReducedMotion && hasFinePointer && cursorMark) {
  let targetX=-100,targetY=-100,currentX=-100,currentY=-100;
  const animateCursor=()=>{currentX+=(targetX-currentX)*0.22;currentY+=(targetY-currentY)*0.22;cursorMark.style.transform=`translate3d(${currentX-12}px, ${currentY-12}px, 0) rotate(45deg)`;requestAnimationFrame(animateCursor);}; requestAnimationFrame(animateCursor);
  window.addEventListener('pointermove',(event)=>{targetX=event.clientX;targetY=event.clientY;document.body.classList.add('is-pointer-active');root.style.setProperty('--cursor-x',`${event.clientX-window.innerWidth/2}`);root.style.setProperty('--cursor-y',`${event.clientY-window.innerHeight/2}`);},{passive:true});
  document.querySelectorAll('a,button,[data-magnetic]').forEach((target)=>{target.addEventListener('pointerenter',()=>cursorMark.classList.add('is-hovering'));target.addEventListener('pointerleave',()=>cursorMark.classList.remove('is-hovering'));});
  document.querySelectorAll('[data-magnetic]').forEach((item)=>{item.addEventListener('pointermove',(event)=>{const rect=item.getBoundingClientRect();const x=event.clientX-(rect.left+rect.width/2);const y=event.clientY-(rect.top+rect.height/2);const stamp=item.classList.contains('hero-stamp');const strength=stamp?0.045:item.classList.contains('button')||item.classList.contains('header-cta')?0.22:0.08;const limit=stamp?1.15:1.8;const rotation=Math.max(Math.min(x*(stamp?0.007:0.012),limit),-limit);item.style.transform=`translate3d(${x*strength}px,${y*strength}px,0) rotate(${rotation}deg)`;},{passive:true});item.addEventListener('pointerleave',()=>{item.style.transform='';});});
}
