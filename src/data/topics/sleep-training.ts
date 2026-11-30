import type { Topic } from '../types';

export const sleepTraining: Topic = {
  slug: 'sleep-training',
  order: 18,
  category: 'growth',
  ages: ['infant', 'toddler'],
  title: '寝かしつけ・ネントレと抱き癖',
  description:
    'ネントレ（ねんねトレーニング）と「抱き癖」について、研究から言えることをまとめています。生後6か月以降の行動的な睡眠の支援は夜の目覚めを減らし、5年後まで子どもの情緒や親子関係への悪影響は見られませんでした。一方、泣いたら抱っこするのも問題なく、抱っこして歩くと泣きやみやすいことが分かっています。',
  summary: 'ネントレは6か月以降なら睡眠を改善し、5年後まで害は見られていない。抱っこも抱き癖を心配しなくていい。どちらを選んでもよい。',
  verdict:
    '生後6か月以降の赤ちゃんを対象にした試験では、泣いても少しずつ間隔をあけて見守るなどのネントレで夜の目覚めが減り、**5年後の20項目（子どもの行動、親子関係、母親の心の健康など）に差はありませんでした**[cfp2018]。ストレスホルモンや愛着への悪影響も、試験では見られていません[gradisar2016]。一方で、**抱き癖を心配する必要はない**とされ[kyoto_techo]、抱っこして歩くと赤ちゃんは泣きやみやすくなります[riken2013, riken2022]。',
  confidence: 'likely',
  keywords: [
    'ねんトレ',
    'ねんねトレーニング',
    'セルフねんね',
    'ひとり寝',
    'ジーナ式',
    'ファーバー法',
    'クライイットアウト',
    '泣かせっぱなし',
    '夜泣き',
    '夜中に起きる',
    '抱きぐせ',
    'だきぐせ',
    'コルチゾール',
    'ストレスホルモン',
  ],
  actions: [
    '生後数か月は、泣いたら抱っこしてなだめてよい。抱き癖は心配しなくていい[kyoto_techo]',
    '泣きやまないときは、抱っこして5分ほど歩いてみる[riken2022]',
    '抱っこで寝たら、すぐ置かずに5〜8分ほど座って待ってからベッドへ[riken2022]',
    'ネントレをするなら生後6か月以降が目安。研究では多くが1週間ほどで変化[cfp2018]',
    'ネントレをする・しないは家庭で選んでよい。どちらでも長期の差は見られていない[cfp2018]',
    '寝かせる場所と姿勢は「睡眠中の事故とSIDS」のとおりに',
  ],
  stats: [
    {
      label: '夜に2回以上起きる赤ちゃん（ネントレ群）',
      value: '31',
      unit: '%',
      note: '比較群は60%。平均約7か月の235人',
      sources: ['cfp2018'],
    },
    {
      label: 'ネントレの5年後、差がなかった項目',
      value: '20',
      unit: '項目すべて',
      note: '子どもの行動、親子関係、母親の心の健康など',
      sources: ['cfp2018'],
    },
    {
      label: '5分間の抱っこ歩きで寝た赤ちゃん',
      value: '45.5',
      unit: '%',
      note: '全員が泣きやんだ。生後7か月以下の21人',
      sources: ['riken2022'],
    },
  ],
  keyChart: {
    title: '夜に2回以上起きる赤ちゃんの割合（6週間の試験）',
    unit: '%',
    bars: [
      { label: 'ネントレ', value: 31, display: '31%', highlight: true },
      { label: '比較（安全の説明のみ）', value: 60, display: '60%' },
    ],
    caption: '平均月齢約7か月の235人を対象にしたランダム化比較試験。親の睡眠日誌による。',
    sources: ['cfp2018'],
  },
  sections: [
    {
      id: 'research',
      heading: '研究の結果',
      paragraphs: [
        'ここでいうネントレは、泣いてもすぐに抱き上げず、少しずつ間隔をあけて声をかけたり様子を見たりして、自分で眠りにつけるようにする方法です[cfp2018]。研究の多くは生後6か月以降が対象です[cfp2018, gradisar2016]。',
      ],
      findings: [
        {
          direction: 'supports',
          title: '夜の目覚めが減り、母親のうつ症状も減った',
          body: '平均約7か月の235人の試験で、夜に2回以上起きる子は31%（比較群60%）でした。328家族の別の試験では、2歳時点でうつ症状のある母親が15%（通常のケアの群26%）でした。',
          sources: ['cfp2018'],
        },
        {
          direction: 'supports',
          title: '5年後も子どもへの悪影響は見られなかった',
          body: '上の328家族の試験を5年後まで追った研究では、子どもの行動、親子関係、母親の心の健康など20項目のどれにも差がありませんでした。',
          sources: ['cfp2018'],
        },
        {
          direction: 'supports',
          title: 'ストレスホルモンは下がり、愛着にも差がなかった（豪州）',
          body: '6〜16か月の43人の試験で、時間をあけて見守る方法と、寝る時刻を少しずつずらす方法のどちらも寝つきが早くなりました。唾液のストレスホルモン（コルチゾール）は比較群より下がり、12か月後の愛着や行動の問題に差はありませんでした。',
          sources: ['gradisar2016'],
        },
        {
          direction: 'against',
          title: '泣きやんでもストレスホルモンが高かったという報告',
          body: '5日間の入院型ネントレに参加した4〜10か月の25人で、3日目には泣かなくなったのに赤ちゃんのコルチゾールが高いままでした。比較する群のない小さな研究で、長期の影響は調べていません。',
          sources: ['middlemiss2012'],
        },
        {
          direction: 'supports',
          title: '抱っこして歩くと泣きやみやすい（日本）',
          body: '生後6か月以内の赤ちゃんで、母親が抱っこして歩くと、座って抱っこしているときに比べて泣く量が約10分の1になり、心拍数は約3秒で下がりました。',
          sources: ['riken2013'],
        },
      ],
    },
    {
      id: 'claims',
      heading: 'よく聞く主張',
      claims: [
        {
          text: '抱き癖がつくから、泣いてもすぐに抱っこしない方がいい',
          rating: 'unsupported',
          body: '京都府の親子健康手帳は、1〜2か月ごろの赤ちゃんはだっこして十分になだめ、「抱きぐせがつくと心配する必要はありません」としています[kyoto_techo]。抱っこして歩くと泣きやみやすいことも研究で示されています[riken2013, riken2022]。',
          sources: ['kyoto_techo', 'riken2013', 'riken2022'],
        },
        {
          text: 'ネントレで泣かせると、愛着や脳に悪い（ストレスホルモンが出続ける）',
          rating: 'unsupported',
          body: 'ランダム化比較試験では、コルチゾールは比較群より下がり、愛着にも差がありませんでした[gradisar2016]。5年後の追跡でも子どもへの悪影響は見られていません[cfp2018]。コルチゾールが高かったという報告[middlemiss2012]は、比較する群のない25人の研究です。',
          sources: ['gradisar2016', 'cfp2018', 'middlemiss2012'],
        },
        {
          text: 'ネントレは早く始めるほどいい',
          rating: 'unsupported',
          body: '効果と安全が確かめられているのは主に生後6か月以降で、6か月からが目安とされています[cfp2018, gradisar2016]。生まれて数か月の赤ちゃんは、抱っこでなだめることが勧められています[kyoto_techo]。',
          sources: ['cfp2018', 'gradisar2016', 'kyoto_techo'],
        },
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: 'パパや祖父母が抱っこして歩いても効果はある？',
          a: '理化学研究所の研究は母親とその赤ちゃん21組が対象で、父親や祖父母、ベビーシッターでも同じ効果があるかはまだ確かめられていません[riken2022]。手で抱いても抱っこひもでもよく、赤ちゃんの体と頭を自分の体にしっかり密着させて支えるとしています[riken2022]。',
        },
        {
          q: '5分以上抱っこして歩いても、まったく泣きやみません',
          a: '研究チームは、5〜10分歩いても全く泣きやまないときは、中耳炎など体調が悪い可能性もあるので、様子をよく見て医療機関に相談するよう勧めています[riken2022]。泣きやまないときの対応は「泣きやまない・揺さぶり」も参考にしてください。',
        },
        {
          q: '旅行先や祖父母の家で、いつものように寝つけないときは？',
          a: '抱っこ歩きは、ふだんの寝かしつけの代わりというより、旅行など眠いのに寝つけずぐずる場面で役立つと考えられています[riken2022]。赤ちゃんが起きやすいのは背中がベッドに着くときより体が親から離れ始めるときなので、ゆっくり置くよう勧めています[riken2022]。',
        },
        {
          q: '泣いても見に行かない方法と、時間をあけて見に行く方法の違いは？',
          a: '医師向けの要約では、泣いても見に行かない方法も同じように効果がありましたが、親のストレスが大きかったとされています[cfp2018]。時間をあけて見に行く方法では、2〜5分待ってから抱き上げずに短く安心させ、少しずつ間隔を延ばします[cfp2018]。',
        },
        {
          q: '早産で生まれた子や、母乳で添い寝している家庭にも当てはまる？',
          a: '主な試験をまとめた要約は、早産で生まれた子、授乳の方法、添い寝について触れていません[cfp2018]。寝る場所の安全は「睡眠中の事故とSIDS」を参考にし、迷うときは健診や小児科で相談してください。',
        },
      ],
    },
    {
      id: 'limits',
      heading: 'この結論の限界',
      paragraphs: [
        '研究の多くはオーストラリアなど海外のもので、日本でネントレを比べた試験は今回の確認では見つかりませんでした。5年後の追跡研究（Price ら、2012年）は原著を開けなかったため、医師向けの学術誌の要約で確認しています[cfp2018]。',
        '抱っこ歩きの研究は、毎日の寝かしつけ法というより、ふだんと違う状況で役立つ方法として紹介されています[riken2022]。泣きやまないときの対応と揺さぶりの危険は「泣きやまない・揺さぶり」で、寝る場所の安全は「睡眠中の事故とSIDS」で扱っています。',
      ],
    },
  ],
  sources: [
    {
      id: 'cfp2018',
      kind: 'research',
      title: 'Infant sleep training: rest easy?',
      publisher: 'Korownyk C, Lindblad AJ. Canadian Family Physician 64(1):41',
      year: '2018年',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5962992/',
      note: '複数の試験（Hall ら、Hiscock ら、Price ら 2012年の5年追跡）をまとめた医師向けの要約',
    },
    {
      id: 'gradisar2016',
      kind: 'research',
      title: 'Behavioral Interventions for Infant Sleep Problems: A Randomized Controlled Trial',
      publisher: 'Gradisar M, et al. Pediatrics 137(6):e20151486',
      year: '2016年',
      url: 'https://drmc.library.adelaide.edu.au/dspace/handle/2440/106024',
      note: 'アデレード大学の機関リポジトリ',
    },
    {
      id: 'middlemiss2012',
      kind: 'research',
      title: 'Asynchrony of mother–infant hypothalamic–pituitary–adrenal axis activity following extinction of infant crying responses induced during the transition to sleep',
      publisher: 'Middlemiss W, Granger DA, Goldberg WA, Nathans L. Early Human Development 88(4):227–232',
      year: '2012年',
      url: 'https://pure.psu.edu/en/publications/asynchrony-of-mother-infant-hypothalamic-pituitary-adrenal-axis-a/',
    },
    {
      id: 'riken2013',
      kind: 'research',
      title: '抱っこして歩くと赤ちゃんがリラックスする仕組みの一端を解明',
      publisher: '理化学研究所（Esposito G, et al. Current Biology 2013 の発表）',
      year: '2013年4月',
      url: 'https://www.riken.jp/press/2013/20130419_2/index.html',
    },
    {
      id: 'riken2022',
      kind: 'research',
      title: '赤ちゃんの泣きやみと寝かしつけの科学',
      publisher: '理化学研究所（Ohmura N, et al. Current Biology 2022 の発表）',
      year: '2022年9月',
      url: 'https://www.riken.jp/press/2022/20220914_1',
    },
    {
      id: 'kyoto_techo',
      kind: 'official',
      title: '親子健康手帳（母子健康手帳）京都版のひな形',
      publisher: '京都府',
      url: 'https://www.pref.kyoto.jp/kosodate/documents/04sanko.pdf',
    },
  ],
  checked: '2026-11-30',
};
