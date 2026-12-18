// サイトの文言・データ（ポートフォリオ用の架空の英会話教室）

export const site = {
  name: 'PORCH English',
  tagline: '好きになったら、話せる。',
  description:
    '英語で一度つまずいた大人のための英会話教室。国分寺駅北口から徒歩3分、教室とオンラインで受講できます。好きになるから続く。続くから、話せるようになる。',
  trialUrl: '#trial',
  onlineUrl: '#online',
  loginUrl: '#login',
};

export const nav = [
  { label: 'PORCHの強み', href: '#points' },
  { label: 'コース・料金', href: '#courses' },
  { label: '教室', href: '#school' },
  { label: '体験者の声', href: '#voices' },
  { label: 'よくある質問', href: '#faq' },
];

export const journey = [
  { title: '挫折', text: '学生のころ、\n一度あきらめた' },
  { title: '好きになる', text: '好きな話題で\n「通じた！」' },
  { title: '話せる', text: '続けるうちに、\n自分の言葉で' },
];

export const aboutPoints = [
  { icon: 'message-circle-question', text: '日本語で\nなんでも聞ける' },
  { icon: 'heart', text: '好きな話題で\n話せる' },
  { icon: 'users', text: '少人数だから\n恥ずかしくない' },
] as const;

export const voices = [
  { who: '30代・会社員', title: '英語の授業が嫌いだった私が、レッスンの日を楽しみに', body: '学生のころは当てられるのが怖かったのに、ここでは間違えても先生が笑顔で待ってくれます。' },
  { who: '40代・看護師', title: '「通じた！」の一回で、英語の見え方が変わった', body: '体験で、好きな映画の話が少しだけ通じたんです。その小さなうれしさがきっかけでした。' },
  { who: '20代・デザイナー', title: '日本語で聞けるから、モヤモヤが残らない', body: '「今の文、なんでこうなるの？」とすぐ聞けるので、わかると話すのも怖くなくなりました。' },
  { who: '30代・営業', title: '会議の前に、英語で雑談できるようになった', body: '型をひとつずつ覚えたら、海外の取引先と天気の話くらいは自分からできるように。' },
  { who: '50代・主婦', title: '娘の留学先に、ひとりで会いに行けました', body: '空港もホテルも、レッスンで練習した言い方がそのまま使えて、自信になりました。' },
  { who: '20代・大学職員', title: '洋楽の歌詞が、少しずつわかるのがうれしい', body: '好きなバンドの話を英語でしているうちに、気づいたら毎週の楽しみになっていました。' },
  { who: '40代・エンジニア', title: '苦手な発音を、笑われずに直せた', body: '少人数なので恥ずかしくない。同じレベルの仲間がいるのも続けられる理由です。' },
  { who: '30代・保育士', title: '夜勤のあとでもオンラインで続けられる', body: '教室とオンラインを選べるので、疲れた日は家から。1年続いたのは初めてです。' },
];

export const promises = [
  { title: '好きな話題で', text: 'レッスンの話題は、あなたの「好き」から選べます' },
  { title: '日本語OK', text: 'わからないことは、いつでも日本語で質問できます' },
  { title: '勧誘なし', text: '体験のあとに、入会をすすめることはありません' },
];

export const steps = [
  { icon: 'lock-open', title: 'ほぐす', text: '英語でつまずいた理由を一緒に見つけて、日本語でひとつずつほどいていきます。' },
  { icon: 'lightbulb', title: 'わかる', text: 'よく使う「型」を、日本語で理屈から説明。「わかった！」を毎回ひとつ持ち帰ります。' },
  { icon: 'message-circle-heart', title: '好きになる', text: '好きな映画や旅行の話を、覚えた型で話してみる。「通じた！」の積み重ねで、英語が好きになっていきます。' },
  { icon: 'mic', title: '話せる', text: '好きだから続く。続くから、自分の言葉で話せるようになっていきます。' },
] as const;

export const points = [
  { img: '/images/point-1.webp', alt: '講師に日本語で質問しながらノートパソコンで学ぶ生徒', title: '日本語で質問できるから、\nわからないまま進まない。', text: '代表講師も、英語で一度挫折した経験者。つまずきやすいところを知っているから、日本語でていねいに説明します。' },
  { img: '/images/point-2.webp', alt: '少人数で笑いながら話す大人たち', title: '少人数だから、\n間違えても恥ずかしくない。', text: '最大4名の同じレベルの仲間と、ゆっくり話せます。間違えることは「話した証拠」として歓迎されます。' },
  { img: '/images/point-3.webp', alt: 'カフェでスマートフォンを見ながら楽しそうに話す2人', title: '好きなテーマで話すから、\n話したくなる。', text: '映画、音楽、旅行、料理。あなたの「好き」を話題にするので、英語で話したいことが自然に出てきます。' },
];

export const courses = [
  {
    id: 'daily', tab: '日常英会話', name: '日常英会話', lead: 'やり直したい方はここから', tag: '学び直しの方向け',
    img: '/images/course-daily.webp', alt: 'カフェのテーブルで楽しそうに話す女性たち',
    text: 'あいさつ、買い物、趣味の話。毎日の場面で「とっさにひと言」が出てくるように、話す時間をたっぷりとります。',
    for: ['中学英語からやり直したい', '外国人の友だちや同僚と雑談したい', '一度挫折した英語をやり直したい'],
  },
  {
    id: 'business', tab: 'ビジネス', name: 'ビジネス英会話', lead: '仕事で使える型を', tag: '平日夜クラスあり',
    img: '/images/course-business.webp', alt: 'オフィスでノートパソコンを見ながら話す同僚',
    text: '会議での発言、メール、電話の取り次ぎ。仕事でよく使う型を、ロールプレイでくり返し練習します。',
    for: ['英語の会議で黙ってしまう', '海外とのやりとりが増えてきた', '昇進や転職に向けて準備したい'],
  },
  {
    id: 'travel', tab: '旅行', name: '旅行英会話', lead: '旅先で困らない', tag: '3か月の短期もOK',
    img: '/images/course-travel.webp', alt: '空港をスーツケースを引いて歩く旅行者',
    text: '空港、ホテル、レストラン、道を聞くとき。旅先で困る場面だけにしぼって、すぐに使える表現を身につけます。',
    for: ['次の海外旅行までに準備したい', 'ひとり旅に挑戦してみたい', '家族旅行で頼られたい'],
  },
  {
    id: 'listening', tab: '発音', name: '発音・リスニング', lead: '好きな映画や洋楽で', tag: 'オンラインでも受講OK',
    img: '/images/course-listening.webp', alt: 'ヘッドホンを首にかけて目を伏せる女性',
    text: '好きな映画のワンシーンや洋楽の一節を教材に、聞き取れない音のしくみを日本語で解説。口の動きから、少しずつ直していきます。',
    for: ['ネイティブの英語が速くて聞き取れない', '自分の発音に自信がない', '字幕なしで映画を楽しみたい'],
  },
  {
    id: 'exam', tab: '資格対策', name: 'TOEIC・英検対策', lead: '目標スコアに向けて', tag: '3か月の集中プランあり',
    img: '/images/course-exam.webp', alt: '教室の机で本を開き、ほおづえをつく女性',
    text: 'いまの点数とゴールを決めて、苦手なパートだけを集中して練習。解き方だけでなく、話す練習も混ぜて「使える点数」をめざします。',
    for: ['昇進や転職でスコアが必要', '英検の面接（二次試験）が不安', '勉強のペースをつくりたい'],
  },
];

export const plans = [
  { tag: 'はじめての方に人気', icon: 'users', name: '少人数グループ', sub: '最大4名・月4回（1回40分）', price: '¥11,800', per: '1回あたり ¥2,950', dark: false,
    points: ['同じレベルの仲間と、ゆっくり話せる', '教室とオンラインを毎回選べる', '前日20時までアプリで振替OK'] },
  { tag: 'たくさん話したい方に', icon: 'user', name: 'マンツーマン', sub: '講師と1対1・月4回（1回40分）', price: '¥19,800', per: '1回あたり ¥4,950', dark: true,
    points: ['話す時間がいちばん長くとれる', '話題やペースを自由に決められる', '教室とオンラインを毎回選べる'] },
] as const;

export const extraCosts = [
  { name: '入会金', before: '¥11,000', price: '¥0', note: '体験当日のお申し込みで', highlight: true },
  { name: '教材費', price: '¥0', note: 'テキストは教室で用意します' },
  { name: '管理費', price: '¥0', note: '毎月の追加費用はありません' },
];

export const teachers = [
  { name: 'Mayu Hayase', role: '代表・日本人講師', img: 'mayu' },
  { name: 'Daniel Brooks', role: '講師（カナダ）', img: 'daniel' },
  { name: 'Sarah Bennett', role: '講師（イギリス）', img: 'sarah' },
  { name: 'Kenta Mori', role: '日本人講師', img: 'kenta' },
  { name: 'Sophie Turner', role: '講師（オーストラリア）', img: 'sophie' },
  { name: 'James Carter', role: '講師（アメリカ）', img: 'james' },
  { name: 'Aya Ishikawa', role: '日本人講師', img: 'aya' },
  { name: 'Liam Walsh', role: '講師（アイルランド）', img: 'liam' },
  { name: 'Emma Clarke', role: '講師（ニュージーランド）', img: 'emma' },
  { name: 'Yuki Tanaka', role: '日本人講師', img: 'yuki' },
];

export const blogPhotos = [
  { src: '/images/blog-1.webp', alt: '' },
  { src: '/images/blog-2.webp', alt: '' },
  { src: '/images/blog-3.webp', alt: '' },
  { src: '/images/blog-4.webp', alt: '' },
  { src: '/images/blog-5.webp', alt: '' },
  { src: '/images/blog-6.webp', alt: '' },
];

export const schoolInfo = [
  { icon: 'map-pin', text: 'JR国分寺駅 北口から徒歩3分' },
  { icon: 'clock', text: '平日 12:00–22:00／土日 10:00–18:00' },
  { icon: 'calendar-x', text: '水曜定休' },
] as const;

export const news = [
  { date: '2026.12.10', iso: '2026-12-10', cat: '体験会', tone: 'red', title: 'プレオープン無料体験会の予約受付を始めました' },
  { date: '2026.11.28', iso: '2026-11-28', cat: 'イベント', tone: 'gold', title: '英語をやり直したい方向け「はじめての英会話ミニレッスン」を開催します' },
  { date: '2026.11.15', iso: '2026-11-15', cat: 'お知らせ', tone: 'gray', title: 'PORCH Englishの公式サイトを公開しました' },
] as const;

export const faqs = [
  { q: '一度英語で挫折しているのですが、大丈夫ですか？', a: '大丈夫です。PORCHは、英語で一度つまずいた方のための教室です。わからないところは、いつでも日本語で質問できます。' },
  { q: '体験のあとに、入会をすすめられませんか？', a: 'すすめることはありません。入会するかどうかは、持ち帰ってゆっくり決めてください。' },
  { q: '仕事が忙しくて、通い続けられるか心配です', a: '前日20時までアプリで振り替えられます。当日の急な予定でも、オンライン受講に切り替えられます。' },
  { q: '教室とオンラインで料金は変わりますか？', a: '変わりません。どちらも同じ月謝で、毎回好きなほうを選べます。' },
];

export const footerLinks = [
  ...nav,
  { label: '運営会社', href: '#company' },
  { label: 'プライバシーポリシー', href: '#privacy' },
];
