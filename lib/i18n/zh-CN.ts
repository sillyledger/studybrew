// Simplified Chinese (简体中文) text. This is the ONLY file with Chinese copy:
// review and edit it here. It must match the shape of en.ts (the Dict type), so
// TypeScript will tell you if a key is missing or misspelled.
//
// Style: simple, friendly Chinese for A1–A2 English learners in mainland China.
// Short sentences, "你" not "您", no stiff marketing words. English learning
// content (sample sentences, definitions, deck names) stays English on purpose.

import type { Dict } from "./en";

export const zhCN: Dict = {
  site: {
    title: "Study Brew",
    description: "给英语学习者的笔记 App。点一个单词看意思，收藏它，之后再复习。还有免费的故事和短文。",
    ogLocale: "zh_CN",
  },

  notFound: {
    title: "找不到这个页面",
    body: "这个页面不存在，或者已经搬走了。",
    home: "回到首页 →",
  },

  common: {
    signUpFree: "免费注册",
    seeRoadmap: "查看路线图",
    signupsOpenSoon: "即将开放注册",
    seePricing: "查看价格",
    soon: "即将推出",
    tryDemo: "试用演示",
  },

  nav: {
    logoAlt: "Study Brew 标志",
    beta: "Beta",
    betaTitle: "Study Brew 正在公测",
    product: "功能",
    audience: "适合谁",
    stories: "故事",
    topics: "话题",
    practice: "练习",
    pricing: "价格",
    roadmap: "路线图",
    help: "帮助",
    contact: "联系我们",
    logIn: "登录",
    signUpFree: "注册",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    viewAllFeatures: "查看全部功能 →",
    soon: "即将推出",
    inDevelopment: "开发中",
    language: "语言",
    practiceItems: {
      wordGame: { label: "猜词游戏", sub: "找出缺少的单词" },
      flashcards: { label: "单词卡", sub: "免费卡组，先热热身" },
      tongueTwisters: { label: "绕口令", sub: "30 个经典练习" },
      minimalPairs: { label: "相近发音", sub: "听出细微的不同" },
    },
  },

  menu: {
    "tap-a-word": {
      title: "点词即查",
      line: "直接在文章里看词义，再收藏。",
      previewText: "Study Brew 就是围绕这个功能做的。",
      previewLink: "了解更多",
    },
    dictionary: {
      title: "词典",
      line: "有简单和进阶两种释义，由学习者的选择来排序。",
      previewText: "大家选得越多，释义就越好。",
      previewLink: "了解更多",
    },
    "notes-and-import": {
      title: "笔记和导入",
      line: "导入链接、文件、PDF 或文字。",
      previewText: "你读的任何英文，都能变成一篇笔记。",
      previewLink: "了解更多",
    },
    "words-and-review": {
      title: "单词和复习",
      line: "你收藏的每个单词，到时间就会回来复习。",
      previewText: "每天几分钟，慢慢装满你的杯子。",
      previewLink: "了解更多",
    },
    flashcards: {
      title: "单词卡",
      line: "自己做卡组，或从我们的卡组开始。",
      previewText: "学习一个卡组，或导出成 CSV 或 Excel。",
      previewLink: "了解更多",
    },
    "stories-and-reads": {
      title: "故事和短文",
      line: "分级故事带音频，还有英文短文可读。",
      previewText: "由一位同样在学英语的人录音，不是 AI 的声音。",
      previewLink: "了解更多",
    },
    learners: {
      title: "世界各地的学习者",
      line: "阅读、听故事，记住遇到的单词。",
      previewText: "免费开始。没有 AI，没有广告。",
      previewLink: "了解更多",
    },
    "mainland-china": {
      title: "中国大陆的学习者",
      line: "不用 VPN，可以用支付宝付款。",
      previewText: "从第一天起，就为在中国使用而做。",
      previewLink: "了解更多",
    },
    students: {
      title: "学生",
      line: "把课堂文章和 PDF 变成要复习的单词。",
      previewText: "你的课堂文章，你的单词。",
      previewLink: "了解更多",
    },
    parents: {
      title: "家长",
      line: "给孩子的简单英文故事，带音频。",
      previewText: "给孩子和家长的平静故事，英文很简单。",
      previewLink: "了解更多",
    },
    tutors: {
      title: "英语老师",
      line: "每位学生一个私人文件夹。",
      previewText: "做第一批试用的人。",
      previewLink: "加入等候名单",
    },
  },

  previews: {
    saveWord: "收藏单词",
    shownFirst: "排在最前",
    importChips: ["链接", ".docx", ".txt", "PDF", "粘贴"],
    again: "再来",
    good: "记得",
    easy: "简单",
    cards: "{n} 张卡片",
    learnersChecklist: ["按你的水平选故事，带音频", "点任何单词，就能看到意思", "趁你还没忘，帮你复习单词"],
    chinaChecklist: ["不用 VPN 就能用", "可以用支付宝付款", "用 QQ 邮箱或 163 邮箱注册", "在小宇宙上收听"],
    importPdf: "导入 PDF",
    pagesRange: "第 12 到 20 页",
    splitByChapter: "按章节拆分",
    parentsSub: "朗读 · A1–A2",
  },

  footer: {
    product: "功能",
    audience: "适合谁",
    explore: "探索",
    company: "关于我们",
    legal: "法律条款",
    allFeatures: "全部功能",
    flashcards: "单词卡",
    stories: "故事",
    practice: "练习",
    demo: "演示",
    pricing: "价格",
    app: "App",
    about: "关于",
    roadmap: "路线图",
    contact: "联系我们",
    help: "帮助",
    privacy: "隐私政策",
    terms: "服务条款",
    cookies: "Cookie 政策",
    credits: "致谢",
    copyright: "© 2026 Study Brew. 保留所有权利。",
    tagline: "学习者做的，为学习者而做。",
  },

  consent: {
    banner: "我们使用必要的 Cookie 让网站正常运行，也想用可选的分析工具，看看哪些页面对大家有帮助。可以开启分析吗？",
    policy: "Cookie 政策",
    accept: "全部接受",
    reject: "拒绝可选项",
    settings: "设置",
    title: "Cookie 设置",
    essential: "必要",
    essentialBody: "让网站正常运行，并记住你的语言。",
    alwaysOn: "始终开启",
    analytics: "分析",
    analyticsBody: "让我们知道大家看了哪些页面。",
    save: "保存设置",
  },

  waitlist: {
    join: "加入等候名单",
    note: "不发垃圾邮件。笔记准备好时，只发一封邮件。",
    joining: "正在加入…",
    success: "请查收邮箱，确认你的名额。",
    emailLabel: "邮箱地址",
    placeholder: "you@email.com",
    failed: "没能加入，请检查邮箱后再试一次。",
  },

  home: {
    metaTitle: "Study Brew | 英语学习者的笔记 App",
    metaDescription: "给英语学习者的笔记 App：导入任何英文，收藏不认识的单词，每天复习。还有分级故事和短文。",
    heroTitle: "为英语学习者\n做的笔记本。",
    heroLead: "点一下不认识的单词。",
    heroLeadUnderlined: "意思就显示在它下面。",
    heroPoints: [
      "在中国能用，支持支付宝付款",
      "用手机就能用，不用下载",
      "用 Gmail、QQ 邮箱、163 邮箱或任何邮箱注册",
      "内容不是 AI 实时生成的，也没有广告",
    ],
    openingSoon: "即将开放。",

    how: {
      eyebrow: "使用方法",
      title: "从读到的一页，\n到记住的单词。",
      lead: "你收藏的每个单词，都走同一条路：先读，再点，然后 Study Brew 会让它一次次回来，直到你记住。",
      steps: [
        {
          title: "放进来",
          body: "网页、PDF、Word 文件或你自己的文字，都能变成一篇干净的笔记。",
          aria: "查看导入怎么用",
        },
        { title: "点一个单词", body: "它的意思马上出现。再点一下，就收藏了。", aria: "查看怎么收藏单词" },
        { title: "放进你的杯子", body: "每篇笔记和每个故事里收藏的单词，都放在同一个地方。", aria: "" },
        {
          title: "喝一小口",
          body: "每天花几分钟复习。单词明天会再出现，之后隔得更久再出现。",
          aria: "查看复习怎么进行",
        },
      ],
      importTabs: ["链接", "文件", "文字"],
      importButton: "导入 →",
      saveWord: "收藏单词",
      cupAria: "杯子里有 12 个收藏的单词",
      cupCaption: "杯子里的单词",
      savedFrom: "来自 {note}",
      again: "再来",
      good: "记得",
      easy: "简单",
    },

    toolkit: {
      aria: "笔记本的其他功能",
      eyebrow: "笔记本的其他功能",
      title: "需要的时候，它就在。",
    },

    leavesOut: {
      aria: "Study Brew 不做的事",
      eyebrow: "Study Brew 不做的事",
      title: "为学习而做，\n不是让你刷屏幕。",
      items: [
        {
          title: "没有实时生成的内容。",
          body: "单词的意思不是现场编出来的。故事由真人朗读。你的笔记属于你自己。",
        },
        {
          title: "没有广告。",
          body: "没有要划走的东西。我们不卖你的数据，也不用它来训练 AI。",
        },
        {
          title: "故事不上锁。",
          body: "每个故事都免费，对所有人开放。你为工具付费，不为故事付费。",
        },
      ],
    },

    pricing: {
      aria: "价格",
      eyebrow: "价格",
      title: "免费开始。",
      free: {
        name: "免费",
        period: "永久",
        features: ["所有故事、短文和练习游戏", "最多收藏 100 个单词", "1 个笔记本和 1 个卡组", "每月导入 3 次"],
      },
      plus: {
        name: "Plus",
        period: "年",
        cta: "开通 Plus",
        features: ["单词收藏不限量", "笔记本和卡组不限量", "每月导入 100 次", "课程 PDF 最多 300 页"],
      },
      tutor: {
        name: "老师版",
        join: "加入",
      },
      comparePlans: "对比各个方案 →",
    },

    finalCta: { title: "从一个单词开始。", sub: "免费开始。" },

    noteDemo: {
      userNotes: "Anna 的笔记",
      nav: { today: "今天", stories: "故事", reads: "短文", review: "复习", words: "单词", search: "搜索" },
      notebooks: "笔记本",
      definitionsAria: "在单词下方显示释义",
      definitions: "释义",
      underWords: "在单词下方",
      importedFrom: "导入自 {source}",
      cupAria: {
        one: "杯子里有 {n} 个收藏的单词",
        other: "杯子里有 {n} 个收藏的单词",
      },
      inCup: { one: "杯子里的单词", other: "杯子里的单词" },
      takeASip: "喝一小口 →",
      wordsInNote: "这篇笔记里的单词",
      emptyHint: "点一下笔记里的单词，就能收藏。",
    },

    notebookTools: {
      aria: "笔记本工具",
      tools: [
        { title: "笔记本和文件夹", body: "每门课、每个主题、每个目标，各放一个。" },
        { title: "快速查找", body: "按 ⌘K，搜索所有笔记。" },
        { title: "所有单词，一张清单", body: "看看哪些是新词、哪些还在学、哪些已经会了。" },
        { title: "免费故事", body: "由一位同样在学英语的人朗读。边听边收藏单词。" },
        { title: "随时导出", body: "所有方案都能导出 CSV 或 Excel。" },
      ],
      notesCount: "{n} 篇笔记",
      wordStates: ["新词", "学习中", "已掌握"],
      browseStories: "浏览故事",
      exportCsv: { name: "CSV 文件", sub: "可用于 Anki 和 Quizlet" },
      exportExcel: { name: "Excel (.xlsx)", sub: "可在 Excel 和 Numbers 中打开" },
    },
  },

  pricing: {
    metaTitle: "价格 | Study Brew",
    metaDescription:
      "Study Brew 可以免费开始。Plus 按年付费，适合导入你自己的学习材料：单词、笔记本和卡组不限量，导入次数也更多。",
    eyebrow: "价格",
    heroTitle: "价格公道，\n为学生而做。",
    heroLead:
      "所有故事都免费，对所有人开放。当你想用自己的材料学习时，再选 Plus：课程 PDF、课堂笔记，还有比免费方案更多的单词。",
    plansAria: "方案",
    free: {
      name: "免费",
      tagline: "用我们的故事学英语。",
      period: "永久",
      billed: "不用绑卡",
      cta: "免费注册",
      features: [
        { text: "所有故事、短文和练习游戏" },
        { text: "最多收藏 {limit} 个单词" },
        { text: "每天复习你的单词" },
        { text: "自己的 1 个笔记本和 1 个卡组" },
        { text: "每月导入 3 次", note: "PDF 最多 10 页" },
        { text: "笔记里约 100 张图片", note: "25 MB" },
        { text: "随时导出你的单词" },
      ],
    },
    plus: {
      name: "Plus",
      badge: "最受欢迎",
      tagline: "用你自己的材料学习。",
      period: "年",
      billed: "按年收费 · 约合每月 {price}",
      cta: "开通 Plus",
      features: [
        { text: "包含免费方案的全部内容" },
        { text: "单词收藏不限量" },
        { text: "笔记本和卡组不限量" },
        { text: "每月导入 100 次" },
        { text: "课程 PDF 最多 300 页" },
        { text: "笔记里约 10,000 张图片", note: "2 GB" },
      ],
    },
    tutor: {
      name: "老师版",
      badge: "开发中",
      tagline: "给一对一教学的私人老师。我们正在开发。",
      sub: "加入等候名单，开放时我们会发邮件通知你。",
      join: "加入",
      features: [
        { text: "每位学生一个私人文件夹" },
        { text: "通话时，学生能实时看到课堂笔记" },
        { text: "你标出的单词会进入学生的复习" },
        { text: "只有你能看到的私人笔记" },
      ],
    },
    pricesIn: "价格以 {code} 显示。",
    compare: {
      title: "免费版和 Plus 对比",
      featureAria: "功能",
      free: "免费",
      plus: "Plus",
      rows: [
        { label: { text: "故事、短文和练习" }, free: { text: "全部" }, plus: { text: "全部" } },
        { label: { text: "收藏的单词" }, free: { text: "{limit}" }, plus: { text: "不限量" } },
        { label: { text: "每日复习" }, free: { text: "有" }, plus: { text: "有" } },
        { label: { text: "笔记本" }, free: { text: "1" }, plus: { text: "不限量" } },
        {
          label: { text: "你自己的卡组" },
          free: { text: "1", note: "入门卡组永远免费" },
          plus: { text: "不限量" },
        },
        {
          label: { text: "导入", note: "PDF、Word、文字或链接" },
          free: { text: "每月 3 次" },
          plus: { text: "每月 100 次" },
        },
        { label: { text: "PDF 大小" }, free: { text: "最多 10 页" }, plus: { text: "最多 300 页" } },
        {
          label: { text: "笔记里的图片" },
          free: { text: "约 100 张", note: "25 MB" },
          plus: { text: "约 10,000 张", note: "2 GB" },
        },
        { label: { text: "导出你的单词" }, free: { text: "可以" }, plus: { text: "可以" } },
      ],
    },
    faq: {
      title: "你可能想知道",
      items: [
        {
          q: "用到上限会怎样？",
          a: "在你升级或腾出空间之前，不能再添加新内容。你已有的内容都还在：仍然可以阅读、编辑和复习。",
        },
        {
          q: "不再付费，我的单词会丢吗？",
          a: "不会。你会回到免费方案，所有单词、笔记和卡组都会保留。只是超过免费上限后，不能再添加。",
        },
        {
          q: "怎么付款？",
          a: "Plus 是按年订阅。可以用银行卡、PayPal、Apple Pay、Google Pay 或支付宝付款。每年自动续费，直到你取消，随时都可以取消。在中国大陆，你可以用支付宝或银行卡付款，既可以选按年订阅，也可以选只付一次、不会续费的一年方案。价格已含税。",
        },
        {
          q: "为什么所有故事都免费？",
          a: "因为故事是你学习的方式，不该放在付费墙后面。你为工具付费，不为故事付费。",
        },
      ],
    },
    closing: {
      title: "先从故事开始。",
      sub: "不需要绑定银行卡。想用自己的材料时，再升级。",
      cta: "免费注册",
    },
  },

  checkout: {
    metaTitle: "结算 | Study Brew",
    plusBadge: "Plus",
    closedTitle: "结算已关闭",
    closedBody: "你没有被扣款。",
    tryAgain: "再试一次",
    backToPricing: "返回价格页",
    errorTitle: "结算页没能打开",
    errorBody: "请稍后再试。",
    chooseTitle: "选择付款方式",
    yearlyPlan: "按年订阅 · {cnyYearly}，每年自动续费",
    oneYear: "1 年 · {cnyYearly}，只付一次，不续费",
    payNote: "下一步可以用支付宝或银行卡付款。",
    openingTitle: "正在打开结算页…",
    openingBody: "需要几秒钟。",
  },

  audience: {
    whoItsFor: "适合谁 / {eyebrow}",
    makerByline: "Study Brew 的创作者",
    otherTitle: "还适合",
    seeMore: "了解更多 →",
  },

  china: {
    metaTitle: "在中国也能用的英语学习 App | Study Brew",
    metaDescription:
      "一款在中国大陆不用 VPN 就能用的英语学习 App。用 QQ 邮箱或 163 邮箱注册，用支付宝付款，还能在小宇宙上听故事。",
    eyebrow: "中国大陆的学习者",
    title: "在中国学英语，不用 VPN。",
    lead: "Study Brew 在中国大陆可以直接打开，支持 QQ 邮箱和 163 邮箱注册，也可以用支付宝付款。不用先做任何设置。",
    seePricing: "查看人民币价格",
    check: {
      title: "已在中国大陆实测",
      rows: [
        "网站不用 VPN 就能打开",
        "可以用 QQ 邮箱或 163 邮箱注册",
        "故事可以在网站上播放",
        "点一个单词，就能看到意思",
        "可以用支付宝付款",
      ],
      footnote: "也可以在小宇宙上收听。",
      passed: "全部通过",
      checking: "检测中",
    },
    quote: {
      quote:
        "很多学习类 App 在中国打不开，或者不能付款。我希望 Study Brew 从第一天起就能在那里使用，所以上线前，已经在中国大陆用 QQ 邮箱和支付宝测试过了。",
      title: "从一开始，就为中国用户做好。",
      points: [
        { lead: "不需要 VPN。", rest: "网站、App 和音频都能直接打开。" },
        { lead: "你的邮箱可以用。", rest: "QQ 邮箱、163 邮箱，或其他任何邮箱。" },
        { lead: "不用 Spotify 也能听。", rest: "在网站上播放故事，或在小宇宙上收听。" },
      ],
    },
    benefits: {
      title: "对你来说有什么不同。",
      items: [
        { word: "无需 VPN", title: "打开就能用", body: "学习前，不用先打开别的软件。" },
        { word: "{cnyYearly}", title: "用人民币标价", body: "Plus 每年 {cnyYearly}。不用担心汇率变化。" },
        { word: "支付宝", title: "用熟悉的方式付款", body: "结算时可以用支付宝或银行卡。" },
        {
          word: "自己选",
          title: "自动续费，或只付一次",
          body: "可以选每年自动续费的方案，也可以选一年、不续费的方案。",
        },
        { word: "小宇宙", title: "在你常听的地方收听", body: "每个故事也都在小宇宙上。" },
        { word: "免费", title: "不用付费就能开始", body: "所有故事免费，还能收藏 100 个单词。" },
      ],
    },
    compare: {
      title: "很多 App 和 Study Brew，在中国的对比。",
      usual: "很多学习 App",
      ours: "Study Brew",
      rows: [
        { label: "打开 App", usual: "要用 VPN", ours: "不用 VPN 就能打开" },
        { label: "注册", usual: "只能用 Google 或 Apple 账号", ours: "QQ 邮箱、163 邮箱或任何邮箱" },
        { label: "付款", usual: "只能用外国银行卡", ours: "支付宝或银行卡" },
        { label: "价格", usual: "用美元标价", ours: "每年 {cnyYearly}" },
        { label: "收听", usual: "Spotify 或 YouTube", ours: "在网站和小宇宙上" },
      ],
    },
    faq: {
      title: "中国学习者常问的问题。",
      items: [
        { q: "需要 VPN 吗？", a: "不需要。Study Brew 已在中国大陆、不用 VPN 的情况下测试过。" },
        { q: "可以用微信支付吗？", a: "现在还不行。你可以用支付宝或银行卡付款。" },
        {
          q: "“按年订阅”和“1 年”有什么不同？",
          a: "两个都是 {cnyYearly}。按年订阅会每年自动续费。“1 年”只付一次，不会续费。",
        },
        {
          q: "Study Brew 有中文吗？",
          a: "是的。网站和 App 都有简体中文和繁体中文，点菜单里的语言按钮就能切换。点一下单词，还能看到中文意思。故事本身还是英文。接下来的计划可以看路线图。",
          link: { href: "/roadmap", label: "路线图" },
        },
        { q: "不用 Spotify 也能听吗？", a: "可以。你可以在网站上播放每个故事，或在小宇宙上收听。" },
      ],
    },
    cta: { title: "学英语，不用 VPN。", sub: "免费开始。准备好了，再用支付宝付款。" },
  },

  about: {
    metaTitle: "关于我们 | Study Brew",
    metaDescription: "Study Brew 是给英语学习者的笔记 App。点一下单词就能看到意思，收藏起来，以后再复习。还有免费故事和短文。",
    eyebrow: "关于 Study Brew",
    title: "你学的单词，都在这里。",
    lead: "我以前一边学中文，一边在词典 App、单词卡 App 和笔记 App 之间来回切换。 ",
    leadStrong: "Study Brew 把这三件事放在了一起。",
    listen: "听一个故事",
    maker: "开发者",
    makerLine: "Study Brew 的开发者 · 边做边学",
    imageAlt: "Study Brew 开发者",
    facts: [
      { label: "出生在", value: "印度尼西亚" },
      { label: "长大在", value: "比利时" },
      { label: "住过", value: "旧金山、深圳和伦敦" },
      { label: "现在住在", value: "台中" },
    ],
    letter1: "我住在台中，正在学中文。这些年在几种语言之间来回切换，我太懂那种感觉了。",
    letter2:
      "学习的时候，我用词典查单词，用单词卡复习，再用笔记记下来。 ",
    letter2Strong: "很多时候，我查的单词，几个星期前就已经收藏过了。",
    letter3:
      "所以我开始给自己做一个工具：读文章时点一下单词，选一个合适的意思，存起来，之后在笔记和复习里再见到它。慢慢地，它变成了 Study Brew。",
    quote: "我明白那种感觉：差不多都看懂了，但还差一点整理，才能真正记住。",
    quoteByline: "Study Brew 的开发者",
    started: "从故事开始",
    story1: "Study Brew 最早是一个简单的播客：给 B1-B2 学习者的慢速英语 ",
    storyLink: "睡前故事",
    story1After: "。后来有了更多节目、短文和 App。",
    story2: "每个故事还是我自己录的。我不是母语者，所以语速放得慢一点，也说得很清楚，就像学习者说话那样。",
    story3: "你可以听，可以跟着读，遇到不认识的单词点一下就行。",
    promisesTitle: "我承诺",
    promises: [
      { title: "故事一直免费。", line: "所有故事、短文和练习小游戏都免费。" },
      { title: "每个故事都是真人配音。", line: "都是我自己录的，不用 AI 声音。" },
      { title: "独立产品。", line: "没有投资人，没有广告，也不卖数据。" },
    ],
    charactersTitle: "故事里的人物",
    charactersText: "Anna、Daniel、Lisa、Luna、Princess Maja、Caspian、Sara、Lucy 和 Tom。他们的声音都由我来配。",
    ctaTitle: "用一个故事试试看。",
    ctaText: "免费开始。点一个单词，存起来，以后再复习。",
    browseStories: "看看故事",
    sayHi: "打个招呼",
    sayHiText: "有问题、建议，或者只是想打个招呼：这封邮箱由真人查看。",
    getInTouch: "联系我们",
    footerPrefix: "Study Brew 是 ",
  },

  roadmap: {
    metaTitle: "路线图 | Study Brew",
    metaDescription: "Study Brew 的公开路线图：正在做什么、接下来做什么、已经上线什么，还有以后的想法。",
    updated: "公开路线图，更新于 {date}",
    title1: "把进度",
    title2: "写在明处。",
    lead: "给语言学习者用的笔记 App。每个功能都会从书架走到杯子里。看看它们现在在哪一步。",
    legend: [
      ["served", "已上线"],
      ["brewing", "正在做"],
      ["next", "接下来"],
      ["someday", "以后再说"],
    ],
    cupLabel: "走向 Beta",
    cupAria: "走向 Beta：已完成 {done}/{total} 个里程碑",
    cupCaption: "已完成 {done}/{total} 个 Beta 里程碑",
    count: "{n} 项",
    buildLog: "开发记录 ↗",
    steps: "已完成 {done}/{total} 步",
    ctaTitle: "和我们一起打磨。",
    ctaText: "Study Brew 正在 Beta 阶段。免费注册，边用边帮我们改进，新功能你会先用上。",
  },

  contact: {
    metaTitle: "联系我们 | Study Brew",
    metaDescription: "有问题、建议，或者只是想打个招呼：联系 Study Brew 团队。",
    eyebrow: "联系我们",
    title: "打个招呼。",
    lead: "没有表单，也没有机器人。邮箱另一头是真人。",
    emailLabel: "邮箱",
    emailNote: "有问题、建议，或者只是想打个招呼：这封邮箱由真人查看。",
  },
    audiencePages: {
    "learners": {
      "metaTitle": "给英语学习者 | Study Brew",
      "metaDescription": "不用在词典、笔记、单词卡和播客之间来回切换。Study Brew 把阅读、释义、收藏单词和复习放在一起。由学习者自己做的产品。",
      "mergeApps": "四个 App",
      "mergeNotebook": "一个笔记本",
      "eyebrow": "世界各地的学习者",
      "title": "学英语，不用一直换 App。",
      "lead": "词典在这里，笔记在那里，单词卡又在别处。Study Brew 把阅读、释义、收藏单词和复习放在一起。",
      "apps": [
        {
          "name": "词典 App",
          "line": "复制、切换、粘贴、再查一次"
        },
        {
          "name": "笔记 App",
          "line": "一个再也不会打开的单词表"
        },
        {
          "name": "单词卡 App",
          "line": "每张卡都要自己打字"
        },
        {
          "name": "播客 App",
          "line": "只有声音，没文本可对照"
        }
      ],
      "rows": [
        {
          "text": "点一下单词，意思就在下面",
          "tag": "不用切换"
        },
        {
          "text": "再点一下就收藏",
          "tag": "不用复制"
        },
        {
          "text": "单词卡自动做好",
          "tag": "不用打字"
        },
        {
          "text": "故事有声音也有文字",
          "tag": "不用猜"
        }
      ],
      "quote": "我学英语时，手里有词典 App、笔记 App 和单词卡 App，可大多数新词过一周还是忘了。所以我把这三件事放进了一个 App。",
      "quoteTitle": "由学习者做，不是语言学校。",
      "points": [
        {
          "lead": "每个故事都由非母语者朗读。",
          "rest": "语速慢一点，说得清楚，就像学习者说话那样。"
        },
        {
          "lead": "真人的声音，不是现场生成。",
          "rest": "每个故事都是真人录的，释义也不是临时编出来的。"
        },
        {
          "lead": "独立产品，没有投资人。",
          "rest": "没有广告要给你看，也没有数据要卖。"
        }
      ],
      "benefitsTitle": "你能得到什么。",
      "benefits": [
        {
          "word": "少花时间",
          "title": "不用离开文章就能查词",
          "body": "不用把单词复制到别的 App，再找回到刚才读到的地方。"
        },
        {
          "word": "记住更多",
          "title": "查过的词都留下来",
          "body": "收藏的单词会在你快忘记的时候，出现在每天的短复习里。"
        },
        {
          "word": "你自己的文章",
          "title": "从你已经在读的内容里学",
          "body": "导入文章、PDF 和邮件。你自己的阅读材料就是课本。"
        },
        {
          "word": "一个价格",
          "title": "Plus 每年 {plusYearly}",
          "body": "所有功能平均每月约 {plusMonthly}。免费开始，不用绑卡。"
        },
        {
          "word": "任何邮箱",
          "title": "在哪里都能注册",
          "body": "Gmail、Outlook、QQ 邮箱、163 邮箱，或你自己的邮箱。"
        },
        {
          "word": "多种付款",
          "title": "用你习惯的方式付款",
          "body": "银行卡、PayPal、Apple Pay、Google Pay 或支付宝。"
        }
      ],
      "compareTitle": "四个 App，还是一个。",
      "compareHeaders": {
        "usual": "平常的做法",
        "ours": "用 Study Brew"
      },
      "compareRows": [
        {
          "label": "查单词",
          "usual": "复制，打开词典 App，粘贴",
          "ours": "点一下"
        },
        {
          "label": "留下单词",
          "usual": "写进笔记 App",
          "ours": "点收藏"
        },
        {
          "label": "做单词卡",
          "usual": "再把单词和意思打一遍",
          "ours": "已经做好了"
        },
        {
          "label": "练听力",
          "usual": "播客没有文字",
          "ours": "故事有声音，文字也能点"
        },
        {
          "label": "复习",
          "usual": "想起来才复习",
          "ours": "每天几分钟，帮你安排好"
        }
      ],
      "faqTitle": "学习者常问的问题。",
      "faq": [
        {
          "q": "Study Brew 是谁做的？",
          "a": "一位把英语作为第二语言学习的人，也是故事的朗读者。没有语言学校，也没有投资人。"
        },
        {
          "q": "免费吗？",
          "a": "免费。所有故事都能听，还能收藏 100 个单词。Plus 每年 {plusYearly}，单词、笔记本和单词卡不限量。",
          "link": {
            "href": "/pricing",
            "label": "比较方案"
          }
        },
        {
          "q": "它能代替词典和单词卡 App 吗？",
          "a": "学英语的话，可以。查词、收藏和复习都在一个地方，单词还可以随时导出到 CSV 或 Excel。"
        },
        {
          "q": "适合什么水平？",
          "a": "故事大多是 B1–B2，也有 A1–A2。笔记和导入适合任何水平，因为材料是你自己的。"
        },
        {
          "q": "App 里有 AI 吗？",
          "a": "每个故事都是真人朗读，不是 AI 声音。释义也不是临时编出来的。"
        }
      ],
      "ctaTitle": "你遇到的英语，一个 App 就够了。",
      "ctaSub": "免费开始，在哪里都可以。"
    },
    "parents": {
      "metaTitle": "给孩子听的英语故事 | Study Brew",
      "metaDescription": "给 A1–A2 孩子的简短、慢速英语故事，带音频。没有广告，没有自动播放。免费收听。",
      "eyebrow": "家长",
      "title": "给孩子听的简短英语故事。",
      "lead": "简单的英语，安静的故事，慢慢读，说得清楚。睡前、车上或吃早餐时，按一下播放就好。",
      "listen": "听一个故事",
      "player": {
        "title": "Lucy and the Windy Day",
        "meta": "A1–A2 · 约 4 分钟",
        "chips": [
          "没有广告",
          "不会自动播放",
          "只有声音"
        ]
      },
      "quote": "孩子学语言，就是一遍又一遍地听。这些故事短、慢，也温和。家长按下播放，就很清楚孩子听到的是什么。",
      "quoteTitle": "睡前可以放心听的故事。",
      "points": [
        {
          "lead": "真人朗读。",
          "rest": "声音温和、清楚，不用 AI 声音。"
        },
        {
          "lead": "简单英语。",
          "rest": "A1–A2 单词和短句子。"
        },
        {
          "lead": "中间没有别的。",
          "rest": "没有广告，没有自动播放，也没有下一个视频。"
        }
      ],
      "benefitsTitle": "家长为什么愿意按播放。",
      "benefits": [
        {
          "word": "4 分钟",
          "title": "睡前刚好",
          "body": "听完一个故事，就关灯。"
        },
        {
          "word": "A1–A2",
          "title": "容易听懂",
          "body": "孩子能抓住的简单单词。"
        },
        {
          "word": "熟悉的朋友",
          "title": "故事里的人物",
          "body": "Sara、Lucy、Tom 和 Ben 每个故事都会出现。"
        },
        {
          "word": "不用看屏幕",
          "title": "先听声音",
          "body": "没有视频需要一直盯着。"
        },
        {
          "word": "免费",
          "title": "每个故事",
          "body": "不用账号也能听。"
        },
        {
          "word": "到处都能听",
          "title": "你的播客 App",
          "body": "Spotify、Apple 和小宇宙上也有。"
        }
      ],
      "compareTitle": "孩子看的视频，和 Study Brew 的故事。",
      "compareHeaders": {
        "usual": "很多儿童视频",
        "ours": "Study Brew"
      },
      "compareRows": [
        {
          "label": "中间插播",
          "usual": "广告",
          "ours": "什么都没有"
        },
        {
          "label": "结束后",
          "usual": "下一个视频自动开始",
          "ours": "停下来"
        },
        {
          "label": "速度",
          "usual": "又快又吵",
          "ours": "慢一点，说清楚"
        },
        {
          "label": "屏幕",
          "usual": "必须要看",
          "ours": "不需要"
        }
      ],
      "faqTitle": "家长常问的问题。",
      "faq": [
        {
          "q": "故事适合多大孩子？",
          "a": "按 A1–A2 水平写，适合刚学英语的孩子，也适合和家长一起学。"
        },
        {
          "q": "故事免费吗？",
          "a": "免费，每个故事都能听。"
        },
        {
          "q": "是谁朗读的？",
          "a": "真人，不是 AI 声音。语速故意放慢了。"
        },
        {
          "q": "可以在哪里听？",
          "a": "在这个网站上，还有 Spotify、Apple 和小宇宙。"
        },
        {
          "q": "我可以和孩子一起学英语吗？",
          "a": "可以。点故事文字里的任何单词，都能看到意思。"
        }
      ],
      "ctaTitle": "今晚的故事已经准备好了。",
      "ctaSub": "免费、安静，而且不长。"
    },
    "students": {
      "metaTitle": "给学生的英语单词 App | Study Brew",
      "metaDescription": "导入课程 PDF 和课文，点不认识的单词，考试前复习。每门课一个笔记本。",
      "eyebrow": "学生",
      "title": "你的课文，终于能读懂了。",
      "lead": "导入老师发的 PDF，点不认识的单词，进考场前就已经记住了。",
      "secondary": {
        "href": "/product/notes-and-import",
        "label": "导入怎么用"
      },
      "quote": "我读书时，课本里全是生词。查了、写了，考试前还是忘了。Study Brew 就是我上课时需要的那本笔记本。",
      "quoteTitle": "为考前那晚准备，也为之前的每个晚上。",
      "points": [
        {
          "lead": "你自己的课程材料。",
          "rest": "PDF、Word 文件和粘贴的文字都能变成笔记。"
        },
        {
          "lead": "每门课一个笔记本。",
          "rest": "文件夹可以分颜色，⌘K 什么都能找到。"
        },
        {
          "lead": "记得住的单词。",
          "rest": "每天复习几分钟，比熬一整晚更有用。"
        }
      ],
      "benefitsTitle": "学生为什么用它。",
      "benefits": [
        {
          "word": "300 页",
          "title": "很长的课程 PDF",
          "body": "Plus 可以导入最多 300 页。可以选页码范围，也可以按章节拆开。"
        },
        {
          "word": "按课程",
          "title": "每门课一个笔记本",
          "body": "科学、历史、阅读分开放。"
        },
        {
          "word": "少熬夜",
          "title": "每天复习一点",
          "body": "单词会在你快忘的时候回来。"
        },
        {
          "word": "导出",
          "title": "可以分享的单词表",
          "body": "导出到 CSV 或 Excel，发给学习小组或打印出来。"
        },
        {
          "word": "⌘K",
          "title": "找到任何笔记",
          "body": "几秒钟搜完所有笔记本。"
        },
        {
          "word": "{plusYearly}",
          "title": "一年 Plus",
          "body": "也可以继续免费用 1 个笔记本和 100 个单词。"
        }
      ],
      "compareTitle": "以前的学习方式，和 Study Brew。",
      "compareHeaders": {
        "usual": "以前",
        "ours": "用 Study Brew"
      },
      "compareRows": [
        {
          "label": "PDF 里的生词",
          "usual": "划一下，继续往下读",
          "ours": "点一下，看意思，收藏"
        },
        {
          "label": "单词表",
          "usual": "笔记本里的一页",
          "ours": "每门课一份，边读边做"
        },
        {
          "label": "考试前",
          "usual": "前一晚临时抱佛脚",
          "ours": "每天几分钟，持续一学期"
        },
        {
          "label": "找旧笔记",
          "usual": "在文件夹里翻",
          "ours": "⌘K，然后输入"
        }
      ],
      "faqTitle": "学生常问的问题。",
      "faq": [
        {
          "q": "可以导入课程 PDF 吗？",
          "a": "可以。免费版一次最多 10 页，Plus 最多 300 页。可以选页码范围，也可以按章节拆开。"
        },
        {
          "q": "对雅思或托福阅读有帮助吗？",
          "a": "你可以导入练习文章，学习里面的单词。Study Brew 不是官方考试课程。"
        },
        {
          "q": "可以把单词分享给同学吗？",
          "a": "把单词导出到 CSV 或 Excel，再分享文件就行。"
        },
        {
          "q": "每月能导入多少次？",
          "a": "免费版每月 3 次，Plus 每月 100 次。"
        },
        {
          "q": "我的笔记私密吗？",
          "a": "是。你的笔记只有你自己能看到。"
        }
      ],
      "ctaTitle": "读完这一章，留下这些词。",
      "ctaSub": "免费用一个笔记本。Plus 可以用一整个学期。"
    },
    "tutors": {
      "metaTitle": "英语老师工具 | Study Brew",
      "metaDescription": "Study Brew 老师版正在开发中：每位学生一个私人文件夹，课上的单词直接进入学生的复习。欢迎加入等候名单。",
      "eyebrow": "老师",
      "title": "课上的单词，进到每个学生的复习里。",
      "statusLabel": "开发中",
      "lead": "Study Brew 老师版为每位学生准备一个私人文件夹。我们正在开发。",
      "joinWaitlist": "加入等候名单",
      "previewLabel": "老师版预览",
      "previewNote": "预览，还没上线",
      "quote": "我学英语时，最好的课，是老师知道我哪些词总记不住。老师版就是为了让这些单词不只留在课堂上。",
      "quoteTitle": "和老师一起做，不只是为老师做。",
      "points": [
        {
          "lead": "一个私人文件夹。",
          "rest": "每位学生一个，只放你们一起上课的内容。"
        },
        {
          "lead": "课上的单词进入复习。",
          "rest": "每节课的单词都会进入这位学生的每日复习。"
        },
        {
          "lead": "提前体验。",
          "rest": "等候名单上的老师会先试用，也参与打磨。"
        }
      ],
      "benefitsTitle": "老师版会带来什么。",
      "benefitsLabel": "开发中",
      "benefits": [
        {
          "word": "私人",
          "title": "每位学生一个文件夹",
          "body": "你们一起上课的私人空间。只有你和这位学生能打开。"
        },
        {
          "word": "实时",
          "title": "学生能实时看到的笔记",
          "body": "你在通话时写，学生在自己的屏幕上跟着看。"
        },
        {
          "word": "课上单词",
          "title": "直接进入复习",
          "body": "课上标出一个单词，学生第二天就能复习。"
        },
        {
          "word": "只有你",
          "title": "你自己的私人笔记",
          "body": "每篇笔记都是私人的，直到你分享它。"
        }
      ],
      "compareTitle": "下课后，现在和以后。",
      "compareHeaders": {
        "usual": "现在",
        "ours": "有了老师版"
      },
      "compareRows": [
        {
          "label": "分享单词",
          "usual": "聊天里发一份列表",
          "ours": "课上标出，存进学生的复习"
        },
        {
          "label": "课堂笔记",
          "usual": "文档和链接散落在各处",
          "ours": "每位学生一个文件夹"
        },
        {
          "label": "课间练习",
          "usual": "看学生自己",
          "ours": "每天复习一小会儿"
        }
      ],
      "faqTitle": "老师常问的问题。",
      "faq": [
        {
          "q": "老师版什么时候开放？",
          "a": "正在做。等候名单上的老师会先收到消息。"
        },
        {
          "q": "会卖多少钱？",
          "a": "价格还没定。"
        },
        {
          "q": "我的学生现在能用 Study Brew 吗？",
          "a": "可以。他们今天就能免费注册，所有故事都免费。"
        },
        {
          "q": "我能在课堂上用这些故事吗？",
          "a": "可以。每个故事都能免费在课堂上播放。"
        }
      ],
      "bottomTitle": "排在前面。",
      "bottomText": "开放时发一封邮件。别的没有了。",
      "ctaTitle": "教单词，让它们留下来。",
      "ctaSub": "你的学生今天就能免费开始。"
    }
  },
  "charactersPage": {
      "metaTitle": "故事人物 | Study Brew",
      "metaDescription": "认识 Study Brew 音频故事里的人物。跟着他们一起读日常故事、睡前故事和 Story Valley 的儿童英语故事。",
      "back": "← 故事",
      "eyebrow": "人物",
      "title1": "认识一下",
      "title2": "故事里的人。",
      "lead": "每个故事里都有你会熟悉的朋友：Anna 的旅行、Luna 的睡前冒险，还有 Sara 的小花园。",
      "countOne": "个人物",
      "countOther": "个人物",
      "showTaglines": {
        "study": "日常故事",
        "story": "睡前故事",
        "kids": "给孩子听的英语故事",
        "why": "日常小问题"
      },
      "roles": {
        "anna": "爱探索的旅行者",
        "daniel": "安静的解决问题高手",
        "lisa": "刚上路的新人",
        "chloe": "在海外学习的学生",
        "luna": "爱旅行的小猫",
        "princess-maja": "心怀希望的公主",
        "caspian": "年轻的巫师",
        "elowen": "星星小帮手",
        "marco": "亲切的邻居",
        "sara": "好奇的小女孩",
        "lucy": "小橘猫",
        "tom": "小小建造者",
        "ben": "小小烘焙师"
      },
      "comingSoon": "快来了"
    },
    "storyPage": {
    "notFoundTitle": "找不到这个故事 | Study Brew",
    "metaSuffix": "| 英语听力故事",
    "defaultDescription": "给 B1–B2 英语学习者的短篇英语听力故事，语速慢，听起来很安静。",
    "backFallback": "故事",
    "wordsHeading": "听之前，先认识 {n} 个{label}",
    "wordOne": "单词",
    "wordOther": "单词",
    "tapAny": "点一下单词，就能看到意思",
    "endTitle": "把这个故事里的单词留下来",
    "endBody": "边读边收藏单词，每天用几分钟复习，还能给读到的英文做笔记。免费开始。",
    "moreWith": "更多 {name} 的故事",
    "moreFrom": "更多来自 {name} 的故事",
    "min": "{n} 分钟",
    "listenTitle": "听这个故事",
    "playHere": "▶ 在这里播放",
    "where": "在哪里听",
    "choose": "选一个地方开始听。",
    "opensNewTab": "（在新标签页打开）",
    "audioError": "音频加载失败。再点一次播放试试。",
    "loading": "正在加载音频…",
    "loadingAria": "正在加载音频",
    "play": "播放",
    "pause": "暂停",
    "back10": "后退 10 秒",
    "forward10": "前进 10 秒",
    "progress": "进度",
    "speed": "速度",
    "storyPlayer": "故事播放器",
    "storyPlayerCompact": "故事播放器（紧凑版）",
    "quizEyebrow": "听完了？来答一个小问题",
    "quizRight": "答对了，听力不错！",
    "quizWrong": "还差一点。正确答案是绿色的那个。",
    "meaningOf": "{word} 的意思",
    "loadingShort": "正在查…",
    "noMeaning": "这个词暂时没有找到意思。",
    "saved": "✓ 已收藏",
    "saveWord": "+ 收藏单词",
    "close": "关闭",
    "yourWords": "这个故事里的单词",
    "emptyWords": "点故事里的任意单词，把想记住的收藏起来。",
    "notKept": "还没保存。",
    "signUpKeep": "免费注册就能留下它们。",
    "signupsSoon": "注册快开放了。",
    "saveTitle": "收藏这个单词",
    "signupBody": "免费注册，就能留下收藏的单词。它们会出现在每天的短复习里，帮你真的记住。",
    "signupSoonBody": "注册快开放了。来看看我们正在做什么。",
    "tick1": "收藏每个故事和短文里的单词",
    "tick2": "每天 4 分钟的复习",
    "tick3": "给读到的英文做笔记",
    "already": "已经有账号了？",
    "login": "登录",
    "alsoOn": "也可以在这里听",
    "oneOff": "单篇",
    "listenLabel": "🎧 听"
  },
    "characterPage": {
    "back": "← 所有人物",
    "startHere": "从这里开始 · 第 1 集",
  "startHereSection": "从这里开始",
    "listenRead": "▶ 听并阅读",
    "readAlongTitle": "和 {name} 一起读。",
    "readAlongBody": "每个故事都有完整文字和 3 个要认识的单词。在 App 里，点过的单词会进入你的笔记。",
    "moreCharacters": "更多 {show} 人物",
    "allCharacters": "所有人物 →",
    "browseAll": "看看所有故事",
    "startWith": "▶ 从 {name} 的第一个故事开始",
    "story": "个故事",
    "stories": "个故事",
    "level": "水平",
    "minEach": "分钟/个",
    "sort": "故事排序",
    "newest": "最新",
    "fromStart": "从最早开始",
    "allWith": "所有 {name} 的故事",
    "comingSoon": "快来了",
    "soon": "快来了",
    "season": "第 {n} 季"
  },
    "characterDetails": {
    "anna": {
      "role": "爱探索的旅行者",
      "bio": "Anna 28 岁，是自由摄影师，总在去新的地方。她能注意到别人忽略的小细节，也不怕开口问问题、和陌生人聊天。",
      "tags": [
        "28 岁",
        "自由摄影师",
        "好奇心强"
      ]
    },
    "daniel": {
      "role": "安静的解决问题高手",
      "bio": "Daniel 31 岁，是开发者，在家工作，和猫 Biscuit 一起生活。他说话前会先想一想，喜欢有规律的生活，也总能用平静、实际的办法解决日常问题。",
      "tags": [
        "31 岁",
        "开发者",
        "在家工作"
      ]
    },
    "lisa": {
      "role": "刚上路的新人",
      "bio": "Lisa 26 岁，是市场助理，刚进一家小型设计工作室。之前她在书店工作了三年。遇到大事她会紧张，但她会提问、学得快，也总能慢慢站稳。",
      "tags": [
        "26 岁",
        "市场助理",
        "职场新人"
      ]
    },
    "chloe": {
      "role": "在海外学习的学生",
      "bio": "Chloe 23 岁，来自日本。她刚到一个新的国家，要学习一年。公交车、超市、别人寒暄的方式，一切都是新的。她一开始很安静，但很好奇。手机里存满了路牌和菜单的照片，都是她想看懂的。她的故事讲的是在新国家里那些小小又勇敢的瞬间：开银行账户、找室友，还有明明想待在家里，却答应去参加聚会。",
      "tags": [
        "23 岁",
        "海外学习",
        "来自日本"
      ],
      "comingSoonLabel": "第 2 季加入，2027 年 1 月"
    },
    "marco": {
      "role": "亲切的邻居",
      "bio": "Marco 28 岁，在社区工作，总在给别人做饭。整条街上的人他都叫得出名字，他家的门也总是开着。",
      "tags": [
        "28 岁",
        "社区工作者",
        "爱做饭"
      ],
      "comingSoonLabel": "第 2 季加入，2027 年 1 月"
    },
    "luna": {
      "role": "爱旅行的小猫",
      "bio": "Luna 是一只小猫，带着一本旧笔记本和她最喜欢的围巾旅行。她总会出现在意想不到的地方，也总能走进别人的故事里。",
      "tags": [
        "爱旅行",
        "笔记本",
        "最喜欢的围巾"
      ]
    },
    "princess-maja": {
      "role": "心怀希望的公主",
      "bio": "Princess Maja 住在木家具和旧石墙的世界里，但她的心装着比出身更大的东西。她写东西，她等待，也比看起来更勇敢。",
      "tags": [
        "公主",
        "睡前故事",
        "心怀希望"
      ]
    },
    "caspian": {
      "role": "年轻的巫师",
      "bio": "Caspian 是个穿绿外套的年轻巫师，住在一座高塔里，塔下是个安静的小村庄。他好奇又善良，很喜欢帮忙。他的魔法很强，但他还在学习，有时咒语会出一点小错。到了晚上，他会帮助需要他的人：一朵迷路的云，一条怕黑的小龙。他的塔离天空最近，所以常常见到星星小帮手 Elowen。",
      "tags": [
        "好奇心",
        "善良",
        "学习魔法",
        "帮助别人",
        "小小的发现"
      ],
      "metaDescription": "认识 Caspian，一个善良的年轻巫师，还在学习自己的魔法。Story Brew 的 B1–B2 睡前英语故事。"
    },
    "elowen": {
      "role": "星星小帮手",
      "bio": "Elowen 是个睡不着的女孩。一天晚上，一颗小金星来到她窗前，把她带到天空里一片安静的草地，星星们就住在那里。现在她是星星小帮手。星星需要她时，小金星又会来到她窗前。她住在一个魔法山谷里，常会遇到塔里的年轻巫师 Caspian。她的故事是安静的夜晚冒险，关于善良、小小的心愿和快乐的回忆。",
      "tags": [
        "夜空",
        "善良",
        "安静的勇气",
        "小小的心愿",
        "快乐的回忆"
      ],
      "metaDescription": "认识 Elowen，一个爱做梦的女孩，晚上帮助星星。Story Brew 的 B1–B2 睡前英语故事。"
    }
  },
    "storyValleyPage": {
    "metaSuffix": "| 儿童英语故事 | Study Brew",
    "notFound": "找不到这个故事 | Study Brew",
    "defaultDescription": "给孩子的简单 A1–A2 英语故事，由非母语者朗读，不用 AI 声音。",
    "back": "Story Valley",
    "grownTitle": "给家长的话。",
    "grownBody": "这个页面不使用分析工具，不使用追踪 Cookie，也没有广告。孩子不需要账号。你自己也在学英语吗？",
    "grownLink": "Study Brew",
    "grownAfter": "可以帮你留下单词。",
    "coffee": "喜欢这些故事？",
    "coffeeLink": "在 Ko-fi 请我们喝杯咖啡。",
    "more": "更多 Story Valley 故事",
    "moreWith": "更多 {name} 的故事"
  },
  "topics": {
    "metaTitle": "英语听力练习 | Study Brew",
    "metaDescription": "五档英语听力节目，A2 到 B2，由真人录制。没有 AI 声音。点一下单词就能看到意思。",
    "eyebrow": "听力练习",
    "title": "真实的英语，我自己录的。",
    "lead": "五档节目，从 A2 到 B2。没有 AI 声音，也没有演员，只有我用自然的语速说话。点一下单词就能看到意思，还能收藏想记的单词。",
    "switchStories": "故事",
    "switchTopics": "话题",
    "photoCaption": "嗨，是我",
    "photoAlt": "照片",
    "note": "我也不是母语者。我出生在印度尼西亚，在比利时长大，在深圳和伦敦住过。每一集都是我自己录的，所以你听到的是真人在说清楚的英语。我不会把每段录音都修得很完美。咳嗽或口误会留着，因为真实的说话就是这样。",
    "tags": [
      "真人声音",
      "没有 AI",
      "不过度修音"
    ],
    "showsTitle": "节目",
    "availableSoon": "即将上线",
    "listenNow": "现在收听",
    "shows": {
      "echoRoom": {
        "name": "Echo Room",
        "description": "日常生活，用自然的语速聊一聊。",
        "length": "约 6 分钟"
      },
      "xVsY": {
        "name": "X vs Y",
        "description": "把两样东西放在一起比，比如俄罗斯方块和现在的游戏。",
        "length": "2 到 3 分钟"
      },
      "goodMorning": {
        "name": "Good Morning with Pieter",
        "description": "几分钟，帮你开始新的一天。",
        "length": "2 到 3 分钟"
      },
      "stupidHit": {
        "name": "Stupid Hit",
        "description": "一个傻傻的爆红故事，以及它有没有留下来。",
        "length": "4 到 5 分钟"
      },
      "newA2": {
        "name": "新的 A2 节目",
        "description": "更多轻松的听力。名字还没定。",
        "length": ""
      }
    }
  },
  "echoRoomPage": {
    "metaTitle": "Echo Room：B2 英语听力练习 | Study Brew",
    "metaDescription": "Echo Room 是一档 B2 英语听力节目：由真人用自然的语速聊日常生活。可以边听边读，点任何单词就能看到意思。",
    "back": "话题",
    "eyebrow": "B2 听力节目",
    "title": "Echo Room",
    "lead": "日常生活，用自然的语速聊一聊。只有一个声音，没有稿子，也没有角色。边听边读，点任何单词就能看到意思。",
    "episodesTitle": "节目",
    "comingSoonTitle": "第一批节目即将上线",
    "comingSoonBody": "新节目一发布就会出现在这里。",
    "min": "{n} 分钟",
    "episodeNotFound": "找不到这一集 | Study Brew",
    "episodeMetaSuffix": " | Echo Room | Study Brew",
    "episodeDescription": "Echo Room 的一集 B2 英语听力，由真人录制。可以边听边读，点任何单词就能看到意思。",
    "backToShow": "Echo Room",
    "more": "更多 Echo Room"
  },
  "storiesHub": {
    "metaTitle": "英语听力短故事，给学英语的人 | Study Brew",
    "metaDescription": "由一位同样在学英语的人朗读的英语短故事，从 A1 到 B2。边听边读，把想记的单词留下来。",
    "eyebrow": "给学英语的人的故事",
    "titleLine1": "短故事，",
    "titleLine2": "由一个同样在学英语的人读给你听。",
    "intro": "故事里的人物你会慢慢熟悉，从简单的 A1 到能听懂的 B2。朗读的人也不是母语者，和你一样在学英语，所以你听到的是清楚、真实的英语，不是 AI 声音。边听边读，把想记的单词留下来。",
    "showsHeading": "四档节目",
    "notJustTitle": "不只是播客。",
    "notJustBody": "在 Study Brew，每个故事都配全文，可以边听边读，还能留下单词。",
    "strip": [
      { "title": "先听", "text": "就在这里播放，速度由你决定。不用装 Spotify。" },
      { "title": "跟着读", "text": "有全文，开始前先看 3 个单词。" },
      { "title": "留下单词", "text": "点一下单词就能看到意思。在 App 里，它会进你的笔记。" }
    ],
    "meetTitle": "认识故事里的人物",
    "allCharacters": "所有人物 \u2192",
    "alsoOn": "也可以在这里听",
    "visitValley": "去 Story Valley \u2192",
    "seeStories": "看故事 \u2193",
    "newThisWeek": "本周新故事",
    "latestStory": "最新故事",
    "listenRead": "\u25b6 听和读",
    "moreWith": "更多 {name} 的故事",
    "searchStories": "搜索故事",
    "searchPlaceholder": "搜标题、人物或单词",
    "levelAria": "级别",
    "storiesAria": "故事",
    "allLevels": "所有级别",
    "allShows": "所有节目",
    "noMatch": "没有符合的故事。换个词或换个筛选试试。",
    "removeFilter": "取消筛选",
    "showMore": "再看 {n} 个",
    "moreInApp": "App 里有更多",
    "moreInAppBody": "完整的故事库，点过的每个单词都会存进笔记，每天还有一次复习。",
    "showCards": {
      "studyBrew": "日常故事，每篇约 5 分钟。生活、旅行和工作。",
      "storyBrew": "睡前故事。慢一点、安静的英语，听着听着就睡着了。",
      "storyValley": "简单的故事，可以和孩子一起听，有 Sara、Lucy、Tom 和 Ben。",
      "simplyWhy": "用很简单的英语讲一个日常的\u300c为什么\u300d。约 3 分钟。",
      "simplyWhySoon": "2027 年上线",
      "storyValleyNote": "\u25cf 就在这个页面播放 \u00b7 不做追踪"
    },
    "categories": {
      "daily-life": "日常生活",
      "travel": "旅行",
      "career": "职场",
      "bedtime": "睡前",
      "fantasy": "奇幻"
    }
  },
  "storyValleyHub": {
    "metaTitle": "Story Valley 儿童英语故事 | Study Brew",
    "metaDescription": "简单的 A1\u2013A2 英语故事，有 Sara、Lucy、Tom 和 Ben，由一位同样在学英语的非母语者朗读。适合和孩子一起听。",
    "back": "\u2190 所有故事",
    "eyebrow": "Story Valley 儿童版",
    "title": "可以和孩子一起听的简单英语故事",
    "intro": "关于 Sara、Lucy、Tom 和 Ben 的短故事，由一位同样在学英语的非母语者慢慢朗读。一起听，你也能顺便学到单词。",
    "playNewest": "\u25b6 播放最新故事",
    "howCta": "怎么用",
    "alsoOn": "也可以在这里听",
    "whoTitle": "适合谁听",
    "whoIntro": "给孩子听着玩，也给正在学英语的家长。",
    "audiences": [
      { "title": "和孩子一起学英语的家长", "text": "和孩子一起听。你们听到的是同一批简单词，想留下的还能存下来。" },
      { "title": "初学者（A1\u2013A2）", "text": "句子短、语速慢、发音清楚。在进 Study Brew 和 Story Brew 之前，先轻轻起步。" },
      { "title": "老师", "text": "3\u20134 分钟的故事，正好用来开场，关键词也已经准备好，可以一起过一遍。" }
    ],
    "howTitle": "怎么用",
    "steps": [
      { "title": "一起听", "text": "直接在这个页面按播放，和孩子一起听。没有广告，不用注册，在中国也能听。" },
      { "title": "跟着读", "text": "每个故事都有全文，听的时候可以一行行跟着看，之后还能再读一遍。" },
      { "title": "留下单词", "text": "每个故事都有全文和要认识的单词。有 Study Brew 账号的话，存下的单词会出现在每天的复习里。" }
    ],
    "meetTitle": "认识故事里的人物",
    "everyone": "所有人",
    "allCharacters": "全部人物",
    "allBadge": "全部",
    "comingSoon": "马上就来",
    "episodeOne": "{n} 集",
    "episodeMany": "{n} 集",
    "episodesWith": "{name} 的故事",
    "allEpisodes": "所有故事",
    "noEpisodesActive": "{name} 的故事马上就来。",
    "noEpisodes": "还没有故事。",
    "pageLine": "第 {page}/{last} 页 \u00b7 第 {from}\u2013{to} 集，共 {count}",
    "prev": "\u2190 上一页",
    "next": "下一页 \u2192",
    "grownTitle": "给家长的话。",
    "grownBody": "Story Valley 是 Study Brew 旗下的一档节目，给和孩子一起学英语的成年人听。这个页面不使用分析工具，不使用追踪 Cookie，也没有广告，孩子不需要注册账号。",
    "coffee": "喜欢这些故事？",
    "coffeeLink": "在 Ko-fi 请我们喝杯咖啡。",
    "castLine": {
      "sara": "6 岁。喜欢她的花园。",
      "lucy": "一只到处探险的小橘猫。",
      "tom": "7 岁。喜欢修东西。",
      "ben": "6 岁。在面包店帮忙。"
    }
  },
  "product": {
    "relatedFallback": "和它一起用",
    "hub": {
      "metaTitle": "功能 | Study Brew",
      "metaDescription": "Study Brew 里的全部功能：点单词、词典、笔记与导入、单词与复习、单词卡、故事与短文。",
      "title": "Study Brew 里的全部功能",
      "line": "六件工具，帮你读、存、记住英语单词。",
      "learnMore": "了解更多 \u2192",
      "ctaTitle": "从一个单词开始。",
      "ctaSub": "可以免费开始。"
    },
    "dictionary": {
      "metaTitle": "词典 | Study Brew",
      "metaDescription": "Study Brew 自己的词典，由学习者一起塑造：每个单词都有简单和进阶两种释义，被选得最多的释义会排在前面。没有一条是临时生成的。",
      "eyebrow": "词典",
      "title": "由学习者一起塑造的词典。",
      "lead": "Study Brew 正在建自己的词典。释义不会临时编出来，被选得最多的释义会排到最前面。",
      "secondary": "看看这个例子",
      "tags": ["简单和进阶两种释义", "学习者决定哪个排前面", "先看我们故事里的词"],
      "demoLabel": "选一个合适的释义",
      "demoNote": "只是例子，不是实时数据",
      "stepsTitle": "释义是怎么往前排的。",
      "steps": [
        { "title": "存下一个单词", "body": "存的时候会带一个释义，简单或进阶，看你在设置里选的是哪个。" },
        { "title": "改一下释义", "body": "不对？打开「改释义」，选一个合适的。你的单词会记住你选的那个。" },
        { "title": "选得多的往前排", "body": "一个释义被选得最多时，下一个查这个词的人会先看到它。我们每天检查一次。" },
      ],
      "orderTitle": "先看我们自己的释义。",
      "orderText": "每个故事和短文都有要认识的单词，每个都配一条 Study Brew 自己的释义。你会先看到这些，简单的和进阶的都有。新故事会不断增加，一个之前没人查过的词，查一次之后就留给下一个学习者。",
      "simpleTitle": "简单，还是进阶。",
      "simpleSub": "默认是简单。在设置的「释义」里可以切换。它对你新存的单词生效。",
      "specTitle": "一眼看完。",
      "specRows": [
        { "label": "释义级别", "value": "简单（默认）和进阶" },
        { "label": "在哪里切换", "value": "设置里的「释义」" },
        { "label": "显示顺序", "value": "先 Study Brew 释义，再简单，再进阶" },
        { "label": "改已存的单词", "value": "在笔记、故事、短文和单词列表里都能改" },
        { "label": "学习者偏好", "value": "每天检查一次" },
        { "label": "我们自己的释义", "value": "Study Brew 自己的释义，覆盖故事和短文里的词" },
        { "label": "实时生成", "value": "没有。释义永远不会临时编出来。" }
      ],
      "specNoteBefore": "来源都列在",
      "specNoteLink": "来源页",
      "relatedTitle": "在哪里会看到它。",
      "ctaTitle": "帮它把词选对。",
      "ctaSub": "可以免费开始。选一个合适的释义。"
    },
    "flashcards": {
      "metaTitle": "单词卡 | Study Brew",
      "metaDescription": "自己做英语单词卡组，或者从现成的卡组开始。随时学一组，还能导出成 CSV 或 Excel。",
      "eyebrow": "单词卡",
      "title": "为现在正在学的东西做卡组。",
      "lead": "从现成的卡组开始，也可以把你自己要记的单词做成一组，为了上课、出门旅行或者一场考试。",
      "secondary": "试试免费卡组",
      "tags": ["自带入门卡组", "自己的卡组", "导出成 CSV 或 Excel"],
      "moveTitle": "点几下，把存下的单词放进卡组。",
      "moveText": "从单词列表里挑几个词，选一个卡组，就好了。想学的时候，整组一起学。",
      "calloutTitle": "免费卡组，不用注册。",
      "calloutText": "先在这个网站上用免费卡组热热身。",
      "calloutButton": "打开免费卡组",
      "exportTitle": "卡组带到哪里都行。",
      "exportText": "任何卡组都能导出成 CSV 或 Excel。",
      "specTitle": "免费版和 Plus 的卡组。",
      "specHeaders": ["", "免费", "Plus"],
      "specRows": [
        { "label": "自己的卡组", "values": ["1 组", "不限"] },
        { "label": "入门卡组", "values": ["全部", "全部"] },
        { "label": "导出", "values": ["可以", "可以"] }
      ],
      "ctaTitle": "今晚就做你的第一组卡。",
      "ctaSub": "可以免费开始。"
    },
    "notesAndImport": {
      "metaTitle": "笔记与导入 | Study Brew",
      "metaDescription": "把网页、PDF、Word 文件和自己的文字变成干净的笔记，能读也能学。用笔记本和文件夹整理起来。",
      "eyebrow": "笔记与导入",
      "title": "把任何英语材料放进你的笔记本。",
      "lead": "粘一个链接、放一个文件，或者自己打字。它会变成一份干净的笔记，可以一个词一个词地读。",
      "secondary": "看看导入",
      "tags": ["链接、PDF、Word 文件和文字", "边写边自动保存", "按 \u2318K 搜所有笔记"],
      "demoLabel": "选一个来源，看它变成笔记",
      "pdfTitle": "课程 PDF，只留你要的那几页。",
      "pdfText": "选一段页码，或者按章节拆开。已经导入过的页面 Study Brew 会认出来，不会重复。",
      "shelfTitle": "每门课、每个主题、每个目标，一个笔记本。",
      "shelfSub": "文件夹有自己的颜色。回收站里的笔记会保留 30 天。",
      "shelfNotebooks": [
        { "name": "科学课", "notes": 12 },
        { "name": "雅思阅读", "notes": 8 },
        { "name": "工作邮件", "notes": 5 }
      ],
      "shelfSearchQuery": "光合",
      "shelfSearchResults": [
        { "title": "光合作用入门", "notebook": "科学课" },
        { "title": "光合作用与光", "notebook": "科学课" }
      ],
      "specTitle": "免费版和 Plus 的笔记。",
      "specHeaders": ["", "免费", "Plus"],
      "specRows": [
        { "label": "笔记本", "values": ["1 个", "不限"] },
        { "label": "导入次数", "values": ["每月 3 次", "每月 100 次"] },
        { "label": "每次导入的 PDF 页数", "values": ["10 页", "300 页"] },
        { "label": "导入类型", "values": ["全部", "全部"] },
        { "label": "回收站", "values": ["30 天", "30 天"] }
      ],
      "specNote": "Plus 每天最多导入 20 次。",
      "ctaTitle": "你的阅读，都在一个地方。",
      "ctaSub": "从一个免费笔记本开始。"
    },
    "wordsAndReview": {
      "metaTitle": "单词与复习 | Study Brew",
      "metaDescription": "存下的每个单词都在一个列表里，每天一次短复习，在你要忘之前把单词带回来。",
      "eyebrow": "单词与复习",
      "title": "存下的每个单词都会回来。",
      "lead": "每天一次短复习，正好在你要忘的时候把单词带回来。杯子会一点点满起来。",
      "secondary": "试一次复习",
      "tags": ["新词明天回来", "再来、不错、简单", "键盘：空格、1、2、3"],
      "demoLabel": "试一次短复习",
      "timelineTitle": "难的词多来几次，简单的少来几次。",
      "timelinePoints": [
        { "when": "今天", "what": "你把它存下来" },
        { "when": "明天", "what": "第一次复习" },
        { "when": "之后", "what": "越来越不常出现，因为你记得越来越牢" }
      ],
      "timelineSub": "选「再来」，这个词会早点回来。选「简单」，它会推得更远。",
      "listTitle": "所有单词，一个列表。",
      "listText": "筛选、排序、搜索。改一个词的释义，把它放进卡组，或者一次删掉几个。随时导出成 CSV 或 Excel。",
      "chartTitle": "看看这一周积累了多少。",
      "ctaTitle": "每天五分钟就够了。",
      "ctaSub": "免费存 100 个单词。Plus 不限量。"
    },
    "tapAWord": {
      "metaTitle": "点单词 | Study Brew",
      "metaDescription": "点一下英语单词，释义就在它下面出现，然后存下来复习。笔记、故事和短文里都能用。释义不会临时编出来。",
      "eyebrow": "点单词",
      "title": "点一下单词，看看它是什么意思。",
      "lead": "释义就在单词下面打开，不用离开这一页。再点一下，就把它存进杯子，等着复习。",
      "secondary": "在下面试试",
      "tags": ["笔记、故事和短文里都能用", "简单或进阶释义", "释义不会临时编出来"],
      "demoLabel": "试试点一个单词",
      "switchTitle": "选一个合适的释义。",
      "switchText": "每个单词都有一条用简单英语写的简单释义。想要更多细节？切到进阶。Study Brew 会记住你的选择，这个词就一直用你选的那个释义。",
      "useTitle": "你读的任何东西都能用。",
      "useSub": "不管英语从哪来，都是同一种点法。",
      "useCases": [
        { "title": "在听的故事", "body": "跟着音频读，听到没听清的地方就点一下。" },
        { "title": "网上的一篇文章", "body": "粘一个链接，它就变成一份干净的笔记。" },
        { "title": "课上发的 PDF", "body": "导入你要的那几页，一个词一个词地读。" },
        { "title": "自己写的文字", "body": "粘一封邮件或一条消息，把每个词都查一遍。" }
      ],
      "stepsTitle": "点三下，从新词到认识的词。",
      "steps": [
        { "title": "点这个词", "body": "笔记、故事或短文里的任何词。" },
        { "title": "看释义", "body": "它在单词下面打开，正文还在原来的位置。" },
        { "title": "存下来", "body": "它进你的杯子，在每天的复习里再出现。" }
      ],
      "specTitle": "一眼看完。",
      "specRows": [
        { "label": "用在哪里", "value": "笔记、故事和短文" },
        { "label": "释义来自", "value": "Simple Wiktionary、WordNet 和 Study Brew 自己的释义" },
        { "label": "收录单词", "value": "约 156,000 个" },
        { "label": "释义级别", "value": "简单和进阶" },
        { "label": "可存单词", "value": "免费版 100 个，Plus 不限" },
        { "label": "中国大陆", "value": "不用 VPN 也能用" },
        { "label": "中文释义", "value": "繁体和简体", "soon": true }
      ],
      // Not shown here: this page has its own last rows. Source for zh-TW.
      "ownLanguageRow": { "label": "中文意思", "value": "就在英文释义下面" },
      "ctaTitle": "下一个单词，只差一次点击。",
      "ctaSub": "可以免费开始。没有 AI，没有广告。"
    },
    "storiesAndReads": {
      "metaTitle": "故事与短文 | Study Brew",
      "metaDescription": "免费的分级英语故事，有音频，由一位同样在学英语的人朗读，还有可以读的短篇。点任意单词，再用一个小问题检查一下。",
      "eyebrow": "故事与短文",
      "title": "可以听的故事，可以读的短文。",
      "lead": "分级故事配真实音频，每个级别都有短文。每个故事都免费，每个单词都能点。",
      "secondary": "看看故事",
      "tags": ["由一位同样在学英语的人朗读", "不用 AI 声音", "每个故事都免费"],
      "demoLabel": "一个故事播放器",
      "shelfTitle": "三档节目，三种心情。",
      "shelfShows": [
        { "name": "Study Brew", "label": "日常生活 \u00b7 B1\u2013B2", "text": "Anna、Daniel、Lisa 和 Chloe 在工作、在家里、在城里。" },
        { "name": "Story Brew", "label": "睡前故事 \u00b7 B1\u2013B2", "text": "Luna、Maja 公主和朋友们安静的故事。" },
        { "name": "Story Valley", "label": "给孩子的 \u00b7 A1\u2013A2", "text": "Sara 和朋友们短短的、简单的故事。" }
      ],
      "shelfListenPrefix": "听 ",
      "shelfListenSuffix": " \u2192",
      "readsTitle": "想读一会儿，就来一篇短文。",
      "readsText": "选一个类别和一个级别：A 是 A1\u2013A2，B 是 B1\u2013B2。点任意单词，读完标成已读。",
      "quizTitle": "一个小问题，看看你听懂了没有。",
      "ctaTitle": "按下播放，听你的第一个故事。",
      "ctaSub": "听不用注册。注册后可以存单词。"
    },
    "demo": {
      "ofLabel": " / ",
      "cardsInline": " 张",
      "cardsWord": "张",
      "meaningPick": {
        "yourNote": "你的笔记",
        "changeMeaning": "改释义：哪一个合适？",
        "empty": "点一个释义，看看接下来会发生什么。",
        "saved": "你的单词已经用这个释义存好了。",
        "nextLead": "被选得最多的释义，会排在下一个查",
        "nextTail": " 的人前面：",
        "shownFirst": "排在最前",
        "startAgain": "重新开始"
      },
      "meaningOrder": {
        "rows": [
          { "name": "Study Brew", "text": "我们故事和短文里的 Study Brew 释义，以及被学习者选得最多的那些。" },
          { "name": "简单", "text": "更容易的英语。用进阶的话就跳过。" },
          { "name": "进阶", "text": "完整词典。" }
        ]
      },
      "simpleAdvanced": {
        "cards": [
          { "name": "简单", "tag": "默认", "points": ["用更容易的英语写的释义。", "一个词没有简单释义时，你会看到进阶的那条。"] },
          { "name": "进阶", "tag": null, "points": ["来自完整词典的释义。", "细节更多，可以选的释义也更多。"] }
        ]
      },
      "deckShelf": {
        "aria": "卡组",
        "starter": "入门",
        "yours": "我的",
        "showMeaning": "看意思",
        "cardsInline": " 张",
        "ofOne": " \u00b7 第 1 张，共 ",
        "decks": [
          { "name": "旅行单词", "count": 24, "kind": "入门" },
          { "name": "工作邮件", "count": 18, "kind": "入门" },
          { "name": "日常动词", "count": 30, "kind": "入门" },
          { "name": "科学课", "count": 15, "kind": "我的" },
          { "name": "雅思第 3 周", "count": 22, "kind": "我的" }
        ]
      },
      "deckMove": {
        "deck": "雅思第 3 周",
        "move": "移入 3 个单词",
        "moved": "\u2713 已移入，撤销"
      },
      "sheet": { "word": "单词", "meaning": "释义", "deck": "卡组" },
      "meaningSwitch": {
        "aria": "释义级别",
        "simple": "简单",
        "advanced": "进阶",
        "verb": "动词",
        "savedSimple": "\u2713 已用这个释义保存",
        "savedAdvanced": "\u2713 已用进阶释义保存"
      },
      "import": {
        "aria": "从哪儿导入",
        "before": "导入前",
        "after": "导入后",
        "pasteText": "粘贴文字",
        "sources": ["链接", ".docx", ".txt", "PDF", "粘贴"],
        "kinds": ["Word 文件 \u00b7 2 页", "文本文件 \u00b7 3 KB", "PDF \u00b7 4 页"]
      },
      "pdf": {
        "pages": "页码",
        "to": "到",
        "split": "按章节拆开",
        "skipped": "有 2 页已经导入过，已跳过"
      },
      "notebook": { "notes": " 条笔记" },
      "review": {
        "tapSpace": "点一下，或者按空格翻面",
        "again": "再来",
        "good": "不错",
        "easy": "简单",
        "cupFull": "杯子满了。明天见。",
        "startAgain": "重新开始",
        "reviewedToday": "今天已复习",
        "ofTotal": "{a} / {b}",
        "showMeaningAria": "{word}，看看意思"
      },
      "wordList": {
        "search": "搜索单词",
        "export": "导出",
        "filters": ["全部", "新词", "在学", "已会"],
        "word": "单词",
        "meaning": "释义",
        "status": "状态",
        "ariaFilter": "筛选单词"
      },
      "week": {
        "learnedThisWeek": "这一周学到",
        "streakOne": "连续 {n} 天",
        "streakMany": "连续 {n} 天",
        "dailyGoal": "每日目标",
        "wordsADay": "个单词",
        "chartAria": "每天学到的单词：{days}。每日目标 {goal} 个。",
        "days": ["一", "二", "三", "四", "五", "六", "日"]
      },
      "tapWord": {
        "sidebarTitle": "Luna 的笔记",
        "nav": ["今日", "故事", "短文", "复习", "单词", "笔记本"],
        "hint": "点带虚线的单词。在 App 里，每个词都能点。",
        "saveWord": "存下这个词",
        "saved": "\u2713 已存",
        "wordsInCup": "个单词在你的杯子里",
        "yourWords": "你从这个故事里存的词",
        "empty": "点一个单词，然后存下来。它会出现在这里，也会出现在下一次复习里。"
      },
      "readSwitch": {
        "category": "日常生活",
        "aria": "级别",
        "markRead": "标成已读",
        "read": "已读 \u2713"
      },
      "quiz": { "right": "\u2713 答对了", "wrong": "\u2717 不对" },
      "player": {
        "ariaPosition": "播放进度",
        "ariaBack": "后退 10 秒",
        "ariaForward": "前进 10 秒",
        "ariaPlay": "播放",
        "ariaPause": "暂停",
        "ariaSpeed": "速度",
        "download": "下载一次，就留在你的设备上。",
        "ariaAlsoOn": "也可以在这里听",
        "ariaBefore": "听之前",
        "wordsHeading": "听之前，先认识 {n} 个单词"
      }
    }
  },
  "flashcards": {
    "metaTitle": "免费英语单词卡 | Study Brew",
    "metaDescription": "免费的 B1\u2013B2 英语单词卡组：日常单词、动词、习语和语法。不用注册。",
    "eyebrow": "免费练习 \u00b7 不用注册",
    "titleLine1": "单词卡，",
    "titleLine2": "免费请你用。",
    "intro": "给 B1\u2013B2 学习者的短卡组：日常单词、动词、习语和语法。翻一翻，考考自己，看看哪些词你已经会了。",
    "decksAria": "卡组",
    "study": "开始学 \u2192",
    "soon": "马上来",
    "ownTitle": "想做自己的卡组？",
    "ownBody": "在 Study Brew App 里，你从笔记里存下的每个单词都会变成一张卡，每天还有一次复习。",
    "ownCta": "免费注册",
    "deckMetaSuffix": "卡组 | Study Brew",
    "deckNotFound": "找不到这个卡组 | Study Brew",
    "categories": {
      "everyday-words": { "name": "日常单词", "description": "一直在用的那些词。从这里开始。" },
      "verbs": { "name": "动词", "description": "动作、状态，还有让句子动起来的词。" },
      "idioms": { "name": "习语", "description": "意思不等于字面的那些说法。" },
      "grammar": { "name": "语法", "description": "自然英语背后的那些规则和结构。" }
    },
    "deck": {
      "back": "\u2190 单词卡",
      "shuffle": "打乱顺序",
      "startOver": "从头开始",
      "cardOf": "第 {n} / {total} 张",
      "backForAnother": "再来一次",
      "roundProgress": "这一轮的进度",
      "flipCard": "翻面：{word}",
      "backOfCard": "卡片背面：{word}",
      "tapSpace": "点一下，或者按空格翻面",
      "example": "例句",
      "stillLearning": "还在学",
      "comesBack": "最后会再出现一次",
      "press1": " \u00b7 按 1",
      "knewIt": "我会了",
      "nextCard": "下一张",
      "press2": " \u00b7 按 2",
      "backButton": "上一个",
      "backArrow": "\u2190 ",
      "flipToRate": "翻面之后才能选",
      "skip": "跳过 \u2192",
      "thisRound": "这一轮",
      "knew": "会了",
      "toGo": "还没看",
      "kbdSpace": "空格",
      "kbdFlip": " 翻面 \u00b7 ",
      "kbd1": "1",
      "kbdStill": " 还在学 \u00b7 ",
      "kbd2": "2",
      "kbdKnew": " 我会了 \u00b7",
      "kbdMove": " 移动",
      "keepTitle": "想留下这些词？",
      "keepBody": "把「还在学」的卡存进 Study Brew App 的每日复习里。",
      "signUp": "免费注册",
      "finished": "这组学完了",
      "youKnew": "这一轮 {total} 个，你认出了 {knew} 个。",
      "lineAll": "全都认出来了。不错。",
      "lineSkipped": "不错。想再看跳过的卡，就从头开始。",
      "lineOne": "不错。这一个还在学，再来一遍，或者先存下来以后再看。",
      "lineMany": "不错。这 {n} 个还在学，再来一遍，或者先存下来以后再看。",
      "studyOne": "再学一遍这一个",
      "studyMany": "再学一遍这 {n} 个",
      "pickAnother": "换一组卡",
      "cupAria": "一个快满的杯子",
      "nouns": { "everyday-words": "日常单词", "verbs": "动词", "idioms": "习语", "grammar": "语法卡" },
      "kindVerb": "动词",
      "kindIdiom": "习语",
      "kindGrammar": "语法",
      "kindWord": "单词"
    }
  },

  "help": {
    "chrome": {
      "helpCenter": "帮助中心",
      "titleSuffix": " | Study Brew 帮助",
      "backToHelp": "\u2190 帮助中心",
      "navAria": "帮助文章",
      "soon": "即将上线",
      "previous": "\u2190 上一篇",
      "next": "下一篇 \u2192",
      "moreAria": "更多帮助文章",
      "feedbackQuestion": "这篇有帮助吗？",
      "yes": "有帮助",
      "no": "没帮助",
      "thanks": "谢谢你的反馈。",
      "searchPlaceholder": "搜索你想问的问题\u2026",
      "searchAria": "搜索帮助文章",
      "resultsAria": "帮助文章",
      "noResults": "没找到相关文章。换个词试试，或者{contact}。",
      "contactLink": "联系我们",
      "tipLabel": "小提示：",
      "noteLabel": "注意：",
      "articleCountOne": "{n} 篇文章",
      "articleCountMany": "{n} 篇文章"
    },
    "hub": {
      "metaTitle": "帮助 | Study Brew",
      "metaDescription": "关于笔记、单词、复习、故事和账号的简短说明，每一条都告诉你它在 App 的哪里。",
      "heroEyebrow": "帮助中心",
      "heroTitle1": "有什么我们可以",
      "heroTitle2": "帮你弄明白的？",
      "heroIntro": "选一个话题，答案就摆在上下文里，还配了小预览，告诉你这件事在 App 的哪里发生。",
      "chips": {
        "import": "导入笔记",
        "definitions": "释义",
        "cup": "杯子",
        "beta": "内测码"
      },
      "newHere": "第一次来？",
      "noteCrumb": "我的笔记本 / 我们为什么睡觉",
      "tourCta": "2 分钟导览 \u2192",
      "topicsLabel": "话题",
      "startLabel": "从这里开始",
      "rail": {
        "notes-notebooks": "笔记和笔记本",
        "words-review": "单词和复习",
        "stories-audio": "故事和音频",
        "account-plans": "账号和套餐",
        "privacy-data": "隐私和数据"
      },
      "stillStuck": "还是没解决？",
      "stillStuckBody": "真实的问题，会决定我们下一步先修什么。",
      "contactCta": "联系我们 \u2192",
      "startHeading": "先看这几篇",
      "startSub": "第一周最值得知道的三件事。",
      "guides": [
        { "title": "5 分钟上手", "body": "读一篇短故事，点一个单词，存下来。不用注册。" },
        { "title": "把你自己读的东西带进来", "body": "把网页、PDF、Word 文件或粘贴的文字，导入成一篇笔记。" },
        { "title": "复习是怎么进行的", "body": "为什么存下的词明天还会回来，杯子是什么意思，连续天数怎么算。" }
      ],
      "pickHeading": "选一个话题",
      "pickSub": "每张卡片都会告诉你，答案在 App 的哪里。",
      "topicCards": {
        "getting-started": { "body": "头五分钟、游客模式、注册账号。" },
        "notes-notebooks": { "body": "导入链接和文件、文件夹、搜索和回收站。" },
        "words-review": { "body": "释义、状态、卡组、导出，还有那只杯子。" },
        "stories-audio": { "body": "对着原文听、难度、收藏的单词。" },
        "account-plans": { "body": "内测码、Plus、个人资料和删除数据。" },
        "privacy-data": { "body": "Study Brew 会存什么，怎么导出或删除。" }
      },
      "articlesCount": "{n} 篇文章 \u2192",
      "demo": {
        "importTitle": "导入到笔记里",
        "importSub": "网页 \u00b7 PDF \u00b7 Word \u00b7 文字",
        "savedWord": "已收藏",
        "free": "免费版",
        "plusBeta": "PLUS \u00b7 内测",
        "privacyBold": "你的单词只属于你",
        "privacyRest": " \u00b7 随时导出或删除"
      },
      "faqHeading": "顺带知道",
      "faq": [
        {
          "q": "试用需要注册吗？",
          "a": "不用。任何一篇公开故事都能读，也能当游客收藏单词。注册之后，你回来时笔记、单词和连续天数都还在。"
        },
        {
          "q": "Study Brew 用 AI 生成释义吗？",
          "a": "不用。释义来自导进 App 的免费词典，再加上学习者自己保存下来的意思。没有 AI 写你的笔记，也没有 AI 读故事。"
        },
        {
          "q": "故事音频是从哪里加载的？",
          "a": "直接从 Study Brew 加载。听故事不需要再注册别的账号，也不用装别的 App，在故事旁边点播放就行。"
        },
        {
          "q": "收藏的单词什么时候会回来？",
          "a": "收藏的词第二天到期，之后就按间隔重复的节奏回来。「今日」页面上的杯子会显示有多少词在等。"
        },
        {
          "q": "有手机 App 吗？",
          "a": "在手机浏览器里就能用，有手机版菜单。iPad、iPhone 和 Mac 的原生 App 已经在路线图上了。"
        }
      ]
    },
    "topics": {
      "getting-started": {
        "title": "新手入门",
        "intro": "头五分钟、游客模式、注册账号。",
        "metaDescription": "怎么开始用 Study Brew：一分钟存下第一个单词、不注册先当游客试、以及在手机上使用。",
        "articles": {
          "get-started-in-5-minutes": {
            "title": "5 分钟上手",
            "description": "大约一分钟就能存下第一个单词，不用注册。"
          },
          "trying-without-an-account": {
            "title": "不注册也能先试",
            "description": "当游客能做什么，以及怎么留住你的单词。"
          },
          "using-on-your-phone": {
            "title": "在手机上使用",
            "description": "用手机浏览器就能用 Study Brew。"
          }
        }
      },
      "notes-notebooks": {
        "title": "笔记和笔记本",
        "intro": "导入、笔记本和文件夹、搜索和回收站。",
        "metaDescription": "怎么把网页、PDF、Word 文件和文字导入成笔记，用笔记本和文件夹整理，以及搜索和找回它们。",
        "articles": {
          "import-into-a-note": {
            "title": "导入到笔记里",
            "description": "网页、PDF、Word 文件或文字都能导进来。"
          },
          "notebooks-and-folders": {
            "title": "笔记本和文件夹",
            "description": "用笔记本和彩色文件夹整理笔记。"
          },
          "search-and-trash": {
            "title": "搜索和回收站",
            "description": "快速找到任何一篇笔记，删掉的也能找回来。"
          }
        }
      },
      "words-review": {
        "title": "单词和复习",
        "intro": "收藏单词、复习单词、导出单词。",
        "metaDescription": "怎么点单词看意思并收藏、每天复习自己的单词，以及导出成 CSV 或 Excel。",
        "articles": {
          "tap-a-word-save-it": {
            "title": "点一下单词，存下来",
            "description": "看单词是什么意思，然后收藏。"
          },
          "how-reviewing-works": {
            "title": "复习是怎么进行的",
            "description": "翻面、打分，每天把杯子清空。"
          },
          "export-your-words": {
            "title": "导出你的单词",
            "description": "把单词下载成 CSV 或 Excel。"
          }
        }
      },
      "stories-audio": {
        "title": "故事和音频",
        "intro": "听故事，也从故事里收藏单词。",
        "metaDescription": "怎么在这里、Spotify 或 Apple Podcasts 上听 Study Brew 的故事，以及一边读一边听时怎么收藏生词。",
        "articles": {
          "listening-to-stories": {
            "title": "听故事",
            "description": "在这里、Spotify 或 Apple Podcasts 上播放故事。"
          },
          "saving-words-from-stories": {
            "title": "从故事里收藏单词",
            "description": "一边读一边听，顺手把单词存下来。"
          }
        }
      },
      "account-plans": {
        "title": "账号和套餐",
        "intro": "免费版和 Plus，还有内测码。",
        "metaDescription": "免费版和 Plus 各自包含什么，以及怎么用内测码开启 Plus。",
        "articles": {
          "free-and-plus": {
            "title": "免费版和 Plus",
            "description": "两个套餐各自包含什么。"
          },
          "beta-codes": {
            "title": "内测码",
            "description": "用内测码开启 Plus。"
          }
        }
      },
      "privacy-data": {
        "title": "隐私和数据",
        "intro": "Study Brew 会存什么，怎么导出或删除。",
        "metaDescription": "Study Brew 会存什么、绝不会拿你的数据做什么，以及怎么下载你的单词或删除账号。",
        "articles": {
          "what-study-brew-stores": {
            "title": "Study Brew 会存什么",
            "description": "我们存什么，以及我们绝不会做的事。"
          },
          "export-or-delete-your-data": {
            "title": "导出或删除你的数据",
            "description": "下载你的单词，或者删除账号。"
          }
        }
      }
    },
    "articles": {
      "get-started-in-5-minutes": {
        "readTime": "2 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "5 分钟上手 | Study Brew",
        "metaDescription": "大约一分钟就能存下第一个英文单词，不用注册。第一天用 Study Brew，是这样用的。",
        "intro": "大约一分钟就能存下第一个英文单词。开始的时候不用注册。",
        "previewLabel": "预览",
        "previewWhere": "在哪里发生",
        "flow": ["读故事", "点单词", "存下来", "复习"],
        "stepsHeading": "头五分钟",
        "steps": [
          { "title": "点「开始」。", "body": "打开 {app}，点{start}。不用邮箱，也不用密码。" },
          { "title": "选一个话题。", "body": "选你想读的话题，比如旅行、吃饭、健康。会给你一篇短短的、简单的小故事。拿不定主意？点{surprise}。" },
          { "title": "点一个单词。", "body": "不认识的词，点一下，意思就显示在它下面。" },
          { "title": "存下来。", "body": "点{save}。想存多少就存多少，然后点{next}。" },
          { "title": "见到你的第一个单词。", "body": "你会看到第一张单词卡，上面有意思，还有一个例句。" }
        ],
        "start": "开始",
        "surprise": "随便来一篇",
        "save": "收藏",
        "next": "下一个",
        "backHeading": "单词什么时候会回来",
        "backBody": "存下的单词会再回来，这样你就不会忘。每复习一次，就是喝一小口。",
        "sips": [
          { "when": "明天", "sip": "第一口" },
          { "when": "3 天后", "sip": "第二口" },
          { "when": "一周后", "sip": "第三口" }
        ],
        "cupBody": "{today}页面上的杯子，会显示有多少个单词在等你。",
        "today": "今日",
        "keepHeading": "把单词留住",
        "keepBody": "点{keep}，填上你的邮箱，然后点 Study Brew 邮件里的链接。单词会搬到你的账号里，换手机、换电脑都能用。",
        "keep": "留住我的单词",
        "tipEmail": "QQ 邮箱、163、Gmail、Outlook 都能用。",
        "noteDevice": "不注册的话，单词只存在这台设备上。"
      },
      "trying-without-an-account": {
        "readTime": "1 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "不注册也能先试 | Study Brew",
        "metaDescription": "当游客能做什么，以及怎么留住你的单词。",
        "intro": "不用注册就能直接用 Study Brew。不用邮箱，也不用密码。",
        "guestHeading": "当游客能做什么",
        "guest": ["读每一篇故事和短文", "点单词并收藏", "每天复习你的单词", "把文字粘贴进笔记"],
        "accountHeading": "哪些需要免费账号",
        "account": ["导入链接和文件", "使用内测码", "在另一台手机或电脑上用你的单词"],
        "makeHeading": "注册账号",
        "steps": [
          { "title": "点「注册账号」。", "body": "它在{today}页面最上面。" },
          { "title": "填上你的邮箱。", "body": "QQ 邮箱、163、Gmail、Outlook 都能用。" },
          { "title": "点邮件里的链接", "body": "就在 Study Brew 发给你的那封邮件里。" }
        ],
        "today": "今日",
        "makeAccount": "注册账号",
        "stays": "当游客时存下的东西，都会跟着你。",
        "note": "当游客时，单词只存在这台设备上。很久不用的游客账号可能会被删除。"
      },
      "using-on-your-phone": {
        "readTime": "1 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "在手机上使用 | Study Brew",
        "metaDescription": "用手机浏览器就能用 Study Brew。",
        "intro": "Study Brew 在手机浏览器里就能用，不用装任何东西。",
        "steps": [
          { "title": "打开 {app}", "body": "Safari、Chrome 或者任何浏览器都行。" },
          { "title": "登录", "body": "用你的邮箱。笔记和单词在每台设备上都是同一份。" }
        ],
        "aroundHeading": "怎么用",
        "around": [
          "点左上角的{menu}按钮，打开今日、故事、短文、复习、单词和你的笔记本。",
          "点上面的{search}，就能找到一篇笔记。",
          "读故事、点单词的时候，故事音频会在屏幕底部继续播。"
        ],
        "menu": "菜单",
        "search": "搜索",
        "tipHome": "把 app.studybrew.co 添加到主屏幕，一点就能打开。",
        "noteApps": "iPhone、iPad 和 Mac 的原生 App 已经在{roadmap}上了。",
        "roadmap": "路线图"
      },
      "import-into-a-note": {
        "readTime": "3 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "导入到笔记里 | Study Brew",
        "metaDescription": "把网页、Word 文件、PDF 或你自己写的文字导进来，变成 Study Brew 里的一篇笔记。",
        "intro": "把网页、课上发的文件，或者你自己写的文字导进来。Study Brew 会把它变成笔记本里一篇干净的笔记，可以直接读、直接标注。里面每个词都能点开看意思。",
        "previewLabel": "预览",
        "previewWhere": "在哪里发生",
        "previewTitle": "导入到笔记里",
        "previewBadge": "新",
        "previewAria": "导入方式",
        "previewTabs": [
          { "label": "粘贴链接", "box": "news-site.com/why-we-sleep", "hint": "网页" },
          { "label": "上传文件", "box": "把 .docx、.txt 或 PDF 拖到这里", "hint": "PDF \u00b7 Word \u00b7 文字" },
          { "label": "粘贴文字", "box": "粘贴或输入你的文字\u2026", "hint": "长度不限" }
        ],
        "previewCta": "导入 \u2192",
        "waysHeading": "三种导入方式",
        "steps": [
          { "title": "粘贴链接。", "body": "粘贴文章或网页的地址。Study Brew 只留正文，菜单和广告都去掉。" },
          { "title": "上传文件。", "body": "可以选 Word 文件（{docx}）、文本文件（{txt}），或者 PDF。" },
          { "title": "粘贴文字。", "body": "粘贴或输入什么都行：课堂笔记、一封邮件、一章书。" }
        ],
        "docx": ".docx",
        "txt": ".txt",
        "afterSteps": "然后点{import}。笔记会马上打开，并存进你导入时选的那个笔记本里。",
        "import": "导入",
        "tipGuest": "还没注册就来试？文字可以直接粘贴。导入链接和文件需要一个免费账号。",
        "pdfHeading": "PDF",
        "pdfBody": "PDF 导入还在内测。PDF 是在你的浏览器里读的，不会被上传，只会发出文字内容。导入前你可以选页码范围。",
        "limitsHeading": "额度",
        "limitSr": "额度",
        "free": "免费版",
        "plus": "Plus",
        "limits": [
          { "label": "每月导入次数", "free": "3", "plus": "100" },
          { "label": "每次导入的 PDF 页数", "free": "10", "plus": "300" },
          { "label": "Word 或文本文件大小", "free": "4 MB", "plus": "4 MB" },
          { "label": "PDF 文件大小", "free": "50 MB", "plus": "50 MB" }
        ],
        "noteLimits": "额度只限制新的导入。阅读、编辑、复习和导出一直都能用。"
      },
      "notebooks-and-folders": {
        "readTime": "2 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "笔记本和文件夹 | Study Brew",
        "metaDescription": "用笔记本和彩色文件夹整理你的笔记。",
        "intro": "笔记本能把笔记理清楚。每门课、每个话题、每个目标，都可以建一个。",
        "makeHeading": "建一个笔记本",
        "makeBody": "打开{notebooks}，点{newNotebook}，给它起个名字。",
        "notebooks": "笔记本",
        "newNotebook": "新建笔记本",
        "addHeading": "加笔记",
        "addBody": "打开一个笔记本，点{newNote}。你也可以{import}网页、文件或文字。",
        "newNote": "新建笔记",
        "import": "导入",
        "foldersHeading": "文件夹",
        "steps": [
          { "title": "点「新建文件夹」", "body": "在笔记本里面。" },
          { "title": "起个名字，选一个颜色。", "body": "" },
          { "title": "把笔记移进去", "body": "用笔记菜单里的{moveTo}。" }
        ],
        "moveTo": "移动到",
        "noFolder": "没放进文件夹的笔记，会列在{label}下面。",
        "noFolderLabel": "未分类笔记",
        "wordsHeading": "这个笔记本里的单词",
        "wordsBody": "每个笔记本都会列出它的笔记里存过的单词，就在{label}下面。",
        "wordsLabel": "这个笔记本里的单词",
        "notePlan": "免费版可以建 1 个笔记本，文件夹想建多少都行。{plus}的笔记本不限量。",
        "plus": "Plus"
      },
      "search-and-trash": {
        "readTime": "1 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "搜索和回收站 | Study Brew",
        "metaDescription": "快速找到任何一篇笔记，删掉的也能找回来。",
        "searchHeading": "搜索",
        "searchBody": "按{cmd}（Windows 上是{ctrl}），或者点菜单里的{search}。输入标题或正文里的字，就能找到笔记本和笔记。",
        "cmd": "\u2318K",
        "ctrl": "Ctrl+K",
        "search": "搜索",
        "searchBody2": "还没输入的时候，会显示你最近的 5 篇笔记。用方向键选，按{enter}打开，按{esc}关掉。",
        "enter": "回车",
        "esc": "Esc",
        "trashHeading": "回收站",
        "trashBody": "删掉的笔记本和笔记会进{trash}，就在菜单里的「我的笔记」下面。",
        "trash": "回收站",
        "thButton": "按钮",
        "thDoes": "作用",
        "buttons": [
          { "label": "恢复", "does": "放回原来的位置" },
          { "label": "彻底删除", "does": "立刻删掉" },
          { "label": "清空回收站", "does": "把回收站里的全删掉" }
        ],
        "noteTrash": "回收站里的东西，30 天后会被彻底删除。"
      },
      "tap-a-word-save-it": {
        "readTime": "2 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "点一下单词，存下来 | Study Brew",
        "metaDescription": "在 Study Brew 里点任意一个单词就能看意思，再点一下就能收藏，以后在复习里见到它。",
        "intro": "有个词不认识？点它。意思马上出来，再点一下就能收藏。",
        "previewLabel": "预览",
        "previewWhere": "在哪里发生",
        "previewSave": "收藏",
        "previewSaved": "已收藏",
        "storiesHeading": "在故事和短文里",
        "steps": [
          { "title": "点一个单词。", "body": "意思会在一个小框里打开。" },
          { "title": "点「收藏」。", "body": "这个词在正文里出现的地方，都会加上一条青色的下划线。" }
        ],
        "notesHeading": "在你自己的笔记里",
        "notesBody": "选中一个词或一句话，然后点{saveWord}。意思会显示在它下面。想把释义收起来，就把笔记顶部的{defs}关掉。",
        "saveWord": "+ 收藏",
        "defs": "单词下显示释义",
        "afterHeading": "收藏之后",
        "afterBody": "每个收藏的词都会进{words}，并且{review}。在正文旁边的单词列表里，打开一个词的菜单，可以：",
        "words": "单词",
        "review": "在复习里回来",
        "menu": [
          { "title": "改意思：", "body": "从词典里换一个释义" },
          { "title": "移动到卡组", "body": "" },
          { "title": "移除", "body": "" }
        ],
        "tipDotted": "标着{dotted}的，是这篇里要求掌握的单词。点一下就能看意思。",
        "dotted": "黄色虚线",
        "noteMeanings": "释义来自免费的词典，不是 AI 生成的。"
      },
      "how-reviewing-works": {
        "readTime": "2 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "复习是怎么进行的 | Study Brew",
        "metaDescription": "收藏的单词在 Study Brew 里怎么回来：翻卡片、打分，看着杯子一点点空掉。",
        "intro": "你收藏的每个词，都会在复习里回来。每天花几分钟复习，就能把它记住。",
        "previewLabel": "预览",
        "previewWhere": "在哪里发生",
        "previewFront": "把卡片翻回正面",
        "previewBack": "翻开卡片看意思",
        "previewHint": "点一下翻面，或者按空格",
        "again": "重来",
        "good": "记得",
        "easy": "很简单",
        "stepsHeading": "一次复习是这样走的",
        "steps": [
          { "title": "打开复习。", "body": "点菜单里的{review}，或者从{today}开始。" },
          { "title": "翻卡片。", "body": "看着这个词，先想想它是什么意思，然后点一下卡片翻面。" },
          { "title": "打个分。", "body": "忘了就点{again}，记得就点{good}，觉得特别简单就点{easy}。" }
        ],
        "review": "复习",
        "today": "今日",
        "whenHeading": "单词什么时候会回来",
        "thYou": "你点的",
        "thBack": "单词回来的时间",
        "ratings": [
          { "label": "重来", "when": "这一轮里稍后再出现" },
          { "label": "记得", "when": "1 天后，再 3 天后，之后一次比一次久" },
          { "label": "很简单", "when": "4 天后，之后隔得更久" }
        ],
        "cupHeading": "杯子",
        "cupBody": "杯子显示还有多少单词在等你。点{good}和{easy}会喝掉一口；点{again}，这个词就留在杯子里，直到你记住它。",
        "cupBody2": "等着的单词越多，杯子就越大：",
        "cups": [
          { "name": "浓缩", "size": "50 个词以内" },
          { "name": "美式", "size": "100 个词以内" },
          { "name": "大杯拿铁", "size": "200 个词以内" }
        ],
        "streakHeading": "连续复习",
        "streakBody": "每天至少复习一个词，连续天数就会一直往下走。在复习页面里能看到，就在{learned}和{reviewed}旁边。",
        "learned": "这周学会的",
        "reviewed": "今天复习的",
        "tipKeys": "在电脑上，按{space}翻面，按{one}、{two}或{three}打分。",
        "space": "空格",
        "one": "1",
        "two": "2",
        "three": "3"
      },
      "export-your-words": {
        "readTime": "1 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "导出你的单词 | Study Brew",
        "metaDescription": "把单词下载成 CSV 或 Excel。",
        "intro": "你的单词是你的。免费版和 Plus 都能随时下载。",
        "steps": [
          { "title": "打开「单词」。", "body": "" },
          { "title": "点「导出」。", "body": "" },
          { "title": "选一种格式：", "body": "CSV 文件或 Excel（.xlsx）。" }
        ],
        "afterSteps": "先选中单词，就只导出选中的那些；不选就导出全部。",
        "fileHeading": "文件里有什么",
        "fileBody": "每个单词一行，包含这些列：",
        "columns": [
          "单词",
          "词性",
          "意思",
          "例句",
          "状态",
          "来源",
          "来自",
          "卡组",
          "下次复习",
          "收藏时间"
        ],
        "tipCsv": "CSV 可以导入 Anki、Quizlet 和大多数 App。Excel 文件用 Excel 和 Numbers 都能打开。"
      },
      "listening-to-stories": {
        "readTime": "2 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "听故事 | Study Brew",
        "metaDescription": "在这里、Spotify 或 Apple Podcasts 上播放故事。",
        "intro": "每篇故事都免费。可以读，可以听，也可以一边读一边听。",
        "findHeading": "找一篇故事",
        "findBody": "打开{stories}，按难度、节目或角色筛选。",
        "stories": "故事",
        "listenHeading": "听",
        "listenBody": "在{listen}框里，选一个播放的地方：",
        "listen": "听",
        "places": [
          "{playHere}Study Brew 自带的播放器",
          "{spotify}或{apple}，如果这篇故事也上了那里"
        ],
        "playHere": "在这里播放：",
        "spotify": "Spotify",
        "apple": "Apple Podcasts",
        "speedsBody": "自带的播放器有三档速度：{s1}、{s2}和{s3}。还可以往后退或往前跳 10 秒。",
        "stickyBody": "往下翻的时候，播放器会留在屏幕底部，方便你一边看一边听。",
        "tipSlow": "第一次先试 0.75\u00d7，再用 1\u00d7 听一遍。",
        "noteReal": "每篇故事都是真人读的，不是 AI。"
      },
      "saving-words-from-stories": {
        "readTime": "1 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "从故事里收藏单词 | Study Brew",
        "metaDescription": "一边读一边听，顺手把单词存下来。",
        "intro": "从故事里收藏单词，和短文里是一样的。",
        "steps": [
          { "title": "点一个单词。", "body": "意思会在一个小框里打开。" },
          { "title": "点「收藏」。", "body": "它会加上青色下划线，连同出处一起进{words}。" }
        ],
        "words": "单词",
        "knowHeading": "要求掌握的单词",
        "knowBody": "很多故事开头有 3 个要求掌握的单词。在你收藏之前，它们在正文里标着{dotted}。",
        "dotted": "黄色虚线",
        "quizHeading": "小测",
        "quizBody": "有些故事最后有一道小题，看看你读懂了多少。",
        "tipKeep": "点单词的时候，音频可以继续播。播放器会一直留在屏幕底部。"
      },
      "free-and-plus": {
        "readTime": "2 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "免费版和 Plus | Study Brew",
        "metaDescription": "两个套餐各自包含什么。",
        "intro": "每篇故事都免费，对所有人都一样。Plus 是给你带自己的材料进来用的。",
        "featureSr": "功能",
        "free": "免费版",
        "plus": "Plus",
        "plans": [
          { "label": "故事、短文和练习", "free": "全部", "plus": "全部" },
          { "label": "每日复习", "free": "有", "plus": "有" },
          { "label": "收藏的单词", "free": "100 个", "plus": "不限" },
          { "label": "笔记本", "free": "1 个", "plus": "不限" },
          { "label": "自己的卡组", "free": "1 个", "plus": "不限" },
          { "label": "导入", "free": "每月 3 次", "plus": "每月 100 次" },
          { "label": "PDF 页数", "free": "最多 10 页", "plus": "最多 300 页" },
          { "label": "笔记里的图片", "free": "约 100 张", "plus": "约 10,000 张" },
          { "label": "导出单词", "free": "可以", "plus": "可以" }
        ],
        "limitHeading": "用满额度之后",
        "limitBody": "超过额度就不能再往里加新东西了。已经有的都还在：照样能读、能改、能复习、能导出。",
        "payHeading": "怎么付 Plus",
        "payBody": "Plus 是按年订阅，每年续一次，直到你取消，随时都能取消。在中国大陆，也可以选一次性付一年、之后不续费的那种。年付和一次性付一年，都能用支付宝或银行卡。价格看{pricing}。",
        "pricing": "价格页",
        "noteStop": "停止付费之后，会回到免费版，单词、笔记和卡组一个都不会少。"
      },
      "beta-codes": {
        "readTime": "1 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "内测码 | Study Brew",
        "metaDescription": "用内测码开启 Plus。",
        "intro1": "内测已经结束了。内测码只按邀请发放，所以没法应要求单独发一个。",
        "intro2": "内测期间，有些人会拿到一个能开启 Plus 的码。",
        "stepAccount": "先注册一个免费账号。",
        "stepAccountBody": "内测码对游客无效。",
        "stepSettings": "打开设置",
        "stepSettingsBody": "，然后点{plan}。",
        "plan": "套餐",
        "stepCode": "填入你的内测码",
        "stepCodeBody": "，然后点{apply}。",
        "apply": "应用",
        "troubleHeading": "如果没成功",
        "trouble": [
          { "title": "检查一下码。", "body": "大小写和空格都不影响。" },
          { "title": "已经用完了：", "body": "这个码没有剩余次数了。" },
          { "title": "已经是 Plus 了：", "body": "你不需要再用码。" }
        ],
        "noteOne": "每个账号只能用一次内测码。",
        "stuck": "还是不行？{contact}。",
        "contact": "联系我们"
      },
      "what-study-brew-stores": {
        "readTime": "2 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "Study Brew 会存什么 | Study Brew",
        "metaDescription": "我们存什么，以及我们绝不会做的事。",
        "intro": "Study Brew 只保存维持你账号运行所必需的东西。",
        "keepHeading": "我们会存",
        "keep": [
          "你的邮箱，以及经过安全加密的密码",
          "你的名字，如果你填了的话",
          "你做的内容：收藏的单词、笔记、笔记本、卡组、复习记录和设置",
          "你导入的内容：粘贴的文字、文件和链接"
        ],
        "neverHeading": "我们不会做",
        "never": ["不会卖你的数据", "不会给你看广告", "不会拿你的数据去训练 AI"],
        "noTracking": "App 里没有跟踪，也没有统计。网站用 Google Analytics 统计访问量。",
        "tipPdf": "PDF 是在你的浏览器里读的，不会被上传，只会发出文字内容。",
        "policy": "详细说明都在{policy}里。",
        "policyLink": "隐私政策"
      },
      "export-or-delete-your-data": {
        "readTime": "1 分钟读完 \u00b7 2026 年 11 月更新",
        "metaTitle": "导出或删除你的数据 | Study Brew",
        "metaDescription": "下载你的单词，或者删除账号。",
        "downloadHeading": "下载你的单词",
        "downloadBody": "打开{words}，点{export}。",
        "words": "单词",
        "export": "导出",
        "deleteHeading": "删除账号",
        "stepSettings": "打开设置",
        "stepSettingsBody": "，然后点{account}。",
        "account": "账号",
        "stepDelete": "点「删除我的账号」",
        "stepDeleteBody": "，就在最下面。",
        "afterDelete": "这会删掉你的账号、笔记本、收藏的单词、卡组和复习记录，而且没法撤销。",
        "tipExport": "想留下这些单词，先导出再删。",
        "elseHeading": "还有别的问题",
        "elseBody": "{email}，我们帮你查看、修改或删除你的数据。",
        "email": "发邮件给我们"
      }
    }
  },

  "practice": {
    "hub": {
      "metaTitle": "练习 | Study Brew",
      "metaDescription": "练耳朵、练发音的小练习。随便看看，不用注册。",
      "title": "练习",
      "intro": "练耳朵、练发音的小练习。随便看看，不用注册。",
      "drills": {
        "word-game": {
          "name": "找出缺少的单词",
          "description": "一句英语里少了一个单词，六次机会把它猜出来。",
          "count": "500 个单词，每天一个新的每日单词"
        },
        "tongue-twisters": {
          "name": "绕口令",
          "description": "经典的英语绕口令，练清楚发音。",
          "count": "6 个经典练习"
        },
        "minimal-pairs": {
          "name": "相近发音",
          "description": "只差一个音的两组词，听出那一点点不同。",
          "count": "5 组对比，共 25 对词"
        }
      }
    },
    "wordGame": {
      "metaTitle": "每日英语猜单词游戏，边玩边学英语 | Study Brew",
      "metaDescription": "猜出英语句子里缺少的五字母单词。免费的英语猜单词游戏，每天一个新单词，还有更多题目可以玩。不用注册。",
      "title": "找出缺少的单词",
      "missingWord": "缺少的单词",
      "daily": "每日单词",
      "extra": "加练单词",
      "showHint": "显示提示",
      "extraNumbered": "加练单词 {n}",
      "streakOne": "连续：{n} 天",
      "streakMany": "连续：{n} 天",
      "tryCount": "第 {n} 次，共 {total} 次",
      "board": "你猜的单词",
      "keyboard": "键盘",
      "enter": "确定",
      "deleteLetter": "删除字母",
      "typeHint": "用你自己的键盘输入，或者点击屏幕上的字母。",
      "right": "字母对，位置也对",
      "misplaced": "字母对，位置不对",
      "absent": "单词里没有",
      "tooShort": "请先输入五个字母。",
      "notInList": "词表里没有这个单词。",
      "won": "你猜对了！",
      "lost": "次数用完了。这个单词是：",
      "next": "下一个单词",
      "share": "分享结果",
      "copied": "已复制",
      "copyFailed": "复制没成功，请再试一次。",
      "save": "收藏这个单词",
      "saveNote": "收藏单词需要一个免费账号。",
      "readStory": "阅读这个故事",
      "finishedTitle": "所有单词都玩过了",
      "finishedText": "明天会有新的每日单词。你也可以把其他单词再玩一遍。",
      "replay": "再玩一遍"
    },
    "minimalPairs": {
      "metaTitle": "相近发音练习 | Study Brew",
      "metaDescription": "只差一个音的两组词。练一练耳朵，听清英语里容易混的那些音。",
      "eyebrow": "练习 \u00b7 练耳朵",
      "titleLine1": "听出那一点",
      "titleLine2": "不同。",
      "intro": "两组词，听起来几乎一样，只差一个音。先各听一遍，再自己读一遍，然后考考耳朵。",
      "groupsAria": "发音组",
      "playWord": "播放 {word}",
      "vs": "对",
      "groups": {
        "Short/Long Vowels": {
          "label": "ship / sheep",
          "tip": "短音 I 和长音 EE：短的快而松，长的要拖住。"
        },
        "L vs R": {
          "label": "L 和 R",
          "tip": "发 L 时，舌尖顶住上牙后面；发 R 时哪里都别碰，舌头稍微往回卷。"
        },
        "TH Sounds": {
          "label": "TH 音",
          "tip": "发 TH 时，舌尖放在上下牙之间，轻轻吹气。S 和 F 都不用把舌头伸出来。"
        },
        "V vs W": {
          "label": "V 和 W",
          "tip": "发 V 时，上牙碰下唇，有声带振动；发 W 时，嘴唇收圆，牙齿不参与。"
        },
        "Final Consonant Voicing": {
          "label": "词尾音",
          "tip": "最后一个音会改变这个词。要读清楚：P、T、K、S 短促收住，B、D、G、Z 带振动。"
        }
      },
      "quiz": {
        "heading": "你听得出吗？",
        "question": "你听到的是哪个词？",
        "press": "点播放，再选一个词。",
        "playAria": "播放这个词",
        "playAgain": "再听一遍",
        "right": "对了。",
        "wrong": "还差一点。刚才读的是 {word}。",
        "round": "第 {n} / {total} 题",
        "done": "10 题里你听对了 {score} 题。",
        "perfect": "耳朵很准。",
        "tryAgain": "再来一轮，或者换一组音试试。",
        "again": "再来一轮",
        "note": "用的是你设备自带的语音，所以每台手机听起来会有点不一样。"
      },
      "noSpeech": {
        "heading": "你听得出吗？",
        "body": "这个浏览器没法把单词读出来，所以听力小测暂时关掉了。你还是可以把每一对词自己读一遍，感受一下区别。"
      }
    },
    "tongueTwisters": {
      "metaTitle": "绕口令练习 | Study Brew",
      "metaDescription": "经典英语绕口令，一个音一个音地把发音练清楚。",
      "eyebrow": "练习 \u00b7 大声读出来",
      "titleLine1": "让舌头",
      "titleLine2": "打个结。",
      "intro": "30 条经典英语绕口令，都是母语者小时候念到打结的那些。先慢一点，读三遍，再加速。",
      "filterLabel": "按难度筛选",
      "filters": { "all": "全部", "easy": "简单", "medium": "中等", "hard": "较难" },
      "difficulty": { "Easy": "简单", "Medium": "中等", "Hard": "较难" },
      "listAria": "绕口令",
      "focusPrefix": "重点音：",
      "focusSounds": "重点音",
      "speedLabel": "速度",
      "colon": "：",
      "speeds": { "Slow": "慢", "Normal": "正常", "Fast": "快" },
      "speedHints": {
        "Slow": "一个词一个词地读。",
        "Normal": "像跟朋友聊天那样。",
        "Fast": "能多快就多快，别打结。"
      },
      "nextLine": "下一句 \u2192",
      "readTimes": "读三遍",
      "readAria": "读第 {n} / {total} 遍",
      "doneTitle": "不错！再快一点试试。",
      "nextTwister": "下一条 \u2192",
      "tipPrefix": "{focus} 小提示：",
      "keyboard": "回车或空格：下一句 \u00b7 \u2191 \u2193：上一条或下一条",
      "notes": {
        "fiveTimesFast": "连读五遍，越快越好。",
        "keepGoing": "能撑多久就撑多久。",
        "repeatMany": "一直重复，直到打结为止。"
      },
      "tips": {
        "S / SH": "发 S 时，舌尖就在上牙后面，嘴唇放松；发 SH 时，嘴唇稍微收圆，舌头往回拉。",
        "P": "先闭上嘴唇，再放出一小股气。把手放在嘴前，每个 P 都该感觉得到。",
        "W / CH": "发 W 时，嘴唇收成一个小小的 O；发 CH 时，舌尖先抵住上颚，再短促地放出来。",
        "F / W": "发 F 时，上牙轻轻碰下唇；发 W 时，牙齿不碰任何地方，只把嘴唇收圆。",
        "SL": "先发 S，再让舌尖抬起来发 L。S 要短。",
        "R / L": "发 L 时，舌尖顶住上牙后面；发 R 时舌头不碰任何地方，稍微往回卷。",
        "SH / S / CH": "发 S 时，嘴角微微拉开，舌头留在牙齿后面；发 SH 时，嘴唇收圆；发 CH 时，先像发 T 一样起头，再滑到 SH。",
        "SH / EE": "先收圆嘴唇发 SH，再把嘴唇拉成一个大大的笑，发长音 EE。",
        "S / CR": "S 要短。发 CR 时，先在口腔后部起 K，再把舌头往回卷发 R。",
        "F / T / D": "发 F 时，上牙碰下唇；T 和 D 都点上牙后面同一个位置，区别只是 D 要出声。",
        "F": "上牙轻轻放在下唇上，然后吹气。嘴唇一闭上，就变成 P 了。",
        "K": "把舌根抬到上颚，再放出一小股气。",
        "T": "舌尖轻轻点一下上牙后面，又快又轻。",
        "B": "闭上嘴唇，同时出声。B 就像 P，只是更软一些。",
        "N / Y": "发 N 时，舌尖顶住上牙后面。“Unique”和“you”开头都是 Y 音，像一个很快的 EE。",
        "B / T": "发 B 时闭上嘴唇。T 在词中间要轻：butter、better、bitter。",
        "P / K": "P 用嘴唇，K 在口腔后部。前后切换要干净。",
        "F / SH": "发 F 时，上牙碰下唇；发 SH 时，嘴唇收圆，舌头往回拉。",
        "L": "每一个 L 都要用舌尖点上牙后面，词尾的 L 也一样。",
        "CL / CR": "两个都从口腔后部的 K 开始。发 L 时舌尖顶住牙后；发 R 时哪里都别碰。",
        "T / B": "在舌头（T）和嘴唇（B）之间切换。OY 这个音要保持圆、要清楚。",
        "R / W / ST": "发 W 时嘴唇收圆；发 R 时舌头往回卷、不碰任何地方。“wristwatch”里的 ST 别漏掉。",
        "L / W / TH": "L：舌尖顶住上牙后面。W：嘴唇收圆。TH：舌尖放在上下牙之间。",
        "TH": "舌尖轻轻放在上下牙之间吹气。听起来不该像 S、F 或 T。",
        "R / L / W": "三个口型：L 顶住牙后，R 往回卷不碰，W 把嘴唇收圆。"
      },
      "storiesHeading": "在真实故事里听这些音",
      "storiesSub": "语速慢、读得清楚的英语故事。一边听一边看。",
      "browseAll": "看全部故事",
      "saveWords": "点过的单词可以存下来，以后再复习。"
    }
  },
  "demo": {
    "title": "试试 Study Brew：在线演示，不用注册",
    "description": "在浏览器里用一个示例故事试试 Study Brew：点一个单词、存下来、换个意思、再复习一遍。不用注册，离开后什么都不会留下。",
    "eyebrow": "在线演示 · 不用注册",
    "h1": "在这里就能试 Study Brew。",
    "lead": "和真的 App 一样，只是用的是示例故事。点一个单词、存下来、再复习一遍。离开后什么都不会留下。",
    "ctaHeading": "用着顺手？配上你自己的笔记更好。",
    "ctaBody": "免费就能开始：所有故事、短文和练习游戏都能用，最多存 {limit} 个单词，也不用做任何设置。",
    "ctaPricing": "看看价格",
    "playground": {
      "tryHeading": "可以试试这些",
      "trySub": "顺序随意，边看边做",
      "stepTap": "点一个单词",
      "stepSave": "把它存下来",
      "stepChange": "换个意思（试试“stall”）",
      "stepReview": "复习你存的单词",
      "doneSr": "（已完成）",
      "appAria": "Study Brew 演示",
      "navAria": "演示 App",
      "navToday": "今日",
      "navStories": "故事",
      "navReads": "短文",
      "navReview": "复习",
      "navWords": "单词与单词卡",
      "sampleNote": "示例故事。离开后改动会还原。",
      "reset": "重新开始演示",
      "storyMeta": "B1-B2 · 示例故事",
      "tapHint": "点任意带下划线的单词。",
      "wordsHeading": "单词与单词卡",
      "noWords": "还没有存下单词。",
      "goToStory": "去故事里存几个",
      "reviewHeading": "现在复习",
      "nothingToReview": "还没有可以复习的单词。",
      "saveFromStory": "先去故事里存几个单词",
      "allDone": "全部完成",
      "reviewAgain": "再复习一遍",
      "tapToShow": "点一下看意思",
      "again": "再来一次",
      "gotIt": "记住了",
      "panelEmpty": "点一个单词看看它的意思。想留住的就存下来。",
      "levelAria": "解释详细程度",
      "simple": "简单",
      "advanced": "详细",
      "changeMeaning": "换个意思",
      "saveWord": "存下这个单词",
      "saved": "已存 ✓",
      "oneMeaning": "这个词只有一个意思。",
      "allDoneNote": "全都试过了。配上你自己的笔记和故事会更好用。",
      "showMeaningAria": "{word}：看意思",
      "meaningsAria": "{word} 的意思",
      "cardAria": "{word}。看看意思"
    }
  },
  "beta": {
    "title": "Study Brew 内测邀请",
    "description": "你被邀请参加 Study Brew 内测。免费注册，用邀请码终身免费用 Plus。",
    "badge": "内测邀请",
    "h1": "你被邀请参加 Study Brew 内测。",
    "lead": "免费拿到 Study Brew Plus，终身有效。单词、笔记本和卡组都不限数量。",
    "codeLabel": "你的邀请码",
    "stepsHeading": "怎么用这个邀请码",
    "step1": "免费注册",
    "step2": "打开设置 → 套餐",
    "step3": "粘贴邀请码",
    "cta": "免费注册",
    "copy": "复制",
    "copied": "已复制",
    "copyAria": "复制邀请码 {code}",
    "copiedAria": "邀请码已复制",
    "haveAccount": "已经有账号了？",
    "login": "登录"
  },
  "waitlistConfirm": {
    "title": "确认你的名额 | Study Brew",
    "badge": "等候名单",
    "successHeading": "已确认。",
    "successBody": "你已经在老师版等候名单里了。老师版工作区准备好后，我们会发邮件告诉你。",
    "successLink": "回到首页",
    "invalidHeading": "这个链接无效或已过期。",
    "invalidBody": "确认链接 48 小时后过期。",
    "invalidLink": "再试一次"
  },
  /** Labels inside the preview pictures (beta steps, tutor board, student steps, PDF panel). */
  pictureLabels: {
    beta: {
      settings: "设置",
      account: "账号",
      plan: "方案",
      haveCode: "有兑换码？",
      redeem: "使用",
    },
    tutor: {
      students: "学生",
      lesson: "第 {n} 课",
      sees: "{name} 能看到",
      privateNotes: "私人笔记",
      onlyYou: "只有你",
    },
    student: { pages: "第 {a} 到 {b} 页", wordsSaved: "个单词已收藏", review: "复习", minutes: "{n} 分钟" },
    pdfPages: "{n} 页",
  },
};
