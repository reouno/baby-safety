import type { Topic } from '../types';

export const sleep: Topic = {
  slug: 'sleep-sids',
  order: 1,
  title: 'SIDSと窒息を減らすには、1歳までは仰向けで硬く平らな寝具に',
  description:
    '乳幼児突然死症候群（SIDS）と寝ている間の窒息について、人口動態統計とこども家庭庁の推奨をまとめている。2025年は59人の乳児がSIDSで亡くなり、乳児の死因の4位。1歳までは仰向けで、硬く平らな寝具に寝かせるのが基本だ。',
  summary: '1歳までは仰向けで、硬く平らな寝具に。顔の周りに物を置かない。たばこをやめ、あたためすぎない。',
  verdict:
    '2025年には59人の乳児がSIDSで亡くなり、乳児の死因の4位だ[cfa_sids]。0歳では寝ている間の窒息も多く、2023年はベッド内での窒息で33人が亡くなった[sg]。国の推奨は、**1歳まで仰向けに寝かせる、できる範囲で母乳、たばこをやめる、あたためすぎない**の4つだ[cfa_sids]。寝具は硬く平らにし、顔を覆ったり首に巻き付いたりする物を置かないことも勧められている[handbook]。',
  confidence: 'clear',
  category: 'sleep',
  ages: ['infant'],
  keywords: ['睡眠中の事故とSIDS', '乳幼児突然死症候群', 'SIDS', 'うつぶせ寝', 'うつ伏せ', '仰向け', 'ねんね', '添い寝', 'ベビーベッド', '窒息', '寝具', '布団', 'おくるみ', 'スリーパー', '双子', '寝返り', '早産', 'ミルク', 'バウンサー'],
  actions: [
    '1歳になるまでは、寝かせるときは毎回仰向けに[cfa_sids]',
    'できるだけベビーベッドで。敷き布団やマットレスは硬く平らなものを[handbook]',
    '顔を覆ったり首に巻き付いたりする物を、寝ている周りに置かない[handbook]',
    '妊娠中も出産後も、家族を含めてたばこをやめる[cfa_sids]',
    '厚着や布団のかけすぎであたためすぎない[cfa_sids]',
    '預け始めの時期は、園での寝かせ方と見守り方を確認する（詳しくは「保育園と家庭、寝ている間の安全」）',
  ],
  stats: [
    {
      label: 'SIDSで亡くなった乳児（2025年）',
      value: '59',
      unit: '人',
      note: '乳児の死因の4位',
      sources: ['cfa_sids'],
    },
    {
      label: 'ベッド内での窒息で亡くなった0歳（2023年）',
      value: '33',
      unit: '人',
      sources: ['sg'],
    },
    {
      label: '原因のはっきりしない睡眠中の0歳の死亡',
      value: '300〜400',
      unit: '件／年',
      note: '先行する人口動態統計の調査研究で同定された数として紹介（対象年の記載なし）',
      sources: ['numaguchi'],
    },
    {
      label: 'SIDSの発生率（出生1,000人あたり）',
      value: '0.44→0.11',
      note: '1995年→2020年',
      sources: ['obonai2022'],
    },
  ],
  keyChart: {
    title: 'SIDSで亡くなった乳児（0歳）',
    unit: '人',
    bars: [
      { label: '2023年', value: 46 },
      { label: '2024年', value: 55 },
      { label: '2025年', value: 59, highlight: true },
    ],
    caption: '全国の人口動態統計。場所（家庭・施設など）を問わない合計。',
    sources: ['niigata', 'cfa_sids'],
  },
  sections: [
    {
      id: 'what',
      heading: 'SIDSとは',
      paragraphs: [
        'こども家庭庁は、SIDSを「何の予兆や既往歴もないまま乳幼児が死に至る原因のわからない病気で、窒息などの事故とは異なります」と説明している[cfa_sids]。ほとんどが0歳で起こり、1歳以上は全国で2023年は2人、2024年は3人だ（全年齢のSIDS死亡数から乳児の数を引いて計算。2023年は48−46、2024年は58−55）[niigata, mhlw2024]。',
        '病気としてのSIDSと、寝具などによる窒息は別のものだが、どちらも寝ている間に起こり、仰向けに寝かせる、柔らかい寝具を使わないといった同じ対策で減らせる部分がある[aap2022]。',
      ],
    },
    {
      id: 'trend',
      heading: '数字の移り変わり',
      paragraphs: [
        'SIDSの発生率は、出生1,000人あたり1995年の0.44から2020年の0.11へ大きく下がった[obonai2022]。一方で、同じ研究は、SIDSの定義が変わった2005年以降、「原因不明」とされる乳児の突然死が増え、2007年にはSIDSを上回ったことを指摘している（2018年がピーク）[obonai2022]。SIDSの件数だけを見ると、寝ている間に起きる乳児の死亡を少なく見積もってしまう可能性がある。',
        '乳児の睡眠環境についての意識調査の報告書は、先行する人口動態統計の調査研究で、0歳の死亡のうち年300〜400件が、死因となる明らかな病気がないまま睡眠中に起きていたと同定されたと紹介している（対象年は書かれていない）[numaguchi]。',
      ],
      charts: [
        {
          title: 'SIDSによる死亡（全年齢）',
          unit: '人',
          bars: [
            { label: '2019年', value: 78 },
            { label: '2020年', value: 95 },
            { label: '2021年', value: 81 },
            { label: '2022年', value: 47 },
            { label: '2023年', value: 48 },
            { label: '2024年', value: 58, highlight: true },
          ],
          caption: '2025年の値（令和7年の確定数）は、まだこのグラフに入れていない。',
          sources: ['sg', 'mhlw2024'],
        },
      ],
      tables: [
        {
          caption: 'ベッド内での窒息で亡くなった子ども',
          head: ['年', '0歳', '1歳'],
          rows: [
            ['2019年', '26', '3'],
            ['2020年', '16', '0'],
            ['2021年', '21', '1'],
            ['2022年', '23', '0'],
            ['2023年', '33', '1'],
          ],
          sources: ['sg'],
        },
      ],
    },
    {
      id: 'evidence',
      heading: '推奨の根拠',
      paragraphs: [
        '米国小児科学会（AAP）は2022年の勧告で、1歳までは毎回仰向けに寝かせる、硬く平らで傾きのない寝具を使う、柔らかい寝具を置かない、あたためすぎや頭を覆うことを避ける、母乳、たばこやニコチンを避ける、などを挙げている[aap2022]。日本の推奨とほぼ同じ内容だ[cfa_sids]。',
        'AAPは、できれば少なくとも生後6か月までは同じ部屋で寝て、同じ寝具では寝ないことも勧めている[aap2022]。こども家庭庁の4つのポイントには、この点は含まれていない[cfa_sids]。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: 'ミルク（または混合）で育てている。SIDSの対策はどうすれば？',
          a: 'こども家庭庁は、母乳で育てられている赤ちゃんのほうがSIDSの発症率が低いとしつつ、母乳で育てられない人もいるので、心配なときは病院や保健センターに相談するよう書いている[cfa_sids]。米国小児科学会は、少しでも母乳を与えることは与えないより予防的で、母乳を与えない家庭でも仰向け寝などほかの対策を守ることが大切だとしている[aap2022]。',
        },
        {
          q: '寝返りができるようになり、夜中にうつぶせになっている。戻すべき？',
          a: '米国小児科学会は、自分で寝返りできる赤ちゃんは、自分でとった姿勢のままでよいとしている。ただし、寝かせるときは1歳まで毎回仰向けにする[aap2022]。おくるみ（スワドル）は、寝返りしようとするそぶりが見えたらやめるよう勧めている[aap2022]。',
        },
        {
          q: '早産・低出生体重で生まれた場合に気をつけることは？',
          a: 'こども家庭庁は、早産や低出生体重で生まれた赤ちゃんとの添い寝は特に危険だとしている[cfa_sids]。米国小児科学会は、入院中の早産児も状態が落ち着いたら仰向けに寝かせるよう勧めている[aap2022]。寝かせ方で迷うときは、主治医に確認する。',
        },
        {
          q: '双子は同じベビーベッドで一緒に寝かせてもいい？',
          a: '米国小児科学会は、双子などを同じ寝具で寝かせる利点よりも危険のほうが大きいとして、一人ずつ別の寝る場所を用意するよう勧めている[aap2022]。',
        },
        {
          q: '添い寝や、大人用ベッドで一緒に寝るのは？',
          a: 'こども家庭庁のハンドブックは、添い寝で大人が寝込んで体で圧迫しないよう、できるだけベビーベッドに寝かせること、2歳になるまではできるだけ大人用ベッドを使わず、ソファで寝かせないことを勧めている[handbook]。大人がお酒を飲んでいたり、眠くなる薬を飲んでいたりするときの添い寝は特に危険だ[cfa_sids]。',
        },
        {
          q: 'チャイルドシートやバウンサーで寝てしまったら、そのままでいい？',
          a: '米国小児科学会は、座った姿勢になる道具をふだんの睡眠に使わないよう勧め、そこで寝てしまったら、安全にできるときにできるだけ早くベビーベッドなど平らな場所に移すよう書いている[aap2022]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'cfa_sids',
      kind: 'official',
      title: '赤ちゃんが安全に眠れるように ～1歳未満の赤ちゃんを育てるみなさまへ～',
      publisher: 'こども家庭庁',
      url: 'https://www.cfa.go.jp/policies/boshihoken/kenkou/sids',
    },
    {
      id: 'niigata',
      kind: 'statistics',
      title: '乳幼児突然死症候群（SIDS）について─11月は乳幼児突然死症候群（SIDS）対策強化月間です─',
      publisher: '新潟県',
      url: 'https://www.pref.niigata.lg.jp/sec/kenko/sids.html',
      note: '全国の乳児（1歳未満）のSIDS死亡数の表を掲載（厚生労働省「人口動態統計」より）。2026年11月6日更新',
    },
    {
      id: 'mhlw2024',
      kind: 'statistics',
      title: '第9表　死因簡単分類別にみた性別死亡数・死亡率（人口10万対）',
      publisher: '厚生労働省',
      year: '2024年',
      url: 'https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei24/dl/11_h9.pdf',
      note: '令和6年 人口動態統計（確定数）',
    },
    {
      id: 'sg',
      kind: 'organization',
      title: '乳幼児の睡眠中における事故について',
      publisher: '製品安全協会',
      year: '2025年',
      url: 'https://www.sg-mark.org/wp-content/uploads/2025/07/%E5%B0%821-4%E3%80%80%E4%B9%B3%E5%B9%BC%E5%85%90%E3%81%AE%E7%9D%A1%E7%9C%A0%E6%99%82%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E4%BA%8B%E6%95%85%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6.pdf',
      note: '厚生労働省「人口動態調査」などをもとにした資料。資料に日付の記載はなく、年は掲載先のURL（2025年7月）から推したもの',
    },
    {
      id: 'obonai2022',
      kind: 'research',
      title: '予期せぬ乳幼児の突然死（SUID）の診断に関する検討',
      publisher: '小保内俊雅ほか',
      year: '2022年度',
      url: 'https://mhlw-grants.niph.go.jp/system/files/report_pdf/202207014A-buntan2-2.pdf',
      note: '令和4年度 厚生労働科学研究費補助金 分担研究報告書',
    },
    {
      id: 'numaguchi',
      kind: 'research',
      title: '乳幼児突然死（SUID/SIDS）の死因究明と予防対応策の探索',
      publisher: '沼口敦ほか',
      year: '2024年度',
      url: 'https://mhlw-grants.niph.go.jp/system/files/report_pdf/202427002A-buntan2-3.pdf',
      note: '副題「わが国の乳児の安全な睡眠環境に対する意識の調査」。令和6年度 こども家庭科学研究費補助金 分担研究報告書。中身はインターネットでの意識調査で、年300〜400件は研究代表者らによる人口動態統計の調査研究の結果として紹介されている',
    },
    {
      id: 'handbook',
      kind: 'guideline',
      title: 'こどもを事故から守る！事故防止ハンドブック',
      publisher: 'こども家庭庁',
      year: '2026年3月',
      note: '令和8年3月版（見開き版）',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ea9d385-e75d-4c16-9f35-92c09d931ef4/bc3ca7bd/20260406_policies_child-safety-actions_handbook_07.pdf',
    },
    {
      id: 'aap2022',
      kind: 'guideline',
      title: 'Sleep-Related Infant Deaths: Updated 2022 Recommendations for Reducing Infant Deaths in the Sleep Environment',
      publisher: 'Moon RY, Carlin RF, Hand I. 米国小児科学会（AAP）, Pediatrics 150(1):e2022057990',
      year: '2022年',
      url: 'https://santacruzhealth.org/Portals/7/Pdfs/PublicHealth/FamilyHealth/AAP_SafeInfantSleepRecommendationa_Moon_2022.pdf',
      note: '論文のPDF（米国サンタクルーズ郡保健局の掲載）',
    },
  ],
  checked: '2026-12-01',
};
