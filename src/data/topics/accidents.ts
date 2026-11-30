import type { Topic } from '../types';

export const accidents: Topic = {
  slug: 'accidents',
  order: 2,
  title: '事故の全体像',
  description:
    '日本の0〜4歳の不慮の事故死を、人口動態統計にもとづき年齢別に整理。0歳は寝る場所での窒息、1〜4歳は交通事故・溺水・食べ物の窒息が中心で、どれも対策で防げるタイプです。',
  summary:
    '0歳の事故死は「寝る場所での窒息」が最多。1〜4歳は交通事故、お風呂、食べ物の窒息が中心。どれも対策で減らせる。',
  verdict:
    '0〜4歳の不慮の事故死は、2020〜2024年の5年間で563人[cfa2025]。**0歳は寝ている場所での窒息**が最も多く、**1〜4歳は交通事故**が最多です。1歳では浴槽での溺水と食べ物による窒息も多くなります[cfa2025]。事故死は長期的には減っていますが、1〜4歳では今も死因の2位です[cfa2025]。',
  confidence: 'clear',
  category: 'accident',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['不慮の事故', 'けが', '怪我', '死因', '転落', 'やけど', '火傷', '溺水', '交通事故', 'ベランダ', '窓'],
  actions: [
    '寝る場所は硬く平らに、顔の周りに物を置かない（詳しくは「睡眠中の事故とSIDS」）',
    '車ではどんなに近くてもチャイルドシートを正しく使う',
    'お風呂の水は使ったら抜く。入浴中は目を離さない',
    'ぶどうやミニトマトは4等分。硬い豆・ナッツは5歳以下に与えない[handbook]',
  ],
  stats: [
    { label: '0〜4歳の不慮の事故死（2020〜2024年の合計）', value: '563', unit: '人', sources: ['cfa2025'] },
    {
      label: '0歳の事故死のうち「ベッド内での窒息」',
      value: '36',
      unit: '%',
      note: '303人中109人（2020〜2024年）',
      sources: ['cfa2025'],
    },
    { label: '1〜4歳の死因の順位（2024年）', value: '2', unit: '位', note: '不慮の事故で49人', sources: ['cfa2025'] },
    {
      label: '0〜14歳の不慮の事故死（2024年）',
      value: '197',
      unit: '人',
      note: '0〜14歳の死亡2,647人の7.4%',
      sources: ['cfa2025'],
    },
  ],
  keyChart: {
    title: '0歳の不慮の事故死の内訳（2020〜2024年の合計303人）',
    unit: '人',
    bars: [
      { label: 'ベッド内での窒息', value: 109, highlight: true },
      { label: '胃の内容物の誤えんによる窒息', value: 71 },
      { label: '詳細不明の窒息', value: 28 },
      { label: 'その他の事故', value: 95 },
    ],
    caption: '「その他」は303人から上の3つを引いた数。',
    sources: ['cfa2025'],
  },
  sections: [
    {
      id: 'by-age',
      heading: '年齢で変わる、多い事故',
      paragraphs: [
        '事故の中身は年齢で大きく変わります。寝返りや移動ができない0歳は寝る環境での窒息、動き回れるようになる1歳からは交通事故、浴槽、食べ物が中心になり、4歳では建物からの転落も目立ちます[cfa2025]。',
      ],
      tables: [
        {
          caption: '年齢別の多い死因（2020〜2024年の合計）',
          head: ['年齢', '事故死', '多い原因'],
          rows: [
            ['0歳', '303人', 'ベッド内での窒息 109人（36.0%）、胃の内容物の誤えん 71人（23.4%）'],
            ['1歳', '109人', '交通事故 30人（27.5%）、食物による窒息 18人、浴槽での溺水 18人（各16.5%）'],
            ['2歳', '64人', '交通事故 20人（31.3%）、胃の内容物の誤えん 8人'],
            ['3歳', '49人', '交通事故 17人（34.7%）'],
            ['4歳', '38人', '交通事故 12人（31.6%）、建物等からの転落 8人（21.1%）'],
          ],
          sources: ['cfa2025'],
        },
      ],
    },
    {
      id: 'trend',
      heading: '長い目で見ると減っている',
      paragraphs: [
        '0〜14歳の不慮の事故死は2018年の287人から2022年の181人へ減りました[cfa2023]。2024年は197人でした[cfa2025]。ただし0歳と1〜4歳は、2020〜2022年はそれぞれ年50〜60人前後で横ばいでした[cfa2023]。',
      ],
      charts: [
        {
          title: '0〜14歳の不慮の事故死の推移',
          unit: '人',
          bars: [
            { label: '2018年', value: 287 },
            { label: '2019年', value: 259 },
            { label: '2020年', value: 217 },
            { label: '2021年', value: 208 },
            { label: '2022年', value: 181 },
            { label: '2024年', value: 197, highlight: true },
          ],
          caption: '2018〜2022年と2024年は別の資料。2023年は2024年の資料で「前年比−18人」とされており215人。',
          sources: ['cfa2023', 'cfa2025'],
        },
      ],
      tables: [
        {
          caption: '0歳と1〜4歳の不慮の事故死の推移',
          head: ['年', '0歳', '1〜4歳'],
          rows: [
            ['2018年', '64', '83'],
            ['2019年', '78', '72'],
            ['2020年', '58', '57'],
            ['2021年', '61', '50'],
            ['2022年', '60', '59'],
          ],
          sources: ['cfa2023'],
        },
      ],
    },
    {
      id: 'what-to-do',
      heading: '対策の考え方',
      paragraphs: [
        'こども家庭庁の事故防止ハンドブック（2026年3月）は、0〜6歳を対象に就寝時の窒息、食べ物、誤飲、溺水、転落、やけど、交通事故の具体策をまとめています[handbook]。転落については、ベランダに足場になる物を置かない、エアコンの室外機を手すりから60cm以上離す、窓に補助錠を付けることが挙げられています[handbook]。',
        '個別の対策は、このサイトの各トピックで数字と一緒にまとめています。',
      ],
    },
  ],
  sources: [
    {
      id: 'cfa2025',
      kind: 'statistics',
      title: 'こどもの不慮の事故の発生傾向と事故防止に向けた取組等（人口動態調査にもとづく集計）',
      publisher: 'こども家庭庁',
      year: '2025年12月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/c6a5ddd6-5812-4a90-ac0f-16eb5233f62d/a0ea4045/20260106councils-child-safety-actions-review-meetings-202502-02.pdf',
    },
    {
      id: 'cfa2023',
      kind: 'statistics',
      title: 'こどもの事故防止に関する関係府省庁連絡会議 資料（不慮の事故の推移）',
      publisher: 'こども家庭庁',
      year: '2024年3月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/b968efe0-f049-48d7-8a03-ccf03fd2ce09/dd7838b7/20230401_councils_child-safety-actions-review-meetings_202303_01.pdf',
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
