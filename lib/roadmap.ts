// All content for the public roadmap page (/roadmap) lives here.
// Edit this file to update the roadmap; the page itself never needs changing.
// Section counts and the beta cup on the page are calculated from this data.

export type Stage = "brewing" | "next" | "served" | "someday";

export type RoadmapItem = {
  title: string;
  description: string;
  stage: Stage;
  /** Free text shown next to the item, e.g. "Started Nov 11", "Up next", "Sep". */
  date?: string;
  zhTitle?: string;
  zhDescription?: string;
  /** Traditional Chinese text, only when it differs from the converted zhDescription. */
  twDescription?: string;
  zhDate?: string;
  /** Traditional Chinese title, only when it differs from the converted zhTitle. */
  twTitle?: string;
  /** Page on this site. With a linkLabel it shows as a link under the text, otherwise the title is the link. */
  href?: string;
  linkLabel?: string;
  zhLinkLabel?: string;
  /** Only used for "brewing" items: the main item, in a highlighted card. */
  featured?: boolean;
  /** When set, a "Build log ↗" link is shown. Leave out to hide it. */
  buildLogUrl?: string;
  /** Only used for "brewing" items: how many steps are done out of the total. */
  progress?: { done: number; total: number };
};

export type BetaMilestone = {
  title: string;
  done: boolean;
  zhTitle?: string;
};

/** Shown in the page header: "Public roadmap, updated …". */
export const ROADMAP_UPDATED = "Dec 28, 2026";
export const ROADMAP_UPDATED_ZH = "2026 年 12 月 28 日";

/** Milestones on the road to beta. The cup fills by done / total. */
export const BETA_MILESTONES: BetaMilestone[] = [
  { title: "Notes and notebooks", done: true, zhTitle: "笔记和笔记本" },
  { title: "Tap a word and save it", done: true, zhTitle: "点一下单词，收藏它" },
  { title: "New design", done: true, zhTitle: "新设计" },
  { title: "One home for your words", done: true, zhTitle: "单词都放在一起" },
  { title: "Review that sticks", done: true, zhTitle: "复习真的记得住" },
  { title: "A library to read from", done: true, zhTitle: "有很多可读的内容" },
  { title: "Listen while you read", done: true, zhTitle: "边读边听" },
  { title: "Works from anywhere", done: true, zhTitle: "在哪里都能用" },
];

/** Section copy for each stage, in the order the sections appear on the page. */
export const STAGES: {
  stage: Stage;
  tag: string;
  heading: string;
  text: string;
  zhTag?: string;
  zhHeading?: string;
  zhText?: string;
}[] = [
  {
    stage: "brewing",
    tag: "● Brewing now",
    heading: "On the stove.",
    text: "Being built right now. Fewer features, done properly.",
    zhTag: "● 正在做",
    zhHeading: "正在热锅上。",
    zhText: "现在正在做。功能少一点，但要做好。",
  },
  {
    stage: "next",
    tag: "○ Next pour",
    heading: "Coming soon.",
    text: "Decided and lined up. These start once the current brew is done.",
    zhTag: "○ 下一杯",
    zhHeading: "快好了。",
    zhText: "已经定好顺序。做完现在这批，就开始做这些。",
  },
  {
    stage: "served",
    tag: "✓ Served",
    heading: "In your cup.",
    text: "Live in the app today.",
    zhTag: "✓ 已上桌",
    zhHeading: "已经在杯子里。",
    zhText: "App 里现在就能用。",
  },
  {
    stage: "someday",
    tag: "Someday",
    heading: "On the shelf.",
    text: "Ideas we like. Not scheduled yet.",
    zhTag: "以后再说",
    zhHeading: "放在架子上。",
    zhText: "我们喜欢这些想法。还没排时间。",
  },
];

export const ROADMAP_ITEMS: RoadmapItem[] = [
  // Brewing now
  {
    stage: "brewing",
    featured: true,
    title: "The tutor space",
    zhTitle: "老师空间",
    description:
      "A private folder for each student. The tutor writes the lesson notes and highlights words during the call. The student sees them live, and the words go into their review.",
    zhDescription: "每位学生都有一个私人文件夹。老师在通话时写课堂笔记、标出单词。学生能实时看到，这些单词也会进入学生的复习。",
    twDescription: "每位學生都有一個私人資料夾。老師在通話時寫課堂筆記、標出單字。學生能即時看到，這些單字也會進入學生的複習。",
    date: "Started Dec 16",
    zhDate: "12 月 16 日开始",
    href: "/for/tutors",
    linkLabel: "For tutors",
    zhLinkLabel: "给老师",
  },

  // Next pour
  {
    stage: "next",
    title: "The Study Brew Dictionary",
    zhTitle: "Study Brew 词典",
    description:
      "Our own dictionary, built for learners. It grows from our stories and reads, and from the words learners look up.",
    zhDescription: "为学习者做的自己的词典。它从我们的故事、短文和学习者查过的单词里慢慢长大。",
  },
  {
    stage: "next",
    title: "Reads picked for you",
    zhTitle: "为你挑好的短文",
    description: "See how much of a text you already know, and get the right next read.",
    zhDescription: "看看一篇文章里你认识多少词，再选下一篇合适的短文。",
    date: "Planned",
    zhDate: "计划中",
  },
  {
    stage: "next",
    title: "An editor for the German dictionary",
    zhTitle: "德语词典的编辑工具",
    description: "So we can correct and add German meanings ourselves.",
    zhDescription: "这样我们就能自己改正和补充德语意思。",
    date: "Planned",
    zhDate: "计划中",
  },

  // Served, newest first
  {
    stage: "served",
    title: "Word game",
    zhTitle: "猜词游戏",
    twTitle: "猜字遊戲",
    description: "Guess the missing word in a line from a story. Play as many rounds as you like.",
    zhDescription: "猜出故事句子里缺少的单词。想玩几轮就玩几轮。",
    date: "Dec 25",
    zhDate: "12 月 25 日",
    href: "/practice/word-game",
  },
  {
    stage: "served",
    title: "Brazilian Portuguese in the app",
    zhTitle: "软件里的巴西葡萄牙语",
    description: "The app is now in Brazilian Portuguese, with Portuguese meanings when you tap a word.",
    zhDescription: "软件现在有巴西葡萄牙语版。点一下单词，就能看到葡萄牙语意思。",
    date: "Dec 25",
    zhDate: "12 月 25 日",
  },
  {
    stage: "served",
    title: "Brazilian Portuguese website",
    zhTitle: "巴西葡萄牙语网站",
    description: "The site is now in Brazilian Portuguese, with Portuguese meanings when you tap a word in a story.",
    zhDescription: "网站现在有巴西葡萄牙语版。在故事里点一下单词，就能看到葡萄牙语意思。",
    date: "Dec 25",
    zhDate: "12 月 25 日",
  },
  {
    stage: "served",
    title: "Spanish in the app",
    zhTitle: "软件里的西班牙语",
    description: "The app is now in Spanish, with Spanish meanings when you tap a word.",
    zhDescription: "软件现在有西班牙语版。点一下单词，就能看到西班牙语意思。",
    date: "Dec 24",
    zhDate: "12 月 24 日",
  },
  {
    stage: "served",
    title: "Spanish website",
    zhTitle: "西班牙语网站",
    description: "The site is now in Spanish, with Spanish meanings when you tap a word in a story.",
    zhDescription: "网站现在有西班牙语版。在故事里点一下单词，就能看到西班牙语意思。",
    date: "Dec 24",
    zhDate: "12 月 24 日",
  },
  {
    stage: "served",
    title: "Japanese in the app",
    zhTitle: "软件里的日语",
    description: "The app is now in Japanese, with Japanese meanings when you tap a word.",
    zhDescription: "软件现在有日语版。点一下单词，就能看到日语意思。",
    date: "Dec 23",
    zhDate: "12 月 23 日",
  },
  {
    stage: "served",
    title: "Japanese website",
    zhTitle: "日语网站",
    description: "The site is now in Japanese, with Japanese meanings when you tap a word in a story.",
    zhDescription: "网站现在有日语版。在故事里点一下单词，就能看到日语意思。",
    date: "Dec 23",
    zhDate: "12 月 23 日",
  },
  {
    stage: "served",
    title: "Korean in the app",
    zhTitle: "软件里的韩语",
    description: "The app is now in Korean, with Korean meanings when you tap a word.",
    zhDescription: "软件现在有韩语版。点一下单词，就能看到韩语意思。",
    date: "Dec 23",
    zhDate: "12 月 23 日",
  },
  {
    stage: "served",
    title: "Korean website",
    zhTitle: "韩语网站",
    description: "The site is now in Korean, with Korean meanings when you tap a word in a story.",
    zhDescription: "网站现在有韩语版。在故事里点一下单词，就能看到韩语意思。",
    date: "Dec 23",
    zhDate: "12 月 23 日",
  },
  {
    stage: "served",
    title: "French in the app",
    zhTitle: "软件里的法语",
    description: "The app is now in French, with French meanings when you tap a word.",
    zhDescription: "软件现在有法语版。点一下单词，就能看到法语意思。",
    date: "Dec 22",
    zhDate: "12 月 22 日",
  },
  {
    stage: "served",
    title: "French website",
    zhTitle: "法语网站",
    description: "The site is now in French, with French meanings when you tap a word in a story.",
    zhDescription: "网站现在有法语版。在故事里点一下单词，就能看到法语意思。",
    date: "Dec 22",
    zhDate: "12 月 22 日",
  },
  {
    stage: "served",
    title: "German in the app",
    zhTitle: "软件里的德语",
    description: "The app is now in German, with German meanings when you tap a word.",
    zhDescription: "软件现在有德语版。点一下单词，就能看到德语意思。",
    date: "Dec 22",
    zhDate: "12 月 22 日",
  },
  {
    stage: "served",
    title: "German website",
    zhTitle: "德语网站",
    description: "The site is now in German, with German meanings when you tap a word in a story.",
    zhDescription: "网站现在有德语版。在故事里点一下单词，就能看到德语意思。",
    date: "Dec 22",
    zhDate: "12 月 22 日",
  },
  {
    stage: "served",
    title: "Dutch in the app",
    zhTitle: "软件里的荷兰语",
    description: "The app is now in Dutch, with Dutch meanings when you tap a word.",
    zhDescription: "软件现在有荷兰语版。点一下单词，就能看到荷兰语意思。",
    date: "Dec 13",
    zhDate: "12 月 13 日",
  },
  {
    stage: "served",
    title: "Dutch website",
    zhTitle: "荷兰语网站",
    description: "The site is now in Dutch.",
    zhDescription: "网站现在有荷兰语版。",
    date: "Dec 12",
    zhDate: "12 月 12 日",
  },
  {
    stage: "served",
    title: "Language picker on the website and in the app",
    zhTitle: "网站和软件里的语言选择器",
    description: "Switch language on the site or in the app.",
    zhDescription: "在网站或软件里都能切换语言。",
    date: "Dec 12",
    zhDate: "12 月 12 日",
  },
  {
    stage: "served",
    title: "Traditional Chinese for Taiwan and Hong Kong",
    zhTitle: "给中国台湾和中国香港的繁体中文",
    description: "The site and app, with Traditional Chinese meanings on tap.",
    zhDescription: "网站和软件都有繁体中文，点一下单词就能看到繁体中文意思。",
    date: "Dec 12",
    zhDate: "12 月 12 日",
  },
  {
    stage: "served",
    title: "Simplified Chinese",
    zhTitle: "简体中文",
    description: "The site and app, with Chinese meanings on tap.",
    zhDescription: "网站和软件都有简体中文，点一下单词就能看到中文意思。",
    date: "Dec 10",
    zhDate: "12 月 10 日",
  },
  {
    stage: "served",
    title: "Works on your phone",
    zhTitle: "手机也能用",
    description: "Sign up, read and listen, save words, review and write notes on any phone browser.",
    zhDescription: "在任何手机浏览器里注册、读故事、听故事、收藏单词、复习和写笔记。",
    date: "Dec 8",
    zhDate: "12 月 8 日",
  },
  {
    stage: "served",
    title: "Pay with Alipay in mainland China",
    zhTitle: "在中国大陆用支付宝付款",
    description:
      "You can now pay for Plus with Alipay in mainland China, on the yearly plan or the one-year option that doesn't renew. Card works too.",
    zhDescription: "在中国大陆可以用支付宝买 Plus，按年订阅或买不续费的 1 年都可以。银行卡也能用。",
    date: "Dec 6",
    zhDate: "12 月 6 日",
  },
  {
    stage: "served",
    title: "Sign in with an email code",
    zhTitle: "用邮箱验证码登录",
    description:
      "No password needed. Type your email, get a 6-digit code, and you're in. Works with Gmail or any other email.",
    zhDescription: "不用记密码。输入邮箱，收到 6 位验证码就能登录。QQ 邮箱也可以用。",
    twDescription: "不用記密碼。輸入電子信箱，收到 6 位驗證碼就能登入。Gmail 或其他任何電子信箱都可以用。",
    date: "Dec 2",
    zhDate: "12 月 2 日",
  },
  {
    stage: "served",
    title: "Plans and pricing",
    zhTitle: "方案和价格",
    description: "Free and Plus are live. You can buy Plus as a yearly plan.",
    zhDescription: "免费版和 Plus 已上线。Plus 可以按年订阅。",
    date: "Nov 30",
    zhDate: "11 月 30 日",
  },
  {
    stage: "served",
    title: "A much bigger dictionary",
    zhTitle: "更大的词典",
    description:
      'Meanings for about 156,000 words and phrases, from open dictionaries. Phrases like "look after" and forms like "ran" now work too.',
    date: "Nov 25",
    zhDate: "11 月 25 日",
    zhDescription: "开放词典里有大约 156,000 个单词和短语的意思。“look after”这样的短语，还有“ran”这样的变化形式，现在也能查到。",
  },
  {
    stage: "served",
    title: "Invite-only beta",
    zhTitle: "邀请制 Beta",
    description: "Sign up free.",
    zhDescription: "免费注册。",
    date: "Nov 19",
    zhDate: "11 月 19 日",
  },
  {
    stage: "served",
    title: "Stories you can try",
    zhTitle: "可以先试试的故事",
    description:
      "Read any public story, tap a word to see what it means, and save it with a free account.",
    zhDescription: "读公开故事，点单词看意思，用免费账号收藏。",
    date: "Nov 18",
    zhDate: "11 月 18 日",
  },
  {
    stage: "served",
    title: "Settings that fit you",
    zhTitle: "按你的习惯设置",
    description:
      "Pick a daily goal, choose how saved words are underlined, and show definitions under words.",
    zhDescription: "设定每天的目标，选择收藏单词的下划线样式，还可以在单词下面显示释义。",
    date: "Nov 16",
    zhDate: "11 月 16 日",
  },
  {
    stage: "served",
    title: "Story Valley for kids",
    zhTitle: "给孩子看的 Story Valley",
    description: "Easy A1–A2 stories with Sara, Lucy and Tom, made to share with your child.",
    zhDescription: "和 Sara、Lucy、Tom 一起读简单的 A1–A2 故事，适合和孩子一起分享。",
    date: "Nov 15",
    zhDate: "11 月 15 日",
  },
  {
    stage: "served",
    title: "Ready for China",
    zhTitle: "在中国也能用",
    description:
      "Stories, words and sign-in all load from Study Brew itself, so nothing is blocked.",
    zhDescription: "故事、单词和登录都由 Study Brew 自己加载，所以不会被挡住。",
    date: "Nov 15",
    zhDate: "11 月 15 日",
  },
  {
    stage: "served",
    title: "Listen while you read",
    zhTitle: "边读边听",
    description: "Play every story right next to the text, with speed control. No Spotify needed.",
    zhDescription: "在文字旁边播放每个故事，还能调速度。不用 Spotify。",
    date: "Nov 15",
    zhDate: "11 月 15 日",
  },
  {
    stage: "served",
    title: "A library to read from",
    zhTitle: "有很多可读的内容",
    description: "Stories with your favourite characters, and short reads by level and topic.",
    zhDescription: "有你喜欢的人物故事，也有按难度和话题分类的短文。",
    date: "Nov 15",
    zhDate: "11 月 15 日",
  },
  {
    stage: "served",
    title: "Save words while you read",
    zhTitle: "读的时候收藏单词",
    description:
      "Words you tap in a read go into your words, and come back in Review the next day.",
    zhDescription: "在短文里点过的单词会进入你的单词本，第二天在复习里再见。",
    date: "Nov 14",
    zhDate: "11 月 14 日",
  },
  {
    stage: "served",
    title: "Your first five minutes",
    zhTitle: "最初五分钟",
    description:
      "Start without an account, read a short story and save your first word in a minute.",
    zhDescription: "不用账号就能开始。读一篇小短文，一分钟内收藏第一个单词。",
    date: "Nov 14",
    zhDate: "11 月 14 日",
  },
  {
    stage: "served",
    title: "Import into notes",
    zhTitle: "导入到笔记",
    description: "Bring in a web page, a PDF, a Word or text file, or pasted text as a note.",
    zhDescription: "把网页、PDF、Word 或文本文件，还有粘贴的文字，变成一篇笔记。",
    date: "Nov 14",
    zhDate: "11 月 14 日",
  },
  {
    stage: "served",
    title: "Your account",
    zhTitle: "你的账号",
    description:
      "Make an account, reset your password, or delete your account and all your data.",
    zhDescription: "注册账号、重置密码，或者删除账号和所有数据。",
    date: "Nov 14",
    zhDate: "11 月 14 日",
  },
  {
    stage: "served",
    title: "One home for your words",
    zhTitle: "单词都放在一起",
    description:
      "Every word and phrase in one place, with its status, next review, filters and export to CSV or Excel.",
    zhDescription: "所有单词和短语都在一个地方，还能看状态、下次复习时间、筛选，并导出到 CSV 或 Excel。",
    date: "Nov 13",
    zhDate: "11 月 13 日",
  },
  {
    stage: "served",
    title: "Review that sticks",
    zhTitle: "复习真的记得住",
    description:
      "Daily reviews around a cup that fills as words wait for you, with real streaks and weekly progress.",
    zhDescription: "每天复习时，杯子会随着待复习的单词慢慢装满；还有连续天数和每周进度。",
    date: "Nov 12",
    zhDate: "11 月 12 日",
  },
  {
    stage: "served",
    title: "Simple definitions",
    zhTitle: "简单的释义",
    description:
      "Easy definitions written for learners, for 52,000 words. Switch to advanced any time.",
    zhDescription: "为学习者写的简易释义，覆盖 52,000 个单词。随时可以切到进阶释义。",
    date: "Nov 12",
    zhDate: "11 月 12 日",
  },
  {
    stage: "served",
    title: "Search everything",
    zhTitle: "什么都能搜",
    description: "Find any note or notebook in a second, with ⌘K from anywhere.",
    zhDescription: "用 ⌘K 在任何地方快速找到笔记或笔记本。",
    date: "Nov 12",
    zhDate: "11 月 12 日",
  },
  {
    stage: "served",
    title: "A safer Trash",
    zhTitle: "更安全的回收站",
    description:
      "Deleted notes and notebooks wait 30 days, and notes move between notebooks with their words.",
    zhDescription: "删掉的笔记和笔记本会等 30 天。笔记换笔记本时，里面的单词也会一起过去。",
    date: "Nov 12",
    zhDate: "11 月 12 日",
  },
  {
    stage: "served",
    title: "Notes replace Paste",
    zhTitle: "用笔记代替 Paste",
    description: "One simple way in: New note. Paste or write any English text and save words.",
    zhDescription: "入口很简单：新建笔记。粘贴或写任何英文，然后收藏单词。",
    date: "Nov 11",
    zhDate: "11 月 11 日",
  },
  {
    stage: "served",
    title: "Settings",
    zhTitle: "设置",
    description: "Change your name and password from one simple window.",
    zhDescription: "在一个窗口里改名字和密码。",
    date: "Nov 11",
    zhDate: "11 月 11 日",
  },
  {
    stage: "served",
    title: "New design",
    zhTitle: "新设计",
    description: "A calmer app built around stories and notes, with a new sidebar and Today page.",
    zhDescription: "围着故事和笔记重新做了一遍，界面更安静，还有新的侧边栏和今日页。",
    date: "Nov 10",
    zhDate: "11 月 10 日",
  },
  {
    stage: "served",
    title: "Tap a word, save it",
    zhTitle: "点单词，收藏它",
    description: "Built-in definitions on every word. Save the ones you don't know with one tap.",
    zhDescription: "每个词都有内置释义。不认识的词点一下就能收藏。",
    date: "Sep",
    zhDate: "9 月",
  },
  {
    stage: "served",
    title: "Notebooks and folders",
    zhTitle: "笔记本和文件夹",
    description: "Keep your notes organised by topic, class or goal.",
    zhDescription: "按主题、课程或目标整理笔记。",
    date: "Sep",
    zhDate: "9 月",
  },

  // Someday
  {
    stage: "someday",
    title: "Short conversations",
    zhTitle: "日常对话",
    description: "Everyday English dialogues, a new series.",
    zhDescription: "日常英语对话，一个新的系列。",
  },
  {
    stage: "someday",
    title: "Profile photos",
    zhTitle: "头像照片",
    description: "Make your account yours.",
    zhDescription: "让账号更像你自己。",
  },
  {
    stage: "someday",
    title: "Apps for iPad, iPhone and Mac",
    zhTitle: "iPad、iPhone 和 Mac App",
    description: "Study Brew on every device, even offline.",
    zhDescription: "所有设备上都能用 Study Brew，离线也可以。",
  },
  {
    stage: "someday",
    title: "Sign in with WeChat",
    zhTitle: "用微信登录",
    description: "One tap to sign in for learners in China.",
    zhDescription: "中国的学习者点一下就能登录。",
  },
  {
    stage: "someday",
    title: "Useful phrases",
    zhTitle: "常用表达",
    description: "Practise the everyday expressions from each story.",
    zhDescription: "练习每个故事里的日常说法。",
  },
];

export function itemsForStage(stage: Stage): RoadmapItem[] {
  return ROADMAP_ITEMS.filter((item) => item.stage === stage);
}

export function betaProgress() {
  const total = BETA_MILESTONES.length;
  const done = BETA_MILESTONES.filter((m) => m.done).length;
  return { done, total, fraction: total === 0 ? 0 : done / total };
}
