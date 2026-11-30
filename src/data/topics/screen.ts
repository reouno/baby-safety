import type { Topic } from '../types';

export const screen: Topic = {
  slug: 'screen-time',
  order: 8,
  title: 'スマホ・テレビと発達',
  description:
    '乳幼児のスクリーンタイムと言葉・発達の関係。WHOは2歳未満は推奨せず、2〜4歳は1日1時間以内。日本の大規模研究では1歳時の視聴時間が長いほど2歳・4歳での発達の遅れと関連していましたが、観察研究で因果は確定していません。',
  summary: '2歳までは控えめに。見せるなら短く、一緒に、内容を選ぶ。つけっぱなしのテレビは避ける。',
  verdict:
    'WHOは**2歳未満にはスクリーンを勧めず、2〜4歳は1日1時間以内**としています[who2019]。日本の約7,000組の調査では、1歳時の視聴時間が長いほど2歳・4歳で一部の発達の遅れが多く見られました[takahashi2023]。ただしこれは関連を見た研究で、原因とまでは言えません。量より**一緒に見る、内容を選ぶ**ほうがよいという結果もあります[madigan2020]。',
  confidence: 'likely',
  category: 'growth',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['スクリーンタイム', 'スマホ育児', 'テレビ', '動画', 'YouTube', 'ユーチューブ', 'タブレット', 'iPad', '言葉の遅れ', 'ゲーム', 'ビデオ通話', '知育アプリ', '英語の動画', 'きょうだい'],
  actions: [
    '2歳まではなるべく見せない[who2019]',
    '見せるときは時間を決め、できれば一緒に見て話しかける[madigan2020]',
    '誰も見ていないテレビは消す（背景のテレビは言葉の発達と負の関連）[madigan2020]',
    '食事や授乳のときは画面を消す[jps_note]',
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
          body: '2歳では粗大運動以外の4領域で、4歳ではコミュニケーションと問題解決で関連が残り、時間が長いほど関連が強くなりました。ただし観察研究で、保護者の自己申告にもとづきます。著者自身も因果関係は示せないと書いています。',
          sources: ['takahashi2023'],
        },
        {
          direction: 'mixed',
          title: '量は負、質と見方は正（42研究のメタ分析）',
          body: 'スクリーン時間（r＝−0.14）と背景のテレビ（r＝−0.19）は言葉の発達と負の相関でした。一方、教育番組（r＝＋0.13）、保護者と一緒に見ること（r＝＋0.16）、見始めが遅いこと（r＝＋0.17）は正の相関でした。効果の大きさは小〜中程度です。',
          sources: ['madigan2020'],
        },
      ],
    },
    {
      id: 'japan',
      heading: '日本の提言',
      paragraphs: [
        '日本小児科学会は2004年に、2歳以下の子どもにテレビ・ビデオを長時間見せない、授乳中や食事中はテレビを消す、子ども部屋にテレビを置かない、といった提言を出しています[jps_note]。日本小児科医会は、メディアに接する時間を1日2時間まで、ゲームは30分までを目安にしています[jps_note]。',
        'これらの提言はスマホやタブレットが普及する前のもので、学会の原文ではなく講演での紹介を出典にしています。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '英語の動画や知育アプリなら、長く見せてもいい？',
          a: '42研究のメタ分析では、教育的な番組は言葉の発達と正の関係でしたが、その大きさは大きくありませんでした[madigan2020]。WHOの目安は、テレビや動画を見る、ゲームをするといった座ったままの画面の時間についてのもので、2歳未満は勧めず、2〜4歳は1日1時間以内です[who2019]。英語の動画やアプリでどれだけ身につくかは「英語の動画・アプリ・かけ流しで英語は身につく？」で扱っています。',
        },
        {
          q: '祖父母とのビデオ通話も、スクリーンタイムに入る？',
          a: 'WHOの目安が対象にしているのは、テレビや動画を見る、ゲームをするといった座ったままの画面の時間で、ビデオ通話には触れていません[who2019]。WHOは、絵本の読み聞かせや歌など、大人と一緒にするやりとりを勧めています[who2019]。',
        },
        {
          q: '上の子が動画を見ている部屋に、下の子もいます。',
          a: '誰も見ていない背景のテレビも、言葉の発達と負の関係がありました[madigan2020]。下の子が同じ部屋にいるときは、見る時間を決めて、終わったら消すようにしましょう[madigan2020]。',
        },
        {
          q: '1歳までに、長い時間見せてしまっていました。',
          a: '日本の研究は関連を見たもので、見た時間が発達の遅れの原因だとまでは言えません[takahashi2023]。一緒に見て話しかけることや教育的な番組を選ぶことは言葉の発達と正の関係があったので、今日から見せ方を変えられます[madigan2020]。発達で気になることは、健診や保健師に相談してください。',
        },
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
      title: 'Screen time at age 1 year and communication and problem-solving developmental delay at 2 and 4 years（東北大学のプレスリリース）',
      publisher: 'Takahashi I, Obara T, et al. JAMA Pediatrics',
      year: '2023年',
      url: 'https://www.tohoku.ac.jp/en/press/lengthy_screen_time_associated_with_childhood_development_delays.html',
    },
    {
      id: 'madigan2020',
      kind: 'research',
      title: 'Associations Between Screen Use and Child Language Skills: A Systematic Review and Meta-analysis',
      publisher: 'Madigan S, et al. JAMA Pediatrics',
      year: '2020年',
      url: 'https://jamanetwork.com/journals/jamapediatrics/article-abstract/2762864',
    },
    {
      id: 'jps_note',
      kind: 'guideline',
      title: '子どもとメディアに関する提言の紹介（講演録）',
      publisher: 'ラジオNIKKEI 小児科診療UP-to-DATE（山縣然太朗）',
      year: '2018年',
      url: 'https://www.radionikkei.jp/uptodate/uptodate_pdf/uptodate-180718.pdf',
      note: '日本小児科学会（2004）・日本小児科医会（2004）の提言を紹介',
    },
  ],
  checked: '2026-11-30',
};
