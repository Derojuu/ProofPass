export const SIGN_UP_URL =
  "https://link.pawns.app/store?channel=sign+up+button&deep_link_value=https%3A%2F%2Fdashboard.pawns.app%2Fclaim-referral%3Futm_content%3Dsign%2Bup%2Bbutton%26utm_medium%3Dhome%26utm_source%3Dweb&utm_source=web&utm_medium=home&utm_content=sign+up+button";

export const REFERRAL_CODE = "EARN3";

export const navLinks = [
  { label: "Paid Surveys", href: "https://pawns.app/paid-surveys/" },
  { label: "Paid Games", href: "https://pawns.app/paid-games/" },
  { label: "Free Gift Cards", href: "https://pawns.app/gift-cards/" },
  { label: "Blog", href: "https://pawns.app/blog/" },
] as const;

export const footerColumns = [
  {
    title: "Earn",
    links: [
      { label: "Paid Surveys", href: "https://pawns.app/paid-surveys/" },
      { label: "Paid Games", href: "https://pawns.app/paid-games/" },
      { label: "Free Gift Cards", href: "https://pawns.app/gift-cards/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "https://pawns.app/about-us/" },
      { label: "Blog", href: "https://pawns.app/blog/" },
      { label: "Help Center", href: "https://help.pawns.app/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "https://pawns.app/privacy-policy/" },
      { label: "Terms of Service", href: "https://pawns.app/terms-of-service/" },
      { label: "Cookie Policy", href: "https://pawns.app/cookie-policy/" },
    ],
  },
] as const;

export const socialLinks = [
  { label: "Discord", href: "https://discord.gg/pawns", icon: "/pawns/discord.svg" },
  { label: "X", href: "https://twitter.com/Pawns_app", icon: "/pawns/twitterx.svg" },
  { label: "YouTube", href: "https://www.youtube.com/@Pawnsapp", icon: "/pawns/youtube.svg" },
  { label: "Reddit", href: "https://www.reddit.com/r/Pawns_app/", icon: "/pawns/reddit.svg" },
  { label: "Telegram", href: "https://t.me/pawnsapp", icon: "/pawns/telegram.svg" },
] as const;

export const heroGames = [
  {
    type: "game",
    name: "Call of Dragons",
    earnUpTo: "$353",
    image: "/pawns/hero-cod.webp",
    hideOnMobile: false,
  },
  {
    type: "survey",
    label: "Survey",
    surveyReward: "$1.10",
    difficulty: "Medium",
    rating: "5/5",
    icon: "/pawns/hero-check.svg",
  },
  {
    type: "game",
    name: "Monopoly Go",
    earnUpTo: "$48",
    image: "/pawns/hero-monopoly.png",
    hideOnMobile: true,
  },
  {
    type: "survey",
    label: "Survey",
    surveyReward: "$1.53",
    difficulty: "Medium",
    rating: "5/5",
    icon: "/pawns/hero-check.svg",
  },
] as const;

export const stats = [
  { value: "$4+ Million", label: "Paid out to users in 2026" },
  { value: "$12 Daily", label: "Average user's earnings" },
  { value: "20+ Million", label: "Users earn a side income with us" },
] as const;

export const featureBlocks = [
  {
    tag: "GAMES",
    title: "Play Mobile Games and Earn Cash",
    earnLabel: "Earn per game",
    earnValue: "$120.00+",
    description:
      "Discover new mobile games, complete in-game tasks, and earn real cash. Turn your gaming sessions into an income source and boost your income even further.",
    footnote: "20M+ downloads · 200k+ positive reviews",
    reverse: false,
  },
  {
    tag: "SURVEYS",
    title: "Start Earning Right Away with Surveys",
    earnLabel: "Earn per 5-10 min survey",
    earnValue: "$1.00+",
    description:
      "Earn money by sharing your opinions on various topics and contributing to the product development of various brands.",
    footnote: "",
    reverse: true,
  },
  {
    tag: "CONTESTS",
    title: "Win Exciting Prizes",
    earnLabel: "Earn per activity up to",
    earnValue: "$500",
    description:
      "Weekly Lucky Draws, Unlimited Prize Wheel spins, fun quests, and real cash prizes for taking top positions on the weekly leaderboard.",
    footnote: "",
    reverse: false,
  },
] as const;

export const safetyItems = [
  {
    title: "Bulletproof Safety",
    description:
      "Rest easy with Pawns.app – certified by leading antivirus and security industry experts.",
    image: "/pawns/safety-2.svg",
  },
  {
    title: "Secure Transactions",
    description:
      "Withdraw your earnings through trusted and reliable platforms – PayPal and Tremendous.",
    image: "/pawns/secure-2.svg",
  },
  {
    title: "Top-Notch Support",
    description:
      "We're always ready to help. Reach out to us or check out our Help Center, live chat or Discord community.",
    image: "/pawns/support-2.svg",
  },
] as const;

export const gettingStartedSteps = [
  "Download FREE Pawns.app",
  "Create and verify your account",
  "Start EARNING",
] as const;

export const earningTips = [
  {
    icon: "/pawns/check-note.svg",
    text: 'Check for available surveys in the "Surveys" section and start completing them to earn extra cash.',
  },
  {
    icon: "/pawns/path-coin.svg",
    text: "Go to the Quest tab and complete quests to earn points, cash prizes, and various rewards such as gift cards and coupons.",
  },
  {
    icon: "/pawns/controller.svg",
    text: "Browse rewarded games, choose what you like, and start playing. The more you play, the more you earn.",
  },
] as const;

export const reviews = [
  {
    store: "app-store" as const,
    title: "The app really pay",
    body: "The app really pays. I'm very pleased with this app. You can earn the minimum amount for word withdraw in a short time. I received the money in my PayPal account in less than an hour.",
    author: "Someone252504!",
  },
  {
    store: "google-play" as const,
    title: "The most legitimate and trustworthy",
    body: "An app that is always in my heart… Of the many money-making apps in circulation, perhaps this is the most legitimate and trustworthy.",
    author: "Moto Gp",
  },
  {
    store: "app-store" as const,
    title: "Successful payment",
    body: "I've just made my first withdrawal with pawns.app, I received it immediately. Thank you so much 🔥🔥",
    author: "ShazKingz",
  },
  {
    store: "app-store" as const,
    title: "Fantastic",
    body: "It's a very good app. The surveys are different lengths long, from just a couple of questions too, it's awesome.",
    author: "Kenneth Lee",
  },
  {
    store: "google-play" as const,
    title: "Love the interface!",
    body: "Love the interface! The application is ideal for surveys of varied lengths, and its shorter questionnaires reduce stress when compared to other survey apps.",
    author: "Janak Bhi",
  },
  {
    store: "app-store" as const,
    title: "The app is extremely effective",
    body: "The app is extremely effective and user-friendly, with simple coin collecting and speedy pay outs.",
    author: "Demo",
  },
  {
    store: "google-play" as const,
    title: "Good app to make some passive earning",
    body: "One of the few apps that is not false advertising. Although it takes a while to get surveys, it is a good app to make some passive earning.",
    author: "Anthony Njuguna",
  },
  {
    store: "app-store" as const,
    title: "Best app",
    body: "So far I'm enjoying this app. The surveys are lots of fun and are not your average boring surveys like on some of those other apps.",
    author: "Tammy Sue Lee McGuire",
  },
  {
    store: "google-play" as const,
    title: "Straightforward app",
    body: "I just downloaded this app. I like it because it is straightforward, payouts pay what is posted and the questions are also fairly easy.",
    author: "Cassidy Sanchez",
  },
] as const;

export const faqItems = [
  {
    question: "What is the minimum payout amount?",
    answer:
      "We offer payouts from $5 earned. As soon as you reach $5, you can withdraw the money earned to your preferred payment method.",
  },
  {
    question: "Which payment methods do you offer?",
    answer:
      "We enable users to withdraw their earnings via PayPal, Bitcoin, ACH, Venmo, Visa gift cards, and other gift cards.",
  },
  {
    question: "Can I use Pawns.app if I am underage?",
    answer:
      "The age of legal majority depends on the country you live in. We advise you to check what it is. If you are underage, you need to get your parent's or guardian's permission to use Pawns.app.",
  },
  {
    question: "Where can I track Pawns.app promotions, contests, and other events?",
    answer:
      "If you're interested, join us on social media! It's a super easy and fun way to stay on top of everything, and our communities are definitely worth checking out.",
  },
  {
    question: "How is my information shared with companies or brands?",
    answer:
      "Your survey responses are sent directly to the company or brand gathering data for research. Pawns.app ensures all traffic is encrypted, letting you make money without worrying about your privacy.",
  },
  {
    question: "Why do people join Pawns.app?",
    answer:
      "Most people begin their extra income journey with Pawns.app because it gives them an opportunity to make additional income. Others appreciate participating in the product development process.",
  },
  {
    question: "When can I use Pawns.app to earn money online?",
    answer:
      "While it won't replace your full-time job, Pawns.app is a great option to put a few extra dollars in your pocket with little effort.",
  },
  {
    question: "What sets Pawns.app apart from other apps?",
    answer:
      "We made it available everywhere. We also offer one of the lowest payout thresholds, some of the highest-converting surveys in the industry, and plenty of other rewards for our users.",
  },
  {
    question: "Are there any age restrictions for earning money through games?",
    answer:
      "All of Pawns.app services are available to everyone over the age of 18. Other than that, no restrictions are placed on paid games in particular.",
  },
  {
    question: "How long does it take to receive your first payout?",
    answer:
      "The minimum payout threshold is $5, which is achievable within the first day after registration.",
  },
] as const;
