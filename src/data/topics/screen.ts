import type { Topic } from '../types';

export const screen: Topic = {
  slug: 'screen-time',
  order: 38,
  title: 'スマホ・テレビは2歳までは控えめに、見せるなら一緒に',
  description:
    '乳幼児のスクリーンタイムと言葉・発達の関係。WHOは2歳未満は推奨せず、2〜4歳は1日1時間以内。日本の大規模研究では1歳時の視聴時間が長いほど2歳・4歳での発達の遅れと関連していたが、観察研究で因果は確定していない。',
  summary: '2歳までは控えめに。見せるなら短く、一緒に、内容を選ぶ。つけっぱなしのテレビは避ける。',
  verdict:
    'WHOは**2歳未満にはスクリーンを勧めず、2〜4歳は1日1時間以内**としている[who2019]。日本の約7,000組の調査では、1歳時の視聴時間が長いほど2歳・4歳で一部の発達の遅れが多く見られた[takahashi2023]。ただしこれは関連を見た研究で、原因とまでは言えない。量より**一緒に見る、内容を選ぶ**ほうがよいという結果もある[madigan2020]。',
  confidence: 'likely',
  category: 'growth',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['スマホ・テレビと発達', 'スクリーンタイム', 'スマホ育児', 'テレビ', '動画', 'YouTube', 'ユーチューブ', 'タブレット', 'iPad', '言葉の遅れ', 'ゲーム', 'ビデオ通話', '知育アプリ', '英語の動画', 'きょうだい'],
  actions: [
    '2歳になるまでは、なるべく見せない[who2019]',
    '見せるときは、できれば一緒に見る[madigan2020]。見る時間などのルールを家族で決める[jps_note]',
    '誰も見ていないテレビは消す（背景のテレビは言葉の発達と負の関連）[madigan2020, jps_note]',
    '食事や授乳のときは画面をつけない[jps_note]',
  ],
  stats: [
    { label: 'WHOの目安：2歳未満', value: '推奨しない', sources: ['who2019'] },
    { label: 'WHOの目安：2〜4歳', value: '1時間以内', unit: '／日', note: '少ないほどよい', sources: ['who2019'] },
    {
      label: '日本の研究の対象（東北メディカル・メガバンク）',
      value: '7,097',
      unit: '組',
      note: '1歳時の視聴時間と2歳・4歳の発達',
      sources: ['takahashi2023'],
    },
  ],
  keyChart: {
    title: '1歳時の1日のスクリーン時間の分布（日本の研究）',
    unit: '%',
    bars: [
      { label: '1時間未満', value: 48.5, display: '48.5%' },
      { label: '1〜2時間', value: 29.5, display: '29.5%' },
      { label: '2〜4時間', value: 17.9, display: '17.9%' },
      { label: '4時間以上', value: 4.1, display: '4.1%' },
    ],
    caption: '保護者の回答による。',
    sources: ['takahashi2023'],
  },
  sections: [
    {
      id: 'research',
      heading: '研究の結果',
      findings: [
        {
          direction: 'supports',
          title: '1歳時の視聴が長いほど、2歳・4歳で一部の遅れが多い（日本）',
          body: '2歳では粗大運動以外の4領域で、4歳ではコミュニケーションと問題解決で関連が残り、時間が長いほど関連が強くなった。ただし観察研究で、視聴時間は保護者の回答による。著者は、示したのは関連で因果ではないとしている。また、この差が本当に「遅れ」と言えるかは議論があり、画面の時間を制限すべきだと単純に言うものではない、とも述べている。',
          sources: ['takahashi2023', 'tohoku2023'],
        },
        {
          direction: 'mixed',
          title: '量は負、質と見方は正（42研究のメタ分析）',
          body: '12歳以下の子どもを対象にした42研究（横断研究24、縦断研究17）をまとめた分析だ。スクリーン時間（r＝−0.14）と背景のテレビ（r＝−0.19）は言葉の発達と負の相関だった。一方、教育番組（r＝＋0.13）、保護者と一緒に見ること（r＝＋0.16）、見始めが遅いこと（r＝＋0.17）は正の相関だった。効果の大きさは小〜中程度だ。',
          sources: ['madigan2020'],
        },
        {
          direction: 'mixed',
          title: '2歳の視聴と4歳の発達、外遊びが一部を和らげる（日本・浜松、885人）',
          body: '浜松の出生コホートの885人で、2歳時に1日1時間を超えて見ていた子は、4歳でコミュニケーションと身の回りのこと（日常生活スキル）の得点が低かった。社会性では統計的な差がなかった。身の回りのことへの関連のうち18%は、外遊びの頻度を通したものだった。観察研究（出生コホート）だ。',
          sources: ['sugiyama2023'],
        },
      ],
    },
    {
      id: 'japan',
      heading: '日本の提言',
      paragraphs: [
        '日本小児科学会は、2歳以下の子どもにテレビ・ビデオを長時間見せない、テレビはつけっぱなしにせず見たら消す、授乳中や食事中はテレビをつけない、子ども部屋にテレビを置かない、といった提言を出している[jps_note]。日本小児科医会は、メディアに接する時間を1日2時間まで、テレビゲームは30分までを目安にしている[jps_note]。いずれも2004年の提言だ[jps_note]。',
      ],
    },
    {
      id: 'overseas',
      heading: '海外の目安：時間か、中身か',
      paragraphs: [
        'WHOは2019年の指針で、1歳までは画面の時間を勧めず、2〜4歳は1日1時間以内で、少ないほどよいとしている[who2019]。座って過ごす時間には、大人と一緒に絵本を読んだりお話をしたりすることを勧めている[who2019]。',
        '米国小児科学会は2026年1月に、子どもとデジタルメディアについての新しい方針を出し、これまでのメディアについての方針を置き換えた[aap2026news]。保護者向けの解説では、単純な時間の上限から一歩進んで、内容の質、使う状況、会話に目を向けるとしている[aap2026]。18か月未満の乳児は、現実の人とのやりとりから最もよく学ぶともしている[aap2026]。ただし同じ解説も、0〜5歳では1日に何時間見るかで結果が変わるとしていて、乳児が1人で長く見ることは言葉や社会性に影響しうるとしている[aap2026]。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '英語の動画や知育アプリなら、長く見せてもいい？',
          a: '42研究のメタ分析では、教育的な番組は言葉の発達と正の関係だったが、その大きさは大きくなかった[madigan2020]。WHOは1歳未満には画面の時間を勧めていない。1歳以上の目安は、テレビや動画を見る、ゲームをするといった座ったままの画面の時間についてのもので、1歳は勧めず、2〜4歳は1日1時間以内だ[who2019]。英語の動画やアプリでどれだけ身につくかは「英語の動画・アプリ・かけ流しで英語は身につく？」で扱っている。',
        },
        {
          q: '祖父母とのビデオ通話も、スクリーンタイムに入る？',
          a: '1歳以上についてのWHOの目安は、テレビや動画を見る、ゲームをするといった座ったままの画面の時間を対象にしていて、ビデオ通話には触れていない[who2019]。WHOは、絵本の読み聞かせや歌など、大人と一緒にするやりとりを勧めている[who2019]。',
        },
        {
          q: '上の子が動画を見ている部屋に、下の子もいる。',
          a: '誰も見ていない背景のテレビも、言葉の発達と負の関係があった[madigan2020]。日本小児科学会の2004年の提言も、テレビはつけっぱなしにせず、見たら消すよう呼びかけている[jps_note]。',
        },
        {
          q: '1歳までに、長い時間見せてしまっていた。',
          a: '日本の研究は関連を見たもので、見た時間が発達の遅れの原因だとまでは言えない[takahashi2023]。一緒に見て話しかけることや教育的な番組を選ぶことは言葉の発達と正の関係があったので、今日から見せ方を変えられる[madigan2020]。',
        },
      ],
    },
    {
      id: 'limits',
      heading: 'この結論の限界',
      bullets: [
        '日本の2つの研究はどちらも観察研究で、画面の時間が発達の差の原因かどうかは分からない。東北の研究の著者も、示したのは関連で因果ではないとしている[takahashi2023, tohoku2023, sugiyama2023]',
        '東北の研究では、教育的な内容とそれ以外の画面の時間を分けて調べていない[takahashi2023]',
        '42研究のメタ分析も観察研究（横断研究24、縦断研究17）で、12歳以下の子どもを広く含む[madigan2020]',
        'WHOの目安はビデオ通話に触れていない[who2019]。ビデオ通話や知育アプリが、テレビや動画と同じように関係するのかは、ここで取り上げた研究では分からない',
      ],
    },
  ],
  sources: [
    {
      id: 'who2019',
      kind: 'guideline',
      title: 'To grow up healthy, children need to sit less and play more',
      publisher: 'WHO（世界保健機関）',
      year: '2019年',
      url: 'https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more',
    },
    {
      id: 'takahashi2023',
      kind: 'research',
      title: 'Screen Time at Age 1 Year and Communication and Problem-Solving Developmental Delay at 2 and 4 Years',
      publisher: 'Takahashi I, Obara T, Ishikuro M, et al. JAMA Pediatrics 177(10):1039–1046',
      year: '2023年',
      url: 'https://jamanetwork.com/journals/jamapediatrics/fullarticle/2808593',
    },
    {
      id: 'tohoku2023',
      kind: 'organization',
      title: 'Lengthy Screen Time Associated with Childhood Development Delays',
      publisher: '東北大学（Takahashi I, et al. JAMA Pediatrics 2023 の紹介）',
      year: '2023年8月30日',
      url: 'https://www.tohoku.ac.jp/en/press/lengthy_screen_time_associated_with_childhood_development_delays.html',
    },
    {
      id: 'sugiyama2023',
      kind: 'research',
      title: 'Outdoor Play as a Mitigating Factor in the Association Between Screen Time for Young Children and Neurodevelopmental Outcomes',
      publisher: 'Sugiyama M, Tsuchiya KJ, Okubo Y, et al. JAMA Pediatrics 177(3):303–310',
      year: '2023年',
      url: 'https://jamanetwork.com/journals/jamapediatrics/fullarticle/2800738',
    },
    {
      id: 'madigan2020',
      kind: 'research',
      title: 'Associations Between Screen Use and Child Language Skills: A Systematic Review and Meta-analysis',
      publisher: 'Madigan S, McArthur BA, Anhorn C, Eirich R, Christakis DA. JAMA Pediatrics 174(7):665–675',
      year: '2020年',
      url: 'https://jamanetwork.com/journals/jamapediatrics/article-abstract/2762864',
    },
    {
      id: 'jps_note',
      kind: 'organization',
      title: '子どもの生活とメディアの影響',
      publisher: 'ラジオNIKKEI 小児科診療UP-to-DATE（山梨大学大学院 社会医学 教授 山縣然太朗）',
      year: '2018年7月18日放送',
      url: 'https://www.radionikkei.jp/uptodate/uptodate_pdf/uptodate-180718.pdf',
      note: '日本小児科学会（2004）・日本小児科医会（2004）の提言を紹介',
    },
    {
      id: 'aap2026news',
      kind: 'organization',
      title: 'American Academy of Pediatrics Calls for Creating a Child-Friendly Digital World',
      publisher: '米国小児科学会（AAP）',
      year: '2026年1月20日',
      url: 'https://www.aap.org/en/news-room/news-releases/aap/2026/american-academy-of-pediatrics-calls-for-creating-a-child-friendly-digital-world/',
      note: '方針「Digital Ecosystems, Children, and Adolescents」（Pediatrics 2026年2月号）の発表',
    },
    {
      id: 'aap2026',
      kind: 'organization',
      title: 'Helping Kids Thrive in a Digital World: AAP Policy Explained',
      publisher: 'Munzer T. 米国小児科学会（AAP） Council on Communications and Media（healthychildren.org）',
      year: '2026年6月3日更新',
      url: 'https://www.healthychildren.org/English/family-life/Media/Pages/helping-kids-thrive-in-a-digital-world-aap-policy-explained.aspx',
    },
  ],
  checked: '2026-12-01',
};
