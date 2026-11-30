import type { Topic } from '../types';

export const carseat: Topic = {
  slug: 'car-seat',
  order: 5,
  title: '車とチャイルドシート',
  description:
    'チャイルドシートの使用率と効果を警察庁・JAFの調査で確認。使っていないと致死率は約5.3倍。5歳で使用率が65.7%に下がり、正しく座れているのは58.7%にとどまります。',
  summary: 'チャイルドシートなしの致死率は約5.3倍。近所でも毎回、正しく締める。5歳でやめない。',
  verdict:
    '交通事故は1〜4歳の不慮の事故死で最も多い原因です[cfa2025]。チャイルドシートを使っていない子どもの致死率は、正しく使った場合の**約5.3倍**[npa]。使用率は全体で84.0%ですが**5歳では65.7%**に下がり、正しく座れていたのは58.7%でした[npa]。',
  confidence: 'clear',
  category: 'accident',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['チャイルドシート', 'ジュニアシート', 'ベビーシート', '車', '自動車', '交通事故', '抱っこで乗車', '後ろ向き', '新生児', '退院'],
  actions: [
    '近所への短い移動でも毎回使う[handbook]',
    'ベルトを締めて正しく座れているか毎回確認する（約4割が正しく座れていない）[npa]',
    '6歳未満は法律で義務。6歳以降も身長約150cmまではジュニアシートを[npa, handbook]',
    '車の中に子どもだけを残さない[handbook]',
  ],
  stats: [
    { label: 'チャイルドシート使用率（全体）', value: '84.0', unit: '%', note: '2026年の調査', sources: ['npa'] },
    { label: '5歳の使用率', value: '65.7', unit: '%', note: '年齢別で最も低い', sources: ['npa'] },
    { label: '正しく座れていた割合', value: '58.7', unit: '%', sources: ['npa'] },
    { label: '不使用の致死率（適正使用と比べて）', value: '約5.3', unit: '倍', sources: ['npa'] },
  ],
  keyChart: {
    title: '年齢別のチャイルドシート使用率（2026年）',
    unit: '%',
    bars: [
      { label: '1歳未満', value: 94.8, display: '94.8%' },
      { label: '1〜4歳', value: 86.9, display: '86.9%' },
      { label: '5歳', value: 65.7, display: '65.7%', highlight: true },
      { label: '全体', value: 84.0, display: '84.0%' },
    ],
    caption: '警察庁とJAFの合同調査。',
    sources: ['npa'],
  },
  sections: [
    {
      id: 'law',
      heading: '法律と推奨',
      paragraphs: [
        '道路交通法で、6歳未満の子どもを車に乗せるときはチャイルドシートの使用が義務です[npa]。こども家庭庁は、6歳を過ぎても身長がおよそ150cmになるまではジュニアシートなどを使うよう勧めています[handbook]。',
      ],
    },
    {
      id: 'misuse',
      heading: '「付けている」と「正しく使えている」は別',
      paragraphs: [
        '同じ調査で、チャイルドシートが車に正しく取り付けられていたのは77.6%、子どもが正しく座れていたのは58.7%でした[npa]。付いていても、正しく座れていなければ本来の効果は期待できません。',
        '警察庁は2025年に交通事故で死傷した6歳未満のチャイルドシート使用率を83.5%としています[npa]。致死率約5.3倍の数字は、警察庁のページのグラフにもとづく比較で、対象期間の詳細はグラフ内の記載によります。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '産院から退院するときの新生児も、チャイルドシートは必要？',
          a: '道路交通法の使用義務は6歳未満が対象で、生まれたばかりの赤ちゃんも含まれます[npa]。体格に合ったものを、取扱説明書どおりに座席へしっかり取り付けて使います[handbook]。',
        },
        {
          q: '泣いて嫌がるので、近所なら抱っこで乗せてもいい？',
          a: '使わなくてよいのは、病気のため使うことが適当でない場合など、法律と政令で定める「やむを得ない理由」があるときに限られます[npa]。こども家庭庁は、短い時間の乗車でも使うよう勧めています[handbook]。',
        },
        {
          q: '取り付け方が合っているか自信がありません。',
          a: '警察庁は、チャイルドシートは使い方を誤ると効果がなくなるとしています[npa]。取扱説明書をよく読み、座席にしっかり取り付けて、正しく使いましょう[handbook]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'npa',
      kind: 'statistics',
      title: 'チャイルドシートの使用効果と使用状況',
      publisher: '警察庁（JAFとの合同調査を含む）',
      year: '2026年',
      url: 'https://www.npa.go.jp/bureau/traffic/anzen/childseat.html',
    },
    {
      id: 'handbook',
      kind: 'guideline',
      title: 'こどもの事故防止ハンドブック',
      publisher: 'こども家庭庁',
      year: '2026年3月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0ea9d385-e75d-4c16-9f35-92c09d931ef4/bc3ca7bd/20260406_policies_child-safety-actions_handbook_07.pdf',
    },
    {
      id: 'cfa2025',
      kind: 'statistics',
      title: 'こどもの不慮の事故の発生傾向と事故防止に向けた取組等（人口動態調査にもとづく集計）',
      publisher: 'こども家庭庁',
      year: '2025年12月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/c6a5ddd6-5812-4a90-ac0f-16eb5233f62d/a0ea4045/20260106councils-child-safety-actions-review-meetings-202502-02.pdf',
    },
  ],
  checked: '2026-11-30',
};
