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
  },

  nav: {
    logoAlt: "Study Brew 标志",
    beta: "Beta",
    betaTitle: "Study Brew 正在公测",
    product: "功能",
    audience: "适合谁",
    stories: "故事",
    practice: "练习",
    pricing: "价格",
    roadmap: "路线图",
    help: "帮助",
    contact: "联系我们",
    logIn: "登录",
    signUpFree: "免费注册",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    viewAllFeatures: "查看全部功能 →",
    soon: "即将推出",
    language: "语言",
    practiceItems: {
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
      line: "和学生分享故事和卡组。",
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
    classLabel: "3B 班",
    students: "{n} 位学生",
    sharedDeck: "共享卡组",
    unitWords: "第 4 单元单词",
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
        badge: "即将推出",
        join: "加入",
        features: [
          "每位学生一个共享空间",
          "你在课上标记的单词，会直接进入学生的复习",
          "看看每位学生总是忘记哪些词",
          "课堂笔记和资料都在一个地方",
        ],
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
      badge: "即将推出",
      tagline: "给一对一教学的私人老师。",
      headline: "加入等候名单",
      sub: "早期加入的老师，可以参与决定它怎么做。",
      join: "加入",
      features: [
        { text: "每位学生一个共享空间" },
        { text: "课上标记的单词，会直接进入学生的复习" },
        { text: "看看每位学生学会了什么，又总是忘记什么" },
        { text: "课堂笔记和资料都在一个地方" },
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
    yearlyPlan: "按年订阅 · ¥98，每年自动续费",
    oneYear: "1 年 · ¥98，只付一次，不续费",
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
        { word: "¥98", title: "用人民币标价", body: "Plus 每年 ¥98。不用担心汇率变化。" },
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
        { label: "价格", usual: "用美元标价", ours: "每年 ¥98" },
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
          a: "两个都是 ¥98。按年订阅会每年自动续费。“1 年”只付一次，不会续费。",
        },
        {
          q: "Study Brew 有中文吗？",
          a: "网站的主要页面有简体中文：点菜单里的“中”就能切换。App、故事和帮助页面暂时还是英文。中文 App 和中文释义，已经在路线图里了。",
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
};
