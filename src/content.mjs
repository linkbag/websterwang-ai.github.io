export const site = {
  name: "Webster Wang",
  email: "websterwangai@gmail.com",
  github: "https://github.com/linkbag",
  url: "https://websterwang-ai.github.io",
  ui: {
    en: {
      work: "Work",
      about: "About",
      contact: "Contact",
      explore: "Explore the work",
      heroEyebrow: "WEBSTER WANG / PERSONAL PORTFOLIO",
      heroTitle: "Dream Big, Build Fast, <em>Ship Quality</em>",
      heroLead:
        "I build tools for learning, life sciences, personal finance, and teams of AI agents.",
      heroAside: "Curiosity is the common thread.",
      artLearn: "LEARN",
      artBuild: "BUILD",
      artExplore: "EXPLORE",
      artProgress: "ALWAYS IN PROGRESS",
      artFields: "NEUROSCIENCE / BIOTECH / CODE / SNOW",
      top: "Top",
      aboutEyebrow: "A LITTLE ABOUT ME",
      aboutTitle: "A curious mind with a builder's habit.",
      aboutText:
        "Neuroscience PhD. Biotech veteran. Snowboarder. Vibe coder running on 10B+ tokens a month. I turn complex ideas into tools people can actually use.",
      workEyebrow: "SELECTED WORK",
      workTitle: "A collection of things I've built.",
      workLead:
        "Different fields, one impulse: make complex decisions and ideas easier to explore.",
      all: "All projects",
      viewProject: "Explore project",
      visit: "Visit project",
      detailBack: "Back to all projects",
      detailPurpose: "Why it exists",
      detailHighlights: "What it does",
      detailInvolve: "Get involved",
      detailNext: "Up next",
      contactEyebrow: "LET'S CONNECT",
      contactTitle: "Have an idea worth building?",
      contactLead:
        "I’m always interested in thoughtful collaborations, useful tools, and good questions.",
      emailMe: "Email me",
      githubProfile: "GitHub profile",
      screenshot: "Project screenshot",
      figures:
        "Audience and download figures are owner-reported as of September 2026.",
      footerLine: "Made with curiosity. Built to be useful.",
      skip: "Skip to content",
      menu: "Open menu",
      closeMenu: "Close menu",
    },
    zh: {
      work: "作品",
      about: "关于",
      contact: "联系",
      explore: "浏览作品",
      heroEyebrow: "WEBSTER WANG / 个人作品集",
      heroTitle: "敢想，敢做，<em>敢担当</em>",
      heroLead: "我捯饬提高工作学习效率的工具，入世股票研究，出世游戏人生",
      heroAside: "想到新点子，就想动手试试。",
      artLearn: "学习",
      artBuild: "动手",
      artExplore: "探索",
      artProgress: "还在继续",
      artFields: "神经科学 / 生物医药 / 编程 / 滑雪",
      top: "顶部",
      aboutEyebrow: "关于我",
      aboutTitle: "想明白，也想做出来。",
      aboutText:
        "神经科学博士、生物医药老兵、单板滑雪爱好者，也是一位每月燃烧 100 亿+ token 的vibe coding玩家。我喜欢把复杂想法做成真正能用的工具。",
      workEyebrow: "精选作品",
      workTitle: "这些年做的项目。",
      workLead: "有的已经上线，有的还在打磨。点开看看我在做什么。",
      all: "全部项目",
      viewProject: "了解项目",
      visit: "访问项目",
      detailBack: "返回全部作品",
      detailPurpose: "为什么做",
      detailHighlights: "项目亮点",
      detailInvolve: "如何参与",
      detailNext: "下一个项目",
      contactEyebrow: "保持联系",
      contactTitle: "有想法？一起聊聊。",
      contactLead: "想合作、提建议，或者只是打个招呼，都欢迎给我写邮件。",
      emailMe: "发邮件给我",
      githubProfile: "GitHub 主页",
      screenshot: "项目截图",
      figures: "文中的访问量和下载量来自我提供的统计，数据截至 2026 年 9 月。",
      footerLine: "保持好奇，继续动手。",
      skip: "跳转到内容",
      menu: "打开菜单",
      closeMenu: "关闭菜单",
    },
  },
  categories: [
    {
      id: "biopharma",
      en: "Biopharma",
      zh: "生物医药",
      noteEn: "Evidence in context",
      noteZh: "让证据支持研发与战略",
    },
    {
      id: "learning",
      en: "Learning tools",
      zh: "学习工具",
      noteEn: "Make knowledge tangible",
      noteZh: "换个方式学",
    },
    {
      id: "finance",
      en: "Personal finance research",
      zh: "股票研究",
      noteEn: "Explore the evidence",
      noteZh: "排名之外，也看依据",
    },
    {
      id: "ai",
      en: "AI orchestration",
      zh: "AI 智能体协作",
      noteEn: "Teams that can be seen",
      noteZh: "谁在做什么，一眼看清",
    },
    {
      id: "published",
      en: "Published websites & apps",
      zh: "已上线网站与应用",
      noteEn: "Out in the world",
      noteZh: "已经有人在用",
    },
    {
      id: "next",
      en: "More to come",
      zh: "敬请期待",
      noteEn: "Tools you can try",
      noteZh: "可以在线使用的工具",
    },
  ],
  projects: [
    {
      slug: "peervine",
      category: "published",
      index: "01",
      color: "mint",
      media: "screen",
      image: {
        en: "/assets/media/peervine-en.png",
        zh: "/assets/media/peervine-zh.png",
      },
      status: { en: "LIVE WEBSITE", zh: "已上线" },
      metric: { en: "50+ verified mentors", zh: "50 多位认证导师" },
      tags: { en: ["Mentorship", "Education"], zh: ["升学咨询", "教育"] },
      actions: [
        {
          en: "Visit PeerVine",
          zh: "访问 PeerVine",
          url: "https://peervine.org/",
          primary: true,
        },
        {
          en: "Become a mentor",
          zh: "申请成为导师",
          url: "https://peervine.org/",
          primary: false,
        },
      ],
      en: {
        title: "PeerVine",
        line: "Real mentors. Practical paths to dream schools.",
        summary:
          "PeerVine connects students with mentors who have firsthand experience in the programs they hope to join. With more than 50 verified mentors, it offers personal guidance on choosing schools, preparing applications, and navigating the path ahead.",
        purpose:
          "Choosing a school and preparing an application can feel opaque. PeerVine makes it easier to find a person who has already walked a similar path and can offer relevant, personal guidance.",
        highlights: [
          "A growing network of 50+ verified mentors",
          "Direct guidance on programs and applications",
          "One-to-one conversations grounded in lived experience",
        ],
        involvement:
          "Browse mentors if you are planning your next academic step, or join the network if you have experience worth sharing.",
        alt: "PeerVine homepage with mentor search and verified mentor count",
      },
      zh: {
        title: "PeerVine",
        line: "找走过这条路的人，聊聊下一步。",
        summary:
          "PeerVine 帮学生找到在目标院校或项目有亲身经历的导师。平台目前有 50 多位认证导师，可以聊选校、申请准备，也可以听听过来人的经验。",
        purpose:
          "申请学校时，公开信息不少，贴近自己情况的建议却不好找。PeerVine 想把学生和有亲身经历的导师连起来，让选择更有底。",
        highlights: [
          "平台已有 50 多位认证导师",
          "可以聊选校和申请准备",
          "和过来人一对一交流",
        ],
        involvement:
          "正在准备申请？先找位导师聊聊。如果你也走过这条路，欢迎加入导师团队。",
        alt: "PeerVine 首页，展示导师搜索和认证导师数量",
      },
    },
    {
      slug: "gradchoice",
      category: "published",
      index: "02",
      color: "blue",
      media: "screen",
      image: {
        en: "/assets/media/gradchoice-en.png",
        zh: "/assets/media/gradchoice-zh.png",
      },
      status: { en: "LIVE WEBSITE", zh: "已上线" },
      metric: { en: "50K+ visitors", zh: "超 5 万人访问" },
      tags: {
        en: ["Higher education", "Open source"],
        zh: ["高等教育", "开源"],
      },
      actions: [
        {
          en: "Visit GradChoice",
          zh: "访问研选",
          url: "https://gradchoice.org/",
          primary: true,
        },
        {
          en: "View source",
          zh: "查看源码",
          url: "https://github.com/linkbag/GradChoice",
          primary: false,
        },
      ],
      en: {
        title: "GradChoice",
        line: "Know the mentor, not just the program.",
        summary:
          "GradChoice is a free platform for anonymous reviews of graduate supervisors across programs worldwide. Students can share more than a score: mentoring, working conditions, research support, stipends, and academic ethics. Since launching in Q2 2026, the site has welcomed more than 50,000 visitors. The aim is to help future students choose with fuller information and protect their academic growth and well-being.",
        purpose:
          "A supervisor shapes years of research and daily life. GradChoice gives students a place to learn about the whole experience of working with one before committing to a program.",
        highlights: [
          "Anonymous accounts of the full graduate experience",
          "Reviews covering mentoring, well-being, resources, stipends, and ethics",
          "Free access, with source code open for public scrutiny",
        ],
        involvement:
          "Look up a supervisor, share a thoughtful account of your experience, or help improve the open source platform.",
        alt: "GradChoice homepage with supervisor search and platform mission",
      },
      zh: {
        title: "研选 GradChoice",
        line: "选导师，别只看研究方向。",
        summary:
          "研选 GradChoice 是一个面向全球研究生项目的免费导师匿名评价平台。这里不只给导师打分，也能聊指导方式、工作强度、科研资源、津贴和学术规范。自 2026 年第二季度上线以来，网站已有超过 5 万人访问。希望后来的人选导师时多些依据，读研少踩些坑。",
        purpose:
          "读研不只是选课题。导师怎么带学生、实验室是什么氛围、科研和生活能不能兼顾，都可能影响接下来的几年。研选希望让这些不容易打听到的经历有地方被认真分享。",
        highlights: [
          "匿名分享完整的读研经历",
          "从指导、工作强度到资源、津贴和学术规范，都能聊",
          "免费使用，代码开源",
        ],
        involvement:
          "可以查导师，也可以匿名写下自己的经历；如果想帮忙完善平台，欢迎到 GitHub 看看。",
        alt: "研选首页，展示导师搜索与平台理念",
      },
    },
    {
      slug: "tap-to-learn",
      category: "published",
      index: "03",
      color: "cyan",
      media: "phone",
      image: {
        en: "/assets/media/tap-lookup.jpg",
        zh: "/assets/media/tap-lookup.jpg",
      },
      imageSecondary: "/assets/media/tap-example.jpg",
      status: { en: "ANDROID APP", zh: "安卓应用" },
      metric: { en: "20+ countries", zh: "用户来自 20 多个国家" },
      tags: {
        en: ["Language learning", "Android"],
        zh: ["语言学习", "Android"],
      },
      actions: [
        {
          en: "Get it on Google Play",
          zh: "前往 Google Play",
          url: "https://play.google.com/store/apps/details?id=com.lingualens.app",
          primary: true,
        },
      ],
      en: {
        title: "Tap to Learn",
        line: "Read it on screen. Learn it on the spot.",
        summary:
          "Tap to Learn lets Android users look up words while reading across apps. When a screen will not let you select text, OCR can read the words for you. Save what you find, then revisit it with flashcards and quizzes. Since its Q2 2026 launch, the app has approached 500 downloads from users in more than 20 countries.",
        purpose:
          "New words appear during the things we already read. Tap to Learn lets that moment of curiosity become a useful lookup and a future review opportunity.",
        highlights: [
          "Use OCR to read words even when on-screen text cannot be selected",
          "Save vocabulary for flashcards and quizzes",
          "Learn in the context of everyday reading",
        ],
        involvement:
          "Install the app on Android and send feedback about the words, screens, or learning moments you want it to handle better.",
        alt: "Tap to Learn Android word lookup screen",
      },
      zh: {
        title: "Tap to Learn",
        line: "屏幕上的生词，选不中也能查。",
        summary:
          "Tap to Learn 是一款 Android 查词与背词工具。在别的应用里读到生词，可以随手查；遇到无法选中文字的页面，还能用 OCR 识别屏幕上的词。查过的词可以存进生词本，用卡片和小测复习。自 2026 年第二季度上线以来，下载量接近 500 次，用户来自 20 多个国家。",
        purpose:
          "生词往往是在读东西时碰到的。Tap to Learn 想让查词和复习接在一起，不用为了记一个词专门切换学习场景。",
        highlights: [
          "文字选不中时，也能用 OCR 识别屏幕上的词",
          "生词本、记忆卡片和小测",
          "边读边学，不脱离原来的语境",
        ],
        involvement:
          "如果你用 Android，欢迎下载试试。碰到不好查的页面或想改进的地方，也欢迎告诉我。",
        alt: "Tap to Learn 安卓应用的单词查询界面",
      },
    },
    {
      slug: "neuroaxis",
      category: "learning",
      index: "04",
      color: "violet",
      media: "screen",
      image: {
        en: "/assets/media/neuroaxis.png",
        zh: "/assets/media/neuroaxis.png",
      },
      video: {
        src: "/assets/media/neuroaxis-demo.mp4",
        duration: "00:35",
      },
      status: { en: "LIVE WEBSITE", zh: "已上线" },
      metric: { en: "3D + 2D atlas", zh: "三维模型 + 二维切面" },
      tags: {
        en: ["Neuroanatomy", "Interactive atlas"],
        zh: ["神经解剖", "交互图谱"],
      },
      actions: [
        {
          en: "Open live NeuroAxis",
          zh: "在线体验 NeuroAxis",
          url: "https://linkbag.github.io/neuroaxis-atlas/",
          primary: true,
        },
        {
          en: "View source",
          zh: "查看源码",
          url: "https://github.com/linkbag/neuroaxis-atlas",
          primary: false,
        },
      ],
      en: {
        title: "NeuroAxis",
        line: "Explore the brain from structure to function.",
        summary:
          "NeuroAxis is a completely free, browser-based 3D neuroanatomy atlas. Select structures in the model, follow synchronized 2D sections, and connect anatomy with clinical syndromes and reference notes. The public tool is live, with anatomy and imagery refinements underway.",
        purpose:
          "Neuroanatomy becomes easier to reason about when the spatial model, sectional view, and clinical context can be explored together. NeuroAxis brings those views into one workspace.",
        highlights: [
          "Selectable 3D structures and anatomical layers",
          "2D sections synchronized with the model",
          "Clinical syndromes and structure-level reference notes",
        ],
        involvement:
          "Try the live atlas for free, explore the public source, and share feedback or collaboration ideas as I refine the anatomy and imagery.",
        alt: "NeuroAxis 3D brain atlas with selected putamen and synchronized section",
      },
      zh: {
        title: "NeuroAxis",
        line: "三维模型和二维切面，对着看才更明白。",
        summary:
          "NeuroAxis 是一款完全免费、可直接在浏览器中使用的三维神经解剖图谱。你可以点选模型中的结构，对照同步的二维切面，再结合临床综合征和参考资料理解它们。网页版现已开放，解剖内容与影像仍在持续完善。",
        purpose:
          "只看平面图，很难在脑中拼出完整结构。NeuroAxis 把三维模型、切面和临床线索放在一起，方便来回对照。",
        highlights: [
          "点选三维结构，查看解剖层次",
          "二维切面跟着模型同步变化",
          "结合临床综合征和参考资料学习",
        ],
        involvement:
          "欢迎免费体验在线图谱、查看公开源码，并分享反馈或合作想法；解剖内容与影像仍在持续完善。",
        alt: "NeuroAxis 三维脑图谱，展示选中的壳核和同步切面",
      },
    },
    {
      slug: "diffusionatlas",
      category: "learning",
      index: "05",
      color: "mint",
      media: "screen",
      image: {
        en: "/assets/media/diffusionatlas.png",
        zh: "/assets/media/diffusionatlas.png",
      },
      status: { en: "ONLINE VERSION PLANNED", zh: "网页版筹备中" },
      metric: { en: "One idea → growing map", zh: "从一个概念慢慢展开" },
      tags: { en: ["Knowledge graph", "Learning"], zh: ["知识图谱", "学习"] },
      actions: [
        {
          en: "Ask about availability",
          zh: "了解项目进展",
          url: "mailto:websterwangai@gmail.com?subject=DiffusionAtlas%20availability",
          primary: true,
        },
      ],
      en: {
        title: "DiffusionAtlas",
        line: "One idea. A map that knows where to grow.",
        summary:
          "DiffusionAtlas begins with one concept and grows a knowledge graph as you explore. Graph theory keeps relationships and prerequisites in view; diffusion mapping gives related ideas a spatial home; personalized PageRank helps suggest what to study next. The map stays small at first, then opens up in 2D or 3D. An online version is planned.",
        purpose:
          "A useful learning map should reveal just enough to guide the next step. DiffusionAtlas grows with the learner's exploration while keeping relationships and prerequisites visible.",
        highlights: [
          "Grow a graph from one familiar concept",
          "Use diffusion mapping to explore related ideas in 3D",
          "Find the next concept with personalized PageRank and prerequisite checks",
        ],
        involvement:
          "Contact me about access or share a subject area where a growing knowledge map would help you learn.",
        alt: "DiffusionAtlas concept graph with connected learning nodes",
      },
      zh: {
        title: "DiffusionAtlas",
        line: "从一个概念出发，让知识慢慢连成图。",
        summary:
          "DiffusionAtlas 从一个概念起步，随着你的探索长成知识图谱。它用图论梳理概念关系和前置知识，用扩散映射把相关概念摆进三维空间，再用个性化 PageRank 帮你寻找下一步。起初只给你一小张图，想往哪学，再往哪展开；也可以切到二维视图。网页版还在筹备中。",
        purpose:
          "一开始就铺满屏幕的知识点，很容易让人迷路。这张图会跟着你的探索慢慢展开，同时保留概念之间的联系，方便决定下一步学什么。",
        highlights: [
          "从熟悉的概念开始，边学边扩展",
          "用扩散映射看清相关知识在三维空间里的位置",
          "结合前置知识和个性化 PageRank 推荐下一步",
        ],
        involvement:
          "想了解试用方式，或者有特别想学的领域，都可以给我写邮件。",
        alt: "DiffusionAtlas 知识图谱，展示相连的学习概念",
      },
    },
    {
      slug: "aperture",
      category: "biopharma",
      index: "06",
      color: "blue",
      media: "screen",
      image: {
        en: "/assets/aperture/aperture-introduction-poster.png?v=tour21",
        zh: "/assets/aperture/aperture-introduction-poster.png?v=tour21",
      },
      video: {
        src: "/assets/aperture/aperture-introduction.mp4?v=tour21",
        duration: "2:02",
        width: 1920,
        height: 1080,
        preload: "none",
        captions: [
          { lang: "en", label: "English", src: "/assets/aperture/aperture-introduction.en.vtt?v=tour21" },
          { lang: "zh-CN", label: "中文", src: "/assets/aperture/aperture-introduction.zh-CN.vtt?v=tour21" },
        ],
        credit: {
          title: "Simplicity",
          artist: "Scott Buckley",
          url: "https://www.scottbuckley.com.au/library/simplicity/",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          details: "/assets/aperture/aperture-introduction-credits.txt?v=tour21",
        },
      },
      status: { en: "PRODUCT DEMO", zh: "产品演示" },
      metric: { en: "Competitive intelligence · 2-minute tour", zh: "竞争情报 · 两分钟产品导览" },
      tags: {
        en: ["Competitive intelligence", "Biopharma strategy", "AI copilot"],
        zh: ["竞争情报", "生物医药战略", "AI 研究助手"],
      },
      actions: [
        {
            en: "Open Aperture",
            zh: "打开 Aperture",
            url: "/aperture/",
            showOnCard: true,
          primary: true,
        },
          {
            en: "Request a demo",
            zh: "预约产品演示",
            url: "mailto:websterwangai@gmail.com?subject=Aperture%20demo",
          },
      ],
      en: {
        title: "Aperture",
        line: "Map a competitive landscape and follow the evidence behind each program.",
        summary:
          "Which bispecific antibodies should a myeloma team track alongside elranatamab? Follow an analyst from the first question through a source-linked landscape, trial timelines, clinical benchmarks, and a PowerPoint for the strategy meeting.",
        purpose:
          "A strategy team needs to know which rivals matter, what evidence supports the comparison, and what to investigate next. Aperture keeps those decisions in one workspace, with an AI consultant available as the questions change.",
        highlights: [
          "Brief the AI consultant, review its proposed scope, and build a shortlist around a reference drug",
          "Group programs by target, compare trial timelines, and track milestones on the catalyst calendar",
          "Inspect the patient population behind a benchmark and rank rivals by market entry, enrollment, or molecular similarity",
          "Ask the copilot about a target difference, review the answer, and share the work as a dashboard or editable PowerPoint",
        ],
        involvement:
          "The tour uses Aperture 2.1 and public multiple myeloma studies. Contact me for a demonstration around a competitive intelligence question your team is working on.",
        alt: "Aperture’s trial timeline for four multiple myeloma bispecific antibodies, grouped by target",
      },
      zh: {
        title: "Aperture",
        line: "梳理竞争格局，追溯每个项目背后的研究证据。",
        summary:
          "以 elranatamab 为参照，多发性骨髓瘤团队还应该关注哪些双特异性抗体？这段导览从分析师的第一个问题讲起，依次展示有来源可查的竞争格局、试验时间轴、临床基准，以及策略会议使用的 PowerPoint。",
        purpose:
          "做策略研究，团队需要判断哪些竞品值得关注、比较的依据是什么、下一步该查什么。Aperture 把这些工作放进同一个工作台，分析师也可以随时向 AI 顾问追问。",
        highlights: [
          "向 AI 顾问交代任务，审阅研究范围，围绕参照药物建立竞品清单",
          "按靶点查看竞争格局，对照试验时间轴，在催化事件日历中跟踪里程碑",
          "核查临床结果对应的患者人群，从市场进入、患者招募或分子相似性三个角度排列竞品",
          "请助手解释靶点差异，复核回答，分享看板或导出可编辑的 PowerPoint",
        ],
        involvement:
          "本片在 Aperture 2.1 中使用多发性骨髓瘤的公开研究资料。欢迎联系我，围绕你团队正在研究的竞争情报问题预约演示。",
        alt: "Aperture 试验时间轴按靶点展示四款多发性骨髓瘤双特异性抗体的研究",
      },
    },
    {
      slug: "siteselection",
      category: "biopharma",
      index: "07",
      color: "blue",
      media: "screen",
      image: {
        en: "/assets/media/siteselection.png",
        zh: "/assets/media/siteselection.png",
      },
      status: { en: "ONLINE VERSION PLANNED", zh: "网页版筹备中" },
      metric: { en: "Map + evidence", zh: "地图和中心资料一起看" },
      tags: {
        en: ["Clinical trials", "Site research"],
        zh: ["临床试验", "中心筛选"],
      },
      actions: [
        {
          en: "Ask about the tool",
          zh: "了解工具进展",
          url: "mailto:websterwangai@gmail.com?subject=SiteSelection%20tool",
          primary: true,
        },
      ],
      en: {
        title: "SiteSelection",
        line: "Put clinical trial sites on the map—and the evidence beside them.",
        summary:
          "SiteSelection brings authorized IQVIA DQS site exports and public ClinicalTrials.gov study information into an interactive map. It helps teams examine geography, site experience, and competing studies, then organize a shortlist for further review. The tool is intended to be free; an online version is planned.",
        purpose:
          "Site selection draws on multiple datasets and judgments. SiteSelection places those inputs side by side so a team can review its candidates with a clearer trail of evidence.",
        highlights: [
          "Interactive map and site-level inspection",
          "Study context from ClinicalTrials.gov",
          "Filtering, prioritization, and exportable shortlists",
        ],
        involvement:
          "Contact me about availability. To use your own data, you will need access to the relevant IQVIA DQS export.",
        alt: "Clinical Trial Site Selection Map with trial site markers and study details",
      },
      zh: {
        title: "SiteSelection",
        line: "临床试验选中心，先把数据摊开看。",
        summary:
          "SiteSelection 是临床试验中心筛选工具。它把经授权使用的 IQVIA DQS 数据和 ClinicalTrials.gov 的公开信息放到同一张地图上，方便比较中心位置、过往试验经验和同期试验情况，并整理候选名单。计划免费提供，网页版还在筹备中。",
        purpose:
          "选中心不能只看一个排名。团队还要了解位置、经验和周边试验情况；把这些资料放在一起，才方便讨论和复核。",
        highlights: [
          "在地图上查看中心和详细资料",
          "对照 ClinicalTrials.gov 的公开试验信息",
          "筛选中心并导出候选名单",
        ],
        involvement:
          "想了解工具进展，可以给我发邮件。若要分析自己的 DQS 数据，需要先确认有相应的数据使用权限。",
        alt: "临床试验中心选择地图，展示中心标记和试验详情",
      },
    },
    {
      slug: "us-stockselector",
      category: "finance",
      index: "08",
      color: "lime",
      media: "screen",
      image: {
        en: "/assets/media/us-stockselector.png",
        zh: "/assets/media/us-stockselector.png",
      },
      status: { en: "RESEARCH PROJECT", zh: "研究项目" },
      metric: { en: "Public-data research", zh: "基于公开数据的美股研究" },
      tags: {
        en: ["US equities", "Research dashboard"],
        zh: ["美股", "股票研究"],
      },
      actions: [
        {
          en: "Join free stock updates",
          zh: "免费订阅股票更新",
          url: "mailto:websterwangai@gmail.com?subject=US%20StockSelector%20updates",
          primary: true,
        },
      ],
      en: {
        title: "US StockSelector",
        line: "US equity research with the evidence in view.",
        summary:
          "US StockSelector combines public company data, valuation, quality, momentum, and market context into a daily research dashboard. It presents ranked candidates alongside data quality and investability checks so each result can be examined in context. Email me to join a free list for daily or weekly updates and ticker recommendations.",
        purpose:
          "A ranking is more useful when its inputs and limits are easy to inspect. US StockSelector brings the underlying research, market setting, and data checks into the same daily view.",
        highlights: [
          "Daily research rankings from public data",
          "Quality, valuation, momentum, and market context",
          "Visible data-health and investability checks",
        ],
        involvement:
          "Email me to join the free subscription list for daily or weekly research updates and ticker recommendations.",
        alt: "US StockSelector daily overview dashboard and market environment gauge",
      },
      zh: {
        title: "US StockSelector",
        line: "美股筛选，先看依据，再看排名。",
        summary:
          "US StockSelector 每天汇总公开公司数据，结合估值、企业质量、动量和市场环境整理候选股票。看板也会显示数据是否完整、股票是否符合基本交易条件，方便回头核对每只股票为什么进入名单。想免费收到每日或每周的研究更新和候选股票推荐，发邮件给我即可加入订阅名单。",
        purpose:
          "我希望筛选结果不只是一个分数。把数据来源、市场环境和检查结果放在同一页，才更容易判断一只股票值不值得继续研究。",
        highlights: [
          "每天更新基于公开数据的研究名单",
          "结合估值、企业质量、动量和市场环境",
          "能查看数据完整性与交易条件检查",
        ],
        involvement: "想免费收到每日或每周的研究更新和候选股票推荐？发邮件给我，加入订阅名单。",
        alt: "US StockSelector 每日总览看板和市场环境仪表图",
      },
    },
    {
      slug: "a-share-stockselector",
      category: "finance",
      index: "09",
      color: "orange",
      media: "screen",
      image: {
        en: "/assets/media/ashare-stockselector.png",
        zh: "/assets/media/ashare-stockselector.png",
      },
      status: { en: "RESEARCH PROJECT", zh: "研究项目" },
      metric: { en: "CSI 800 universe", zh: "中证 800 股票池" },
      tags: {
        en: ["A-shares", "Research dashboard"],
        zh: ["A 股", "股票研究"],
      },
      actions: [
        {
          en: "Join free stock updates",
          zh: "免费订阅股票更新",
          url: "mailto:websterwangai@gmail.com?subject=A-share%20StockSelector%20updates",
          primary: true,
        },
      ],
      en: {
        title: "A-share StockSelector",
        line: "China market research built around A-share realities.",
        summary:
          "A-share StockSelector researches the CSI 800 universe using China-oriented market data and a Chinese-language dashboard. Its scoring and review flow accounts for local conditions such as suspensions and price limits, making the evidence behind a candidate easier to inspect. Email me to join a free list for daily or weekly updates and ticker recommendations.",
        purpose:
          "A-share research needs to reflect the way the local market actually works. This tool keeps China-specific data, trading conditions, and candidate evidence together in one review flow.",
        highlights: [
          "Research across the CSI 800 universe",
          "China-oriented data sources and Chinese dashboard",
          "Checks for suspensions and price-limit conditions",
        ],
        involvement:
          "Email me to join the free subscription list for daily or weekly research updates and ticker recommendations.",
        alt: "A-share StockSelector Chinese dashboard with market status and candidate overview",
      },
      zh: {
        title: "A-share StockSelector",
        line: "筛 A 股，也要懂 A 股的规则。",
        summary:
          "A-share StockSelector 以中证 800 成分股为研究范围，结合中国市场的数据和交易规则制作中文看板。筛选时会把停牌、涨跌停等情况考虑进去，也能看到候选股票的相关依据。想免费收到每日或每周的研究更新和候选股票推荐，发邮件给我即可加入订阅名单。",
        purpose:
          "A 股的交易规则会直接影响股票能不能买卖。研究候选名单时，应该把这些限制和筛选依据一起看。",
        highlights: [
          "以中证 800 成分股为研究范围",
          "中文看板，展示候选股票的筛选依据",
          "考虑停牌、涨跌停等交易限制",
        ],
        involvement: "想免费收到每日或每周的研究更新和候选股票推荐？发邮件给我，加入订阅名单。",
        alt: "A-share StockSelector 中文看板，展示市场状态和候选股票概览",
      },
    },
    {
      slug: "dsh-ai-swarm",
      category: "ai",
      index: "10",
      color: "lime",
      media: "screen",
      image: {
        en: "/assets/media/dsh-ai-swarm.png",
        zh: "/assets/media/dsh-ai-swarm.png",
      },
      status: { en: "OPEN SOURCE", zh: "开源项目" },
      metric: { en: "~6K recent downloads", zh: "最近一个月约 6,000 次下载" },
      tags: {
        en: ["AI agents", "Orchestration"],
        zh: ["AI 智能体", "任务编排"],
      },
      installCommand: "dsh plugin --profile web add dsh-swarm-orchestrator",
      actions: [
        {
          en: "Get it on npm",
          zh: "前往 npm 安装",
          url: "https://www.npmjs.com/package/dsh-swarm-orchestrator",
          primary: true,
        },
        {
          en: "View source",
          zh: "查看源码",
          url: "https://github.com/linkbag/dsh-swarm-orchestrator",
          primary: false,
        },
      ],
      en: {
        title: "DSH Swarm Orchestrator",
        line: "One goal. A visible team of AI agents.",
        summary:
          "DSH Swarm Orchestrator turns a goal into a coordinated task graph inside DeepSeek Harness. Role-specific agents work in parallel where dependencies allow, pass through review gates, and show their progress on a live board. Published on npm as dsh-swarm-orchestrator, it recorded roughly 6,000 downloads in a recent month, according to the owner-reported figure.",
        purpose:
          "Complex work benefits from clear roles, visible progress, and a review step. DSH Swarm Orchestrator makes that coordination part of the agent workflow inside DeepSeek Harness.",
        highlights: [
          "Task graphs with parallel work where dependencies allow",
          "Role-specific models and review gates",
          "Live board and flow view for progress",
        ],
        involvement:
          "Install the published npm package into your DeepSeek Harness web profile with the command below, then restart dsh web. Try it on a real goal and share feedback through the repository.",
        alt: "DSH Swarm Orchestrator flow board with parallel agent tasks and review stages",
      },
      zh: {
        title: "DSH Swarm Orchestrator",
        line: "多个 AI 智能体一起干活，谁在做什么一眼看清。",
        summary:
          "DSH Swarm Orchestrator 是 DeepSeek Harness 的开源任务编排插件，在 npm 上的包名是 dsh-swarm-orchestrator。给它一个目标，它会拆出有先后关系的任务，让不同角色的智能体分工推进；看板上能看到进度和审核结果。根据我提供的数据，最近一个月下载量约 6,000 次。",
        purpose:
          "多智能体一起做复杂任务，最怕分工和进度说不清。这个插件把任务、依赖关系和审核步骤都摆到明处。",
        highlights: [
          "按任务依赖安排并行工作",
          "给不同角色配置模型和审核步骤",
          "用看板和流程图跟踪进度",
        ],
        involvement:
          "用下面这条命令把 npm 上的插件装进 DeepSeek Harness 的 web 配置，重启 dsh web 后就能试用。遇到问题或有改进建议，欢迎到 GitHub 留言。",
        alt: "DSH Swarm Orchestrator 流程看板，展示并行任务和审核阶段",
      },
    },
    {
      slug: "indie-games",
      category: "next",
      index: "11",
      color: "violet",
      media: "screen",
      image: { en: "/assets/showcase/lantern-editor-en.webp", zh: "/assets/showcase/lantern-editor-zh.webp" },
      status: { en: "BROWSER EDITOR", zh: "在线编辑器" },
      metric: { en: "Indie game development tool", zh: "独立游戏开发工具" },
      tags: { en: ["Visual authoring", "English & Chinese", "Browser games"], zh: ["可视化创作", "中英双语", "网页游戏"] },
      actions: [
        {
          en: "Open Lantern Studio",
          zh: "打开灯笼工作室",
          url: { en: "/lantern-studio/?lang=en", zh: "/lantern-studio/?lang=zh" },
          primary: true,
          showOnCard: true,
        },
      ],
      en: {
        title: "Lantern Studio",
        line: "A browser-based game editor for creating visual novels, puzzles and small RPGs.",
        summary:
          "Choose from nine game formats and build your first scene in English or Chinese. Write dialogue and playtest locally, or invite co-authors and reviewers to a shared workspace by link or QR code. Export an editable backup or a game that plays offline.",
        purpose:
          "The idea grew out of a conversation at an indie game meetup in China. I wanted someone with a story in mind to be able to build the first playable scene in their own language, even if they had never written code.",
        highlights: [
          "Build two endings, open the Materials library to add your own artwork, audio or video, and test what the player sees. The beginner guide takes you through exporting a playable game and an editable backup.",
          "Describe a game or a scene change to Copilot and play its proposal before applying it. Choose a provider and reasoning effort on supported models. Invite friends to review or edit, and decide who may use each shared key.",
          "Create a stage drama with illustrated witness cards, recorded dialogue and endings that remember a choice from the opening scene. Write one scene at a time or bring a longer script in from a spreadsheet.",
          "Use the professional workspace to edit project source data and inspect detailed build diagnostics.",
        ],
        involvement:
          "Open Lantern Studio and choose “Create a two-ending game” to write your first decision. If you have a different idea in mind, choose “Explore game formats” and start a blank project. You can create, test and export without an account.",
        alt: "Lantern Studio’s English storyboard editor for an untitled project, showing the scene outline, dialogue and editing tools",
      },
      zh: {
        title: "灯笼工作室 · Lantern Studio",
        line: "一款在浏览器里创作视觉小说、解谜游戏和小型角色扮演游戏的编辑器。",
        summary:
          "从九种游戏类型中选择一种，用中文或英文搭建第一个场景。可以在本机写对白、随时试玩，也可以用邀请链接或二维码，请伙伴加入共享工作区一起创作、审阅。完成后可导出可编辑的备份或离线游戏。",
        purpose:
          "这个想法来自一次国内独立游戏聚会。我希望有故事想讲的人，即使从没写过代码，也能用自己熟悉的语言，亲手做出第一个能玩的场景。",
        highlights: [
          "从一个选择和两个结局起步，到素材库加入自己的图片、声音或视频，在试玩中查看效果。新手指引会带你导出可玩的游戏和可继续修改的工程备份。",
          "把游戏创意或场景修改告诉 AI 助手，先试玩再应用。可以选择服务商，为支持的模型调节推理强度，也可以邀请伙伴审阅或共同编辑，并指定谁能使用共享密钥。",
          "用互动短剧编写分幕故事，给证词卡片配上肖像和录音，让开场的选择在谢幕时得到回应。可以逐场写，也可以从电子表格分批导入长剧本。",
          "切换到专业模式，可以直接修改工程源码、查看详细构建诊断。",
        ],
        involvement: "打开灯笼工作室，点击「制作双结局游戏」，写下玩家面临的第一个决定。想做别的类型，可以点击「探索游戏类型」，从空白工程开始。制作、试玩和导出都无需注册。",
        alt: "灯笼工作室中文版分镜编辑器，显示未命名工程的场景列表、对白和编辑工具",
      },
    },
  ],
};
