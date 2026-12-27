/* ============================================================
   王雨彤作品集 — 交互逻辑
   双语切换 · 轮换标语 · 导航滚动状态 · 进入动画
   ============================================================ */

(function () {
  "use strict";

  /* ---------- 双语词典 ---------- */
  const I18N = {
    zh: {
      "nav.name": "王雨彤",
      "nav.about": "关于",
      "nav.edu": "教育",
      "nav.exp": "经历",
      "nav.proj": "项目",
      "nav.skills": "技能",
      "nav.contact": "联系",

      "hero.name": "王雨彤",
      "hero.role": "香港大学金融硕士 · 浙江大学金融本科",
      "hero.pitch": "用数据与代码驱动金融分析——经历覆盖券商行研、投行与金融科技，擅长用 Python / SQL / Stata 处理数据、构建分析框架，把复杂信息转化为清晰结论。",
      "hero.cta1": "查看我的经历",
      "hero.cta2": "下载简历 PDF",

      "stat1.label": "本科 GPA",
      "stat1.sub": "浙江大学",
      "stat2.label": "雅思 IELTS",
      "stat2.sub": "可作为工作语言",
      "stat3.label": "入学奖学金",
      "stat3.sub": "香港大学 MFin",
      "stat4.label": "实习经历",
      "stat4.sub": "行研 · 投行 · 金融科技",

      "about.title": "关于我",
      "about.loc": "杭州 · 香港",
      "about.p1": "我是王雨彤，香港大学金融学硕士，本科毕业于浙江大学金融学实验班。",
      "about.p2": "我的经历横跨卖方行研、投资银行与金融科技产品：既能独立搭起「宏观—行业—企业」的研究框架，也能下沉到 IPO 底稿与系统测试的细节。习惯用 Python、SQL、Stata 把数据变成可执行的结论。",
      "about.p3": "正在寻找金融方向（行研 / 投行 / 金融科技）的实习与全职机会，可尽快到岗。",

      "edu.title": "教育经历",
      "edu.hku.period": "2026.09 – 2027.06",
      "edu.hku.name": "香港大学",
      "edu.hku.degree": "金融 · 硕士（MFin）",
      "edu.hku.desc": "参加 2025 年香港大学菁英夏令营，获 MFin 录取与 46,000 港币入学奖学金。",
      "edu.zju.period": "2022.09 – 2026.06",
      "edu.zju.name": "浙江大学",
      "edu.zju.degree": "金融学（实验班） · 本科 · GPA 3.94/4.3",
      "edu.zju.desc": "获浙江大学三等奖学金、学业优秀标兵；主修统计学、计量经济学、投资学等核心课程。",
      "edu.zju.c1": "统计学",
      "edu.zju.c2": "计量经济学",
      "edu.zju.c3": "投资学",
      "edu.zju.c4": "Python",
      "edu.zju.c5": "微观/宏观经济学",
      "edu.zju.c6": "会计学",

      "exp.title": "实习经历",
      "exp.tongyu.org": "上海同余信息科技",
      "exp.tongyu.period": "2026.03 – 2026.06",
      "exp.tongyu.role": "金融产品实习生",
      "exp.tongyu.b1": "负责核心金融平台 BCT 系统新版本功能测试，跟踪缺陷并输出版本测试报告，保障系统平稳迭代上线。",
      "exp.tongyu.b2": "深度参与自研 BCT AI 上线项目，多维度测评 AI 对话效果，定位模型幻觉与专业回答偏差，输出迭代优化方案。",
      "exp.tongyu.b3": "协助搭建 AI 知识库 wiki 体系，标准化金融业务知识与高频问答素材。",
      "exp.tongyu.t1": "金融科技",
      "exp.tongyu.t2": "功能测试",
      "exp.tongyu.t3": "AI 评测",
      "exp.tongyu.t4": "知识库",
      "exp.cicc.org": "中金公司",
      "exp.cicc.period": "2025.09 – 2025.12",
      "exp.cicc.role": "投行部实习生",
      "exp.cicc.b1": "负责 IPO 项目专项底稿的整理、更新与归档，建立分类清单与校验机制，确保材料完整性与可追溯性。",
      "exp.cicc.b2": "驻场协调企业财务、法务与中介机构，完成多轮资料收集与核验。",
      "exp.cicc.b3": "处理 100+ 份往来函证的系统归档与流程跟进，实现零差错交付。",
      "exp.cicc.t1": "IPO",
      "exp.cicc.t2": "尽职调查",
      "exp.cicc.t3": "底稿管理",
      "exp.zs.org": "浙商证券研究所 & 东吴证券",
      "exp.zs.period": "2024.07 – 2024.10 / 2025.07 – 2025.10",
      "exp.zs.role": "行研实习生",
      "exp.zs.b1": "独立完成行业及公司调研，建立「宏观—行业—企业」分析框架，输出结构化调研报告。",
      "exp.zs.b2": "制作路演 PPT 10+ 份，将复杂信息转化为逻辑清晰的可视化内容。",
      "exp.zs.b3": "整理 30+ 场公司会议纪要，每月维护行业数据库并更新估值模型模板。",
      "exp.zs.t1": "行业研究",
      "exp.zs.t2": "公司调研",
      "exp.zs.t3": "估值建模",

      "proj.section": "研究项目",
      "proj.title": "财务共享对 A 股上市公司风险承担能力的影响研究",
      "proj.badge": "国家级 SRTP 创新项目",
      "proj.meta": "浙江大学管理学院 · 2012–2021 年样本 · 2024.04 – 2025.05",
      "proj.b1": "将研究目标拆解为「指标定义 — 数据来源 — 变量构建 — 模型验证」四个模块。",
      "proj.b2": "用 Python 完成 3000+ 家上市公司数据采集与清洗，构建结构化数据库。",
      "proj.b3": "用 Stata 完成异常值处理与变量标准化，输出阶段性报告与论文终稿。",
      "proj.t1": "Python",
      "proj.t2": "Stata",
      "proj.t3": "实证研究",
      "proj.t4": "数据清洗",
      "proj.s1": "指标定义",
      "proj.s2": "数据来源",
      "proj.s3": "变量构建",
      "proj.s4": "模型验证",
      "proj.stat1": "上市公司样本",
      "proj.stat2": "样本区间",

      "campus.title": "校园经历",
      "campus.c1.org": "浙大丹阳青溪学园分团委",
      "campus.c1.period": "2022.09 – 2023.06",
      "campus.c1.role": "综合评价与素质教育发展中心",
      "campus.c1.b1": "协助分团委日常管理，累计审核学生综素加分文件 100 余份。",
      "campus.c1.b2": "策划每周例会后的团建游戏 10 余次，团结部门同学。",
      "campus.c2.org": "浙江大学心系西部协会",
      "campus.c2.period": "2022.10 – 2023.09",
      "campus.c2.role": "人事部工作人员",
      "campus.c2.b1": "联络支教学校，为支教活动编写策划 10 余次，协调校方与志愿者需求。",
      "campus.c2.b2": "统筹活动预算，处理报销金额万余元。",

      "skills.title": "技能",
      "skills.tech.title": "数据与技术",
      "skills.tech.office": "Excel / PowerPoint / Word",
      "skills.lang.title": "语言",
      "skills.lang.zh": "中文（母语）",
      "skills.lang.en": "英语（雅思 7.0 · 工作语言）",
      "skills.lang.canto": "粤语（基础沟通）",

      "contact.title": "联系我",
      "contact.lead": "对金融方向的实习 / 全职机会持开放态度，欢迎联系。",
      "contact.email": "邮箱",
      "contact.phone": "电话",
      "contact.loc": "地点",
      "contact.locv": "杭州 · 香港",
      "contact.avail": "到岗",
      "contact.availv": "可尽快到岗 · 可实习 6 个月",
      "contact.mailcta": "发邮件联系",
      "contact.resumeen": "英文简历 PDF",

      "footer.built": "Built with vibe coding",
    },

    en: {
      "nav.name": "WANG Yutong",
      "nav.about": "About",
      "nav.edu": "Education",
      "nav.exp": "Experience",
      "nav.proj": "Projects",
      "nav.skills": "Skills",
      "nav.contact": "Contact",

      "hero.name": "WANG Yutong",
      "hero.role": "HKU Master of Finance · ZJU B.Econ (Finance)",
      "hero.pitch": "Finance driven by data and code — experience spanning equity research, investment banking, and fintech. I use Python, SQL and Stata to turn complex information into clear, actionable conclusions.",
      "hero.cta1": "View my experience",
      "hero.cta2": "Download résumé PDF",

      "stat1.label": "Undergraduate GPA",
      "stat1.sub": "Zhejiang University",
      "stat2.label": "IELTS",
      "stat2.sub": "Working proficiency",
      "stat3.label": "Admission Scholarship",
      "stat3.sub": "HKU MFin",
      "stat4.label": "Internships",
      "stat4.sub": "Research · IB · FinTech",

      "about.title": "About",
      "about.loc": "Hangzhou · Hong Kong",
      "about.p1": "I am Wang Yutong, a Master of Finance candidate at the University of Hong Kong, with a B.Econ (Finance Experimental Class) from Zhejiang University.",
      "about.p2": "My experience spans sell-side equity research, investment banking, and fintech products — from building a “macro–industry–firm” research framework down to the details of IPO working papers and system testing. I turn data into executable conclusions with Python, SQL and Stata.",
      "about.p3": "Open to internship and full-time opportunities in finance (research / investment banking / fintech); available to start promptly.",

      "edu.title": "Education",
      "edu.hku.period": "2026.09 – 2027.06",
      "edu.hku.name": "The University of Hong Kong",
      "edu.hku.degree": "Master of Finance (MFin)",
      "edu.hku.desc": "Attended the 2025 HKU Future Leaders Camp; admitted to MFin with an HK$46,000 admission scholarship.",
      "edu.zju.period": "2022.09 – 2026.06",
      "edu.zju.name": "Zhejiang University",
      "edu.zju.degree": "B.Econ, Finance Experimental Class · GPA 3.94/4.3",
      "edu.zju.desc": "Third-Class Scholarship & Academic Excellence Model Student; core courses in statistics, econometrics and investment.",
      "edu.zju.c1": "Statistics",
      "edu.zju.c2": "Econometrics",
      "edu.zju.c3": "Investments",
      "edu.zju.c4": "Python",
      "edu.zju.c5": "Micro / Macroeconomics",
      "edu.zju.c6": "Accounting",

      "exp.title": "Experience",
      "exp.tongyu.org": "Tongyu Information Technology",
      "exp.tongyu.period": "2026.03 – 2026.06",
      "exp.tongyu.role": "Financial Product Intern",
      "exp.tongyu.b1": "Tested new versions of the core financial platform BCT, tracked defects and produced version test reports to keep the system shipping smoothly.",
      "exp.tongyu.b2": "Deeply involved in the self-developed BCT AI launch, evaluating dialogue quality across multiple dimensions and locating model hallucinations and answer inaccuracies to shape iteration plans.",
      "exp.tongyu.b3": "Helped build an AI knowledge-base wiki, standardizing financial domain knowledge and high-frequency Q&A material.",
      "exp.tongyu.t1": "FinTech",
      "exp.tongyu.t2": "QA Testing",
      "exp.tongyu.t3": "AI Evaluation",
      "exp.tongyu.t4": "Knowledge Base",
      "exp.cicc.org": "China International Capital Corporation (CICC)",
      "exp.cicc.period": "2025.09 – 2025.12",
      "exp.cicc.role": "Investment Banking Intern",
      "exp.cicc.b1": "Sorted, updated and filed IPO working papers, building checklists and verification mechanisms to keep materials complete and traceable.",
      "exp.cicc.b2": "Coordinated on-site among corporate finance, legal and intermediary teams across multiple rounds of document collection and review.",
      "exp.cicc.b3": "Tracked and filed 100+ confirmation letters end-to-end, delivering flawlessly under tight schedules.",
      "exp.cicc.t1": "IPO",
      "exp.cicc.t2": "Due Diligence",
      "exp.cicc.t3": "Working Papers",
      "exp.zs.org": "Zheshang Securities & Soochow Securities",
      "exp.zs.period": "2024.07 – 2024.10 / 2025.07 – 2025.10",
      "exp.zs.role": "Industry Research Intern",
      "exp.zs.b1": "Conducted independent industry and company research, building a “macro–industry–firm” analysis framework and drafting structured research reports.",
      "exp.zs.b2": "Designed 10+ roadshow decks, turning complex information into clear visual stories.",
      "exp.zs.b3": "Summarized 30+ meeting minutes; maintained industry databases and updated valuation model templates monthly.",
      "exp.zs.t1": "Industry Research",
      "exp.zs.t2": "Company Research",
      "exp.zs.t3": "Valuation Modeling",

      "proj.section": "Research Project",
      "proj.title": "The Impact of Financial Shared Services on Risk-Taking Capacity of A-share Listed Companies",
      "proj.badge": "National-Level SRTP Innovation Project",
      "proj.meta": "School of Management, Zhejiang University · 2012–2021 sample · 2024.04 – 2025.05",
      "proj.b1": "Broke the research goal into four modules: indicator definition — data sourcing — variable construction — model validation.",
      "proj.b2": "Collected and cleaned data for 3,000+ listed companies with Python, building a structured database.",
      "proj.b3": "Handled outliers and standardized variables in Stata, delivering phased reports and the final paper.",
      "proj.t1": "Python",
      "proj.t2": "Stata",
      "proj.t3": "Empirical Research",
      "proj.t4": "Data Cleaning",
      "proj.s1": "Indicators",
      "proj.s2": "Data",
      "proj.s3": "Variables",
      "proj.s4": "Model",
      "proj.stat1": "Listed-company sample",
      "proj.stat2": "Sample period",

      "campus.title": "Campus",
      "campus.c1.org": "Youth League Committee, Danyang Qingxi College, ZJU",
      "campus.c1.period": "2022.09 – 2023.06",
      "campus.c1.role": "Comprehensive Evaluation Center",
      "campus.c1.b1": "Assisted daily administration and reviewed 100+ student assessment documents.",
      "campus.c1.b2": "Planned 10+ team-building activities after weekly meetings.",
      "campus.c2.org": "Caring for Western China Association, ZJU",
      "campus.c2.period": "2022.10 – 2023.09",
      "campus.c2.role": "Human Resources Staff",
      "campus.c2.b1": "Liaised with rural teaching-support schools and drafted 10+ volunteer-teaching plans.",
      "campus.c2.b2": "Coordinated activity budgets and processed reimbursements of over 10,000 RMB.",

      "skills.title": "Skills",
      "skills.tech.title": "Data & Technical",
      "skills.tech.office": "Excel / PowerPoint / Word",
      "skills.lang.title": "Languages",
      "skills.lang.zh": "Mandarin (native)",
      "skills.lang.en": "English (IELTS 7.0 · working proficiency)",
      "skills.lang.canto": "Cantonese (basic)",

      "contact.title": "Contact",
      "contact.lead": "Open to finance internships and full-time roles — let's talk.",
      "contact.email": "Email",
      "contact.phone": "Phone",
      "contact.loc": "Location",
      "contact.locv": "Hangzhou · Hong Kong",
      "contact.avail": "Availability",
      "contact.availv": "Available to start promptly · up to 6-month internship",
      "contact.mailcta": "Email me",
      "contact.resumeen": "English résumé PDF",

      "footer.built": "Built with vibe coding",
    },
  };

  const ROLES = {
    zh: ["卖方行研", "投资银行", "金融科技", "数据分析"],
    en: ["Equity Research", "Investment Banking", "FinTech", "Data Analytics"],
  };

  let lang = "zh";
  const root = document.documentElement;

  /* ---------- 语言切换 ---------- */
  function applyLang(next) {
    lang = next;
    root.lang = next === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key] != null) el.textContent = I18N[lang][key];
    });
    document.querySelectorAll(".lang-toggle__opt").forEach((opt) => {
      opt.classList.toggle("is-on", opt.getAttribute("data-lang") === lang);
    });
    restartRoles();
  }

  const toggle = document.getElementById("lang-toggle");
  toggle.addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));

  /* ---------- 轮换标语（打字效果） ---------- */
  const rolesEl = document.getElementById("hero-roles");
  let roleIdx = 0;
  let typeTimer = null;

  function restartRoles() {
    roleIdx = 0;
    if (typeTimer) clearInterval(typeTimer);
    const words = ROLES[lang];
    let wordIdx = 0, charIdx = 0, deleting = false;

    rolesEl.textContent = "";
    typeTimer = setInterval(() => {
      const word = words[wordIdx];
      if (!deleting) {
        charIdx++;
        rolesEl.textContent = word.slice(0, charIdx);
        if (charIdx === word.length) { deleting = true; }
      } else {
        charIdx--;
        rolesEl.textContent = word.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
        }
      }
    }, deleting ? 45 : 95);
  }

  /* ---------- 导航滚动状态 ---------- */
  const nav = document.getElementById("nav");
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 12);
    spy();
  }

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__links a");
  function spy() {
    let current = "";
    const offset = 120;
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - offset) current = s.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + current);
    });
  }

  /* ---------- 进入动画 ---------- */
  const revealables = document.querySelectorAll(
    ".section, .hero__actions, .stats, .card, .tl-item, .project, .contact, .skills__group"
  );
  revealables.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    },
    { threshold: 0.12 }
  );
  revealables.forEach((el) => io.observe(el));

  /* ---------- 初始化 ---------- */
  window.addEventListener("scroll", onScroll, { passive: true });
  applyLang("zh");
  restartRoles();
  onScroll();
})();
