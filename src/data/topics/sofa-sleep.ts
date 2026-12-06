import type { Topic } from '../types';

export const sofaSleep: Topic = {
  slug: 'sofa-sleep',
  order: 2,
  category: 'sleep',
  ages: ['infant'],
  title: 'ソファやひじ掛け椅子で赤ちゃんと寝てしまうのは特に危ない',
  description:
    'ソファやひじ掛け椅子での赤ちゃんの睡眠と、大人が赤ちゃんを抱いたまま寝てしまうことの危険を、米国小児科学会の2022年の勧告、米国の死亡の調査、英国の研究、こども家庭庁と東京都の資料でまとめた。授乳中に寝てしまいそうなときの対処も載せている。',
  summary:
    'ソファやひじ掛け椅子は、赤ちゃんの睡眠に特に危ない場所。大人が一緒に寝てしまう形が多い。授乳中に眠くなりそうなら、ソファは避ける。',
  verdict:
    '米国小児科学会（AAP）は2022年の勧告で、ソファやひじ掛け椅子は赤ちゃんにとって**極めて危ない**場所で、睡眠には決して使わないよう求めている[aap2022tr]。危険の大きさは**22〜67倍**とされる[aap2022tr]。ただ、このページの出典にある元の研究2つの数字は、どちらも大人と一緒にソファで寝た場合のもので、推定の幅も非常に大きい[tappin2005, blair1999]。米国の24州の調査では、睡眠に関連した乳児の死亡の**12.9%がソファ**で起きていた[rechtman2014]。こども家庭庁も、転落を防ぐためにソファで寝かせないよう勧めている[handbook]。授乳中に寝てしまいそうなときは、ソファより大人用ベッドのほうが危険は小さいとされる（それでも勧められてはいない）[aap2022tr]。',
  confidence: 'clear',
  keywords: [
    'ソファでの睡眠と抱っこ中の寝落ち',
    'ソファー',
    'ソファで寝る',
    'ソファで添い寝',
    'ひじ掛け椅子',
    '肘掛け椅子',
    'リクライニングチェア',
    'カウチ',
    'ラッコ抱き',
    'ラッコ寝',
    '胸の上で寝る',
    'お腹の上で寝る',
    '抱っこしたまま寝落ち',
    '寝落ち',
    '授乳中に寝てしまう',
    '夜間授乳',
    '添い寝',
    '乳幼児突然死症候群',
    'SIDS',
    '窒息',
  ],
  actions: [
    '赤ちゃんをソファやひじ掛け椅子で寝かせない。少しの間でも、ベビーベッドなど硬く平らな場所に仰向けで寝かせる[aap2022tr, handbook]',
    'ソファやひじ掛け椅子で授乳や抱っこをするときは、自分が起きていられるか特に気をつける。赤ちゃんをそのままソファやひじ掛け椅子で寝かせない[aap2022tr, nichd_env]',
    '夜の授乳で寝てしまうかもしれないなら、ソファよりは大人用ベッドのほうが危険は小さい（それでも勧められてはいない）。その場合は枕・シーツ・毛布など柔らかい物をどけ、目が覚めたらすぐ赤ちゃんを赤ちゃん用の寝床に戻す[aap2022tr, aap_parents]',
    '大人がソファに横になり、胸やおなかの上に赤ちゃんを乗せたまま寝ない。窒息だけでなく、力が抜けて落ちることもある[aap2022tr, tokyo_hiyari2018]',
    '帰省先や外出先でも、ソファを寝床の代わりにしない[rechtman2014, handbook]',
  ],
  stats: [
    {
      label: '米国24州で、睡眠に関連した乳児の死亡のうちソファで起きたもの',
      value: '1,024',
      unit: '件',
      note: '2004〜2012年の7,934件のうち12.9%',
      sources: ['rechtman2014'],
    },
    {
      label: 'ソファでの死亡のうち、生後0〜3か月の子の割合',
      value: '72.1',
      unit: '%',
      sources: ['rechtman2014'],
    },
    {
      label: 'ソファでの死亡のうち、ほかの人と同じ場所で寝ていた割合',
      value: '86.8',
      unit: '%',
      note: 'ソファ以外での死亡では66.2%',
      sources: ['rechtman2014'],
    },
    {
      label: 'ソファやひじ掛け椅子での睡眠の危険（研究による幅）',
      value: '22〜67',
      unit: '倍',
      note: '元の研究の数字は大人と一緒にソファで寝た場合のもので、推定の幅が大きい',
      sources: ['aap2022tr', 'tappin2005', 'blair1999'],
    },
  ],
  keyChart: {
    title: 'SIDSの危険の大きさ（英国の研究、別々に寝る場合を1とした倍率）',
    unit: '倍',
    bars: [
      { label: 'ソファで一緒に寝る', value: 18.3, highlight: true },
      { label: '親が飲酒（2単位超）して同じベッドで寝る', value: 18.3 },
      { label: '危険な条件なしに同じベッドで寝る', value: 1.1 },
    ],
    caption:
      '英国の2つの症例対照研究をまとめて分析したもの（オッズ比）。ほかの条件の影響を調整した値。同じベッドで寝る場合の1.1は、差があるとは言えない結果。',
    sources: ['blair2014'],
  },
  sections: [
    {
      id: 'why',
      heading: 'なぜソファが危ないのか',
      paragraphs: [
        'AAPは、ソファやひじ掛け椅子で寝ると、SIDS（乳幼児突然死症候群）に加えて、座面のクッションの間にはまり込んだり挟まったりする窒息や、一緒に寝ている人の体の下敷きになる窒息が起きうるとしている[aap2022tr]。',
        '米国の24州で2004〜2012年に睡眠に関連して亡くなった乳児7,934人を調べた研究では、ソファで亡くなった1,024人は、ほかの場所で亡くなった子と比べて、事故による窒息とされることが多く（調整オッズ比1.9）、ほかの人と同じ場所で寝ていたことが多く（2.4）、ふだんと違う場所で寝ていたことが多かった（6.5）[rechtman2014]。ソファでの死亡の72.1%は生後0〜3か月だった[rechtman2014]。研究者は、ソファは赤ちゃんにとって極めて危ない寝場所だと結論している[rechtman2014]。',
      ],
    },
    {
      id: 'numbers',
      heading: '「22〜67倍」はどこから来たか',
      paragraphs: [
        'AAPの2022年の技術報告は、ソファやひじ掛け椅子での睡眠で、SIDSを含む乳児の死亡の危険が22〜67倍になるとしている[aap2022tr]。このページの出典にある元の研究2つ（スコットランドとイングランド）の数字は、どちらも**大人と一緒にソファで寝た**場合のものだ[tappin2005, blair1999]。英国の研究は、親と同じ部屋で別々に寝た子と比べている[blair1999]。AAPの保護者向けのページも、ソファなどで「誰かと一緒に寝る」と危険が最大67倍になると書いている[aap_parents]。',
      ],
      findings: [
        {
          direction: 'supports',
          title: 'ソファで一緒に寝た場合のSIDSのオッズ比66.9（スコットランドの症例対照研究）',
          body: '危険の大きさの上の端にあたる数字だ。ただし95%信頼区間（推定の幅）は2.8〜1597と非常に広く、正確な倍率は分からない[tappin2005]。',
          sources: ['tappin2005'],
        },
        {
          direction: 'supports',
          title: 'ソファで一緒に寝た場合のSIDSのオッズ比48.99（英国の症例対照研究）',
          body: '親と同じ部屋で、同じ寝具では寝ていない子と比べた値だ。こちらも95%信頼区間は5.04〜475.60と広い[blair1999]。',
          sources: ['blair1999'],
        },
        {
          direction: 'supports',
          title: 'ソファで一緒に寝た場合のオッズ比18.3、危険な条件のないベッドでの添い寝は1.1（英国の2つの研究のまとめ）',
          body: 'ソファで一緒に寝る場合は18.3（95%信頼区間7.1〜47.4）で、2単位を超えて飲酒した親と同じベッドで寝る場合も18.3だった。飲酒・喫煙などの危険な条件がないベッドでの添い寝は、全体では差があるとは言えなかった（1.1）[blair2014]。',
          sources: ['blair2014'],
        },
      ],
    },
    {
      id: 'feeding',
      heading: '授乳・寝かしつけ中に寝てしまうとき',
      paragraphs: [
        'AAPは、授乳中に親が寝てしまうと意図せず一緒に寝ることになるとし、寝てしまうなら、ソファやひじ掛け椅子より大人用ベッドのほうが比較的危険は小さい（それでも勧めはしない）としている[aap2022tr]。そのため、ベッドには枕・シーツ・毛布など息をふさいだり、あたためすぎたりする物を置かず、目が覚めたらすぐ赤ちゃんを別の寝床に戻すよう勧めている[aap2022tr]。ある研究では、母親の25%が、夜にソファやひじ掛け椅子で授乳していて寝てしまったことがあると答えていた[aap2022tr]。',
        '米国の国立小児保健発達研究所（NICHD）は、ソファやひじ掛け椅子は、授乳やあやしている間に大人が寝てしまうと特に危ないとしている[nichd_env]。こども家庭庁のハンドブックは、転落を防ぐためにソファで寝かせないこと、寝かしつけで添い寝をして意図せず寝込まないよう、できるだけベビーベッドに寝かせることを勧めている[handbook]。',
        '東京都が首都圏の保護者3,000人に行った調査には、ソファで親が横になり、おなかの上に0歳の子を寝かせていたところ、親も寝てしまい、支えていた手の力が抜けて子どもがソファから落ちた例がある[tokyo_hiyari2018]。けがの程度などは分からない1件の例で、どれくらい起きるかを示すものではないが、抱いたまま寝てしまうと窒息のほかに落ちることも起きうることを示している。ソファからの転落は「転落（ベッド・ソファ・窓・ベランダ）」のページにまとめている。',
      ],
    },
    {
      id: 'claims',
      heading: 'よく聞く話は本当？',
      claims: [
        {
          text: 'ソファで寝るのは、ふつうの寝床の22〜67倍危ない',
          rating: 'partly',
          body: '22〜67倍はAAPの2022年の技術報告にある数字だ[aap2022tr]。ただ、このページの出典にある元の研究2つの数字は、どちらも大人と一緒にソファで寝た場合のもので、推定の幅も非常に大きい[tappin2005, blair1999]。ソファが極めて危ないことは確かだが、倍率の数字そのものは目安にとどまる。',
          sources: ['aap2022tr', 'tappin2005', 'blair1999'],
        },
        {
          text: '授乳中に眠くなったら、ベッドより起きやすいソファのほうが安心',
          rating: 'contradicted',
          body: 'AAPは逆に、寝てしまうならソファやひじ掛け椅子より大人用ベッドのほうが危険は小さいとしている（それでも勧めはしない）[aap2022tr]。英国の研究でも、ソファで一緒に寝る場合のオッズ比は18.3と高く、著者はソファで一緒に寝ることはベッドで一緒に寝ることの安全な代わりにはならないとしている[blair2014]。',
          sources: ['aap2022tr', 'blair2014'],
        },
        {
          text: '大人が抱っこしているなら、ソファでも安全',
          rating: 'partly',
          body: '危ないのは大人が寝てしまったときだ。AAPは、ソファやひじ掛け椅子で授乳や抱っこをするときは、起きていられるか特に注意するよう求めている[aap2022tr]。NICHDも、ソファやひじ掛け椅子で授乳やあやしている間に大人が寝てしまうと特に危ないとしている[nichd_env]。米国のソファでの死亡の86.8%は、ほかの人と同じ場所で寝ていた[rechtman2014]。',
          sources: ['aap2022tr', 'nichd_env', 'rechtman2014'],
        },
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '夜中の授乳で、どうしても眠くなる。どうすればいい？',
          a: 'AAPは、寝てしまうならソファやひじ掛け椅子より大人用ベッドのほうが比較的危険は小さい（それでも勧めはしない）とし、その場合はベッドから枕・シーツ・毛布など柔らかい物をどけ、目が覚めたらすぐ赤ちゃんを赤ちゃん用の寝床に戻すよう助言している[aap2022tr, aap_parents]。',
        },
        {
          q: '日中、ソファで少しだけ寝かせるのもだめ？',
          a: 'こども家庭庁は、転落を防ぐためにソファで寝かせないよう勧めている[handbook]。東京都の調査（保護者3,000人）では、居間でけがやヒヤリ・ハットを経験した720人のうち500人がソファでのことで、ほとんど（487人）が転落だった[tokyo_hiyari2018]。AAPは、ソファやひじ掛け椅子に赤ちゃんを寝かせないよう求めている[aap2022tr]。',
        },
        {
          q: '帰省先でベビーベッドがないときは？',
          a: '米国の調査では、ソファで亡くなった子は、ふだんと違う場所で寝ていたことが多かった[rechtman2014]。出かけ先でもソファは寝床にせず、硬く平らな場所に仰向けで寝かせる[handbook]。',
        },
        {
          q: 'ひじ掛け椅子やリクライニングチェアで抱っこしたまま寝るのは？',
          a: 'AAPは、ソファとひじ掛け椅子をどちらも赤ちゃんの睡眠に決して使わないよう求めている[aap2022tr]。NICHDは、ソファやひじ掛け椅子は授乳やあやしている間に大人が寝てしまうと特に危ないとしている[nichd_env]。リクライニングチェアを分けて扱った資料は、このページの出典にはない。',
        },
      ],
    },
    {
      id: 'limits',
      heading: 'この結論の限界',
      paragraphs: [
        '危険の大きさを示す研究は、亡くなった子と亡くならなかった子を後から比べた症例対照研究で、ソファで寝ていた例が少ないため推定の幅が非常に大きい[tappin2005, blair1999, blair2014]。米国の死亡の調査は24州のデータで、誰がソファで一緒に寝ていたかや、飲酒の有無は分からない[rechtman2014]。',
        '日本で、ソファで亡くなった乳児の数を示す公的な統計は、このページの出典にはない。数字はすべて米国と英国のものだ。このページの出典のうち日本の公的な資料は、ソファで寝かせないよう勧めるこども家庭庁のハンドブックと、乳幼児の寝ているときの危険を調べた東京都の調査だ[handbook, tokyo_hiyari2018]。',
      ],
    },
  ],
  sources: [
    {
      id: 'aap2022tr',
      kind: 'guideline',
      title:
        'Evidence Base for 2022 Updated Recommendations for a Safe Infant Sleeping Environment to Reduce the Risk of Sleep-Related Infant Deaths',
      publisher: 'Moon RY, et al. 米国小児科学会（AAP）. Pediatrics',
      year: '2022年',
      url: 'https://doi.org/10.1542/peds.2022-057991',
    },
    {
      id: 'aap_parents',
      kind: 'organization',
      title: 'How to Keep Your Sleeping Baby Safe: AAP Policy Explained',
      publisher: '米国小児科学会（AAP） HealthyChildren.org',
      url: 'https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx',
    },
    {
      id: 'rechtman2014',
      kind: 'research',
      title: 'Sofas and Infant Mortality',
      publisher: 'Rechtman LR, Colvin JD, Blair PS, Moon RY. Pediatrics',
      year: '2014年',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4210798/',
    },
    {
      id: 'tappin2005',
      kind: 'research',
      title: 'Bedsharing, roomsharing, and sudden infant death syndrome in Scotland: a case-control study',
      publisher: 'Tappin D, Ecob R, Brooke H. Journal of Pediatrics',
      year: '2005年',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16027691/',
    },
    {
      id: 'blair1999',
      kind: 'research',
      title:
        'Babies sleeping with parents: case-control study of factors influencing the risk of the sudden infant death syndrome',
      publisher: 'Blair PS, et al. BMJ',
      year: '1999年',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC28288/',
    },
    {
      id: 'blair2014',
      kind: 'research',
      title: 'Bed-Sharing in the Absence of Hazardous Circumstances: Is There a Risk of Sudden Infant Death Syndrome? An Analysis from Two Case-Control Studies Conducted in the UK',
      publisher: 'Blair PS, Sidebotham P, Pease A, Fleming PJ. PLoS One',
      year: '2014年',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4169572/',
    },
    {
      id: 'nichd_env',
      kind: 'official',
      title: 'Safe Sleep Environment',
      publisher: '米国国立小児保健発達研究所（NICHD） Safe to Sleep',
      url: 'https://safetosleep.nichd.nih.gov/safe-sleep/environment',
    },
    {
      id: 'handbook',
      kind: 'guideline',
      title: 'こどもを事故から守る！事故防止ハンドブック',
      publisher: 'こども家庭庁',
      year: '2026年3月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ea9d385-e75d-4c16-9f35-92c09d931ef4/bc3ca7bd/20260406_policies_child-safety-actions_handbook_07.pdf',
    },
    {
      id: 'tokyo_hiyari2018',
      kind: 'official',
      title: 'ヒヤリ・ハット調査「乳幼児の寝ているときの危険」調査報告書',
      publisher: '東京都生活文化局',
      year: '2018年10月',
      url: 'https://www.shouhiseikatu.metro.tokyo.lg.jp/anzen/hiyarihat/documents/houkokusyo-neteirutoki.pdf',
    },
  ],
  checked: '2026-12-06',
};
