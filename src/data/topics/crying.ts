import type { Topic } from '../types';

export const crying: Topic = {
  slug: 'crying-shaking',
  order: 7,
  title: '泣きやまない・揺さぶり',
  description:
    '赤ちゃんが泣きやまないときの対応と、乳幼児揺さぶられ症候群（虐待による頭部外傷）のデータ。泣くのは誰のせいでもなく、どうしても泣きやまなければ安全な場所に寝かせて離れてよい、と厚生労働省は伝えています。',
  summary: '泣くのは誰のせいでもない。どうしても泣きやまないときは、安全に寝かせてその場を離れていい。絶対に揺さぶらない。',
  verdict:
    '赤ちゃんが泣くのは発達の一部で、誰のせいでもありません[mhlw_cry]。いろいろ試しても泣きやまないときは、**安全な場所に寝かせてその場を離れ、自分が落ち着く**ことが勧められています[mhlw_cry]。激しく揺さぶると脳に重い損傷が起こることがあり、日本の入院データでは生後2か月ごろと8か月ごろに多く見られます[yamaoka2020]。',
  confidence: 'clear',
  category: 'growth',
  ages: ['infant'],
  keywords: ['泣き止まない', '夜泣き', '黄昏泣き', 'たそがれ泣き', '乳幼児揺さぶられ症候群', '揺さぶられっ子', 'SBS', 'イライラ', '育児ストレス', '虐待', '高い高い', 'あやし方'],
  actions: [
    'まず泣いている理由を確かめて、いろいろ試してみる[mhlw_cry]',
    'それでも泣きやまないときは、ベビーベッドなど安全な所に仰向けで寝かせて離れる[mhlw_cry]',
    '泣きやませることより、自分が落ち着くことを優先する[mhlw_cry]',
    'どんなときも激しく揺さぶらない[mhlw_cry]',
  ],
  stats: [
    {
      label: '1歳未満の入院での虐待による頭部外傷（疑いを含む）',
      value: '41.7',
      unit: '人／10万人',
      note: '確実度の高い例に限ると7.2人。2010〜2013年の入院データ',
      sources: ['yamaoka2020'],
    },
    {
      label: '多い時期',
      value: '生後2か月・8か月',
      note: 'この2つの時期にピーク',
      sources: ['yamaoka2020'],
    },
    {
      label: '虐待による死亡（心中以外）のうち0歳',
      value: '49.6',
      unit: '%',
      note: '第5〜20次報告の合計853人中423人',
      sources: ['cfa_abuse'],
    },
  ],
  sections: [
    {
      id: 'data',
      heading: '日本のデータ',
      paragraphs: [
        '全国の入院データ（DPC、2010〜2013年）を使った研究では、1歳未満の虐待による頭部外傷は、疑いを含めて10万人あたり41.7人、確実度の高い例に限ると7.2人でした[yamaoka2020]。欧米の報告より低いものの、見逃しによる過少推計の可能性があると著者は述べています[yamaoka2020]。',
        'こども家庭庁の検証報告では、心中以外の虐待による死亡のうち約半数が0歳です[cfa_abuse]。',
      ],
    },
    {
      id: 'support',
      heading: '一人で抱えない',
      paragraphs: [
        '厚生労働省の啓発動画「赤ちゃんが泣きやまない」は、泣きやませることより、親が落ち着くことを大事にしています[mhlw_cry]。つらいときは市区町村の子育て相談窓口や保健センターに相談できます。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: 'あやすときに揺らしたり、高い高いをしたりするのも危ない？',
          a: '危ないのは、頭が前後に激しく揺さぶられる状態です。首や体をしっかり支えた「高い高い」や、横抱きで揺らすといったふつうのあやし方では、揺さぶられ症候群にはならないと厚生労働省は説明しています[mhlw_sbs]。',
        },
        {
          q: 'パートナーや祖父母に預けるとき、伝えておくことは？',
          a: '厚生労働省は、保護者だけでなく赤ちゃんに関わる周りの人にも、泣きの特徴と揺さぶりの危険を知ってほしいとしています[mhlw_cry]。どうしても泣きやまないときは、安全な場所に寝かせて離れてよいことも一緒に伝えておきましょう[mhlw_cry]。',
        },
        {
          q: '熱がある、吐くなど、いつもと様子が違って泣いているときは？',
          a: '発熱や嘔吐などがあるときや心配なときは、医師に相談しましょう[mhlw_sbs]。夜間や休日で受診するか迷うときは、#8000で小児科医や看護師に電話で相談できます[handbook]。',
        },
        {
          q: '一人で見ていて、もう限界です。',
          a: '泣きやまないときは、赤ちゃんを安全な場所に寝かせ、その場を離れて自分が落ち着いてかまいません[mhlw_cry]。育児の不安は一人で抱えず、市町村の窓口や児童相談所に相談できます[mhlw_sbs]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'mhlw_cry',
      kind: 'official',
      title: '赤ちゃんが泣きやまない ～泣きへの理解と対処のために～（動画）',
      publisher: '厚生労働省',
      year: '2013年',
      url: 'https://www.mhlw.go.jp/stf/houdou/0000030718.html',
    },
    {
      id: 'yamaoka2020',
      kind: 'research',
      title: 'Incidence of abusive head trauma among infants in Japan using DPC data',
      publisher: 'Yamaoka Y, Fujiwara T, et al. Journal of Epidemiology 30(2):91–97',
      year: '2020年',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6949182',
    },
    {
      id: 'cfa_abuse',
      kind: 'statistics',
      title: 'こども虐待による死亡事例等の検証結果等について（第21次報告）',
      publisher: 'こども家庭庁',
      year: '2025年9月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/3f371a7d-4ed6-4e18-ba72-dfa68a8e7289/31741624/20250909_councils_shingikai_gyakutai_boushi_hogojirei_21-houkoku_14.pdf',
    },
    {
      id: 'mhlw_sbs',
      kind: 'official',
      title: 'DVD「赤ちゃんが泣きやまない」の紹介資料',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/file/04-Houdouhappyou-11901000-Koyoukintoujidoukateikyoku-Soumuka/0000030805.pdf',
    },
    {
      id: 'handbook',
      kind: 'guideline',
      title: 'こどもの事故防止ハンドブック',
      publisher: 'こども家庭庁',
      year: '2026年3月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ea9d385-e75d-4c16-9f35-92c09d931ef4/bc3ca7bd/20260406_policies_child-safety-actions_handbook_07.pdf',
    },
  ],
  checked: '2026-11-30',
};
