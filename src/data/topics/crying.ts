import type { Topic } from '../types';

export const crying: Topic = {
  slug: 'crying-shaking',
  order: 10,
  title: '泣きやまないときは安全に寝かせて離れていい、揺さぶらない',
  description:
    '赤ちゃんが泣きやまないときの対応と、乳幼児揺さぶられ症候群（虐待による頭部外傷）のデータ。泣くのは誰のせいでもなく、どうしても泣きやまなければ安全な場所に寝かせて離れてよい、と厚生労働省は伝えている。',
  summary: '泣くのは誰のせいでもない。どうしても泣きやまないときは、安全に寝かせてその場を離れていい。絶対に揺さぶらない。',
  verdict:
    '赤ちゃんは泣くのがあたり前で、泣いても誰かが悪いわけではない[mhlw_cry]。いろいろ試しても泣きやまないときは、**ベビーベッドなど安全な所に寝かせて、その場を離れてもかまわない**[mhlw_cry]。激しく揺さぶると脳のまわりの血管が切れて出血し、重い後遺症が残ったり、亡くなったりすることがある[mhlw_cry]。虐待による頭部外傷での入院は、生後2か月ごろと8か月ごろに多い[yamaoka2020]。',
  confidence: 'clear',
  category: 'growth',
  ages: ['infant'],
  keywords: ['泣きやまない・揺さぶり', '泣き止まない', '夜泣き', '黄昏泣き', 'たそがれ泣き', '乳幼児揺さぶられ症候群', '揺さぶられっ子', 'SBS', 'イライラ', '育児ストレス', '虐待', '高い高い', 'あやし方'],
  actions: [
    'まず泣いている理由を考えて、ミルク・おむつ・抱っこ・暑がっていないかなど、いろいろ確かめてみる[mhlw_cry]',
    'それでも泣きやまないときは、ベビーベッドなど安全な所に寝かせて、その場を離れてよい[mhlw_cry]。1歳になるまでは、寝かせるときはあお向けにする[handbook]',
    '少ししたら戻って、赤ちゃんの様子を確かめる。長い時間放っておかない[mhlw_sbs]',
    '泣きやまなくても問題はない。まず自分がリラックスする[mhlw_sbs, mhlw_cry]',
    'どんなときも激しく揺さぶらない[mhlw_cry]',
  ],
  stats: [
    {
      label: '1歳未満の入院での虐待による頭部外傷（疑いを含めた最大値）',
      value: '41.7',
      unit: '人／10万人',
      note: '疑いを含めた上限の値。確実度の高い例に限ると7.2人。2010〜2013年の入院データ',
      sources: ['yamaoka2020'],
    },
    {
      label: '入院が多い時期',
      value: '生後2か月・8か月ごろ',
      note: '虐待による頭部外傷で入院した子どもの年齢の分布で、この2つの時期にピークがある',
      sources: ['yamaoka2020'],
    },
    {
      label: '虐待による死亡（心中以外）のうち0歳',
      value: '49.6',
      unit: '%',
      note: '第5〜20次報告の累計853人中423人',
      sources: ['cfa_abuse'],
    },
    {
      label: 'こどもの虐待死のうち0歳（第22次報告）',
      value: '68.0',
      unit: '%',
      note: '50人中34人。2024年4月〜2025年3月の事例',
      sources: ['cfa_abuse22'],
    },
  ],
  sections: [
    {
      id: 'data',
      heading: '日本のデータ',
      paragraphs: [
        '全国の入院データ（DPC、2010〜2013年）を使った研究では、1歳未満の虐待による頭部外傷は10万人あたり、疑いを含めると最大で41.7人、確実度の高い例に限ると7.2人だった[yamaoka2020]。7.2人は海外の報告（10万人あたり13.0〜33.4人）より低いが、病名のコード付けの不備などで少なく出ている可能性があると著者は述べている[yamaoka2020]。救急外来で亡くなるなど、入院しなかった子どもはこのデータに入っていない[yamaoka2020]。',
        'こども家庭庁の検証報告では、第5〜20次報告の累計で、心中以外の虐待による死亡853人のうち423人（49.6%）が0歳だった[cfa_abuse]。最新の第22次報告（2024年4月〜2025年3月の事例）でも、こどもの虐待死（第22次報告から「心中以外」をこう呼ぶ）50人のうち0歳が34人（68.0%）で最も多い[cfa_abuse22]。',
      ],
    },
    {
      id: 'support',
      heading: '一人で抱えない',
      paragraphs: [
        '厚生労働省の啓発動画「赤ちゃんが泣きやまない」は、いろいろ試して泣きやまなくても問題はないとし、まず自分がリラックスするよう勧めている[mhlw_sbs, mhlw_cry]。育児で不安なことがあれば、一人で悩まず、市町村の窓口や児童相談所に相談できる[mhlw_sbs]。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: 'あやすときに揺らしたり、高い高いをしたりするのも危ない？',
          a: '危ないのは、頭が前後に激しく揺さぶられる状態だ。首や体をしっかり支えた「高い高い」や、横抱きで揺らすといったふつうのあやし方では、揺さぶられ症候群にはならないと厚生労働省は説明している[mhlw_sbs]。',
        },
        {
          q: 'パートナーや祖父母に預けるとき、伝えておくことは？',
          a: '厚生労働省は、赤ちゃんの泣きの特徴と対処のしかたを、赤ちゃんの面倒を見てくれる全ての人に知ってもらうことが大切だとしている[mhlw_cry]。どうしても泣きやまないときは、安全な場所に寝かせて離れてよいことも一緒に伝えておく[mhlw_cry]。',
        },
        {
          q: '熱がある、吐くなど、いつもと様子が違って泣いているときは？',
          a: '発熱や嘔吐などがあるときや心配なときは、医師に相談する[mhlw_sbs]。夜間や休日で受診するか迷うときは、#8000で小児科医や看護師に電話で相談できる。実施している時間帯は都道府県によって違う[handbook]。',
        },
        {
          q: '一人で見ていて、もう限界。',
          a: '泣きやまないときは、赤ちゃんを安全な場所に寝かせ、その場を離れて自分がリラックスしてかまわない。少ししたら戻って様子を確かめる[mhlw_cry, mhlw_sbs]。育児の不安は一人で抱えず、市町村の窓口や児童相談所に相談できる[mhlw_sbs]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'mhlw_cry',
      kind: 'official',
      title: '『赤ちゃんが泣きやまない ～泣きへの理解と対処のために～』',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/file/04-Houdouhappyou-11901000-Koyoukintoujidoukateikyoku-Soumuka/0000030730.pdf',
      note: '資料に日付の記載はない。同じ題の動画を紹介した厚生労働省の報道発表は2013年11月28日。',
    },
    {
      id: 'yamaoka2020',
      kind: 'research',
      title: 'Incidence and Age Distribution of Hospitalized Presumptive and Possible Abusive Head Trauma of Children Under 12 Months Old in Japan',
      publisher: 'Yamaoka Y, Fujiwara T, et al. Journal of Epidemiology 30(2):91–97',
      year: '2020年',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6949182',
    },
    {
      id: 'cfa_abuse',
      kind: 'statistics',
      title: 'こども虐待による死亡事例等の検証結果等について（第21次報告）',
      publisher: 'こども家庭庁',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/3f371a7d-4ed6-4e18-ba72-dfa68a8e7289/31741624/20250909_councils_shingikai_gyakutai_boushi_hogojirei_21-houkoku_14.pdf',
      note: 'こども家庭審議会 児童虐待等要保護事例の検証に関する専門委員会による第21次報告の説明資料（スライド）。資料に公表日の記載はない。0歳の割合は、第5〜20次報告の事例をまとめた集計。',
    },
    {
      id: 'cfa_abuse22',
      kind: 'statistics',
      title: 'こども虐待による死亡事例等の検証結果等について（第22次報告）の概要',
      publisher: 'こども家庭庁',
      year: '2026年9月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/3395681b-91c5-46cc-a72a-8fc9ffdc0513/33ceb7ca/20260909_councils_shingikai_gyakutai_boushi_hogojirei_22-houkoku_17.pdf',
      note: 'こども家庭審議会 児童虐待等要保護事例の検証に関する専門委員会（令和8年9月）。令和6年4月〜令和7年3月に発生・表面化した事例。',
    },
    {
      id: 'mhlw_sbs',
      kind: 'official',
      title: 'DVD『赤ちゃんが泣きやまない』',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/file/04-Houdouhappyou-11901000-Koyoukintoujidoukateikyoku-Soumuka/0000030805.pdf',
      note: '資料に見出しとしての題はなく、紹介しているDVDの名前を題とした。資料に日付の記載はない。',
    },
    {
      id: 'handbook',
      kind: 'guideline',
      title: 'こどもを事故から守る！事故防止ハンドブック',
      publisher: 'こども家庭庁',
      year: '2026年3月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ea9d385-e75d-4c16-9f35-92c09d931ef4/bc3ca7bd/20260406_policies_child-safety-actions_handbook_07.pdf',
    },
  ],
  checked: '2026-12-01',
};
