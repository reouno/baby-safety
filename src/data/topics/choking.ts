import type { Topic } from '../types';

export const choking: Topic = {
  slug: 'choking',
  order: 4,
  title: 'ぶどうは4等分に、硬い豆やナッツは5歳以下に与えない',
  description:
    '乳幼児の食べ物による窒息と、ボタン電池・磁石・たばこなどの誤飲について、消費者庁・こども家庭庁の統計と推奨をまとめている。ぶどう・ミニトマトは4等分、硬い豆・ナッツは5歳以下に与えないのが公的な推奨だ。',
  summary:
    '丸い食べ物（ぶどう・ミニトマト）は4等分、硬い豆やナッツは5歳以下に与えない。ボタン電池と磁石は手の届かない所へ。',
  verdict:
    '食べ物による窒息で亡くなった5歳未満の子どもは、2018〜2022年の5年間で43人[caa644]。公的な推奨は、**丸い食べ物は4等分**[handbook]、**硬い豆・ナッツは5歳以下に食べさせない**[caa644]の2つだ。ボタン電池と磁石は飲み込むと短時間で消化管を傷つけるため、手の届かない所に置く[caa_battery, caa_magnet]。',
  confidence: 'clear',
  category: 'accident',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['食べ物の窒息・誤飲', 'のどに詰まる', '喉', 'つまる', '誤嚥', '誤飲', 'ボタン電池', '磁石', 'マグネット', 'ぶどう', 'ミニトマト', 'ナッツ', '豆', 'こんにゃくゼリー', 'たばこ', 'タバコ', '背部叩打法', '胸部突き上げ', '腹部突き上げ', 'きょうだい'],
  actions: [
    'ぶどう・ミニトマトなど丸くつるっとした食べ物は4等分し、皮をむく[handbook]',
    '硬い豆・ナッツ類は5歳以下には食べさせない。節分の豆まきは個包装で[caa644]',
    '食べるときは座らせて食べることに集中させる。泣いているときに食べさせない[caa644]',
    'ボタン電池を使う器具は、電池が取り出せないようカバーを固定する[handbook]',
    '磁石・吸水樹脂ボール・薬・洗剤は見えない所、届かない所へ[handbook]',
  ],
  stats: [
    {
      label: '食べ物による窒息で亡くなった5歳未満',
      value: '43',
      unit: '人',
      note: '2018〜2022年の5年間（人口動態統計）',
      sources: ['caa644'],
    },
    {
      label: 'ナッツを避ける年齢（消費者庁の推奨）',
      value: '5歳以下',
      note: '2017年の資料は「3歳頃まで」、2021年以降の資料は「5歳以下」',
      sources: ['caa2017', 'caa540', 'caa644'],
    },
    {
      label: '1歳の事故死のうち食物による窒息',
      value: '16.5',
      unit: '%',
      note: '109人中18人（2020〜2024年）',
      sources: ['cfa2025'],
    },
  ],
  sections: [
    {
      id: 'food',
      heading: '食べ物の形と食べ方',
      paragraphs: [
        '2010〜2014年の集計では、14歳以下の食品による窒息死103人のうち87人（84%）が6歳以下だった[caa2017]。件数で見ると6歳以下に集中している。',
        '消費者庁の2017年の資料は、硬い豆・ナッツ類を「3歳頃までは食べさせない」よう勧めていた[caa2017]。2021年以降の資料では「5歳以下の子どもには食べさせない」としている[caa540, caa644]。',
      ],
      bullets: [
        'ぶどう・ミニトマトは4等分、皮をむく[handbook]',
        '硬い豆・ナッツは5歳以下は避ける[caa644]',
        '姿勢よく座って、食べることに集中させる。泣いているときは食べさせない[caa644]。口に物を入れたまま走ったり笑ったりさせない[caa540]',
        '詰まったときは背中をたたく「背部叩打法」がある[caa644]',
      ],
    },
    {
      id: 'swallow',
      heading: '誤飲（ボタン電池・磁石・たばこ）',
      paragraphs: [
        'コイン型のリチウム電池は、飲み込むと短時間で食道などの粘膜を傷つけ、穴があいた例もある[caa_battery]。強力な磁石を複数飲み込むと腸どうしが引き寄せられ、癒着や穴があいた例が報告されている[caa_magnet]。',
        'たばこは吸い殻を飲み物の缶に入れると、ニコチンが溶け出した液を飲む危険がある。吸い殻は袋に密閉して捨てる[handbook]。',
        '誤飲の全国の年間件数について、このページの出典の公的資料は事例の紹介にとどまり、まとまった最新の数字は示されていない。',
      ],
    },
    {
      id: 'sleep',
      heading: '0歳は「寝る場所」の窒息が最多',
      paragraphs: [
        '0歳では、食べ物よりも寝ている間の窒息のほうが多く、2020〜2024年の0歳の事故死303人のうち109人がベッド内での窒息だった[cfa2025]。寝る環境の対策は「睡眠中の事故とSIDS」のページにまとめている。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: 'のどに詰まったとき、1歳未満と1歳以上で対処は違う？',
          a: '違う。1歳未満は「背部叩打法」と「胸部突き上げ法」を5回ずつ交互に、1歳以上はまず背部叩打法を行い、取れなければ「腹部突き上げ法」を行う[handbook]。周りの人に119番通報を頼みながらすぐに始め、意識がなくなったら心肺蘇生をする[handbook]。',
        },
        {
          q: 'ナッツや豆を細かく砕けば、食べさせてもいい？',
          a: '消費者庁は、かみ砕いた小さなかけらが気管に入ると肺炎や気管支炎を起こすことがあり、小さく切っても子どもが口に詰め込むことがあると注意している[caa644]。そのうえで、5歳以下には硬い豆・ナッツ類を食べさせないよう勧めている[caa644]。',
        },
        {
          q: 'ボタン電池や磁石を飲み込んだかもしれないときは？',
          a: '基本は吐かせずに、飲んだかもしれない物と同じ物を持って受診する[handbook]。苦しそうな呼吸、顔色が青白い、けいれんなどがあれば救急車を呼ぶ[handbook]。ボタン電池は短時間で消化管を傷つけるおそれがある[caa_battery]。',
        },
        {
          q: '上の子がいて、おもちゃや電池が気になる。',
          a: '消費者庁は、上の子がボタン電池を取り出して下の子の手の届く所に置いてしまうことがあるため、下の子が飲み込む危険を上の子にも教えておくよう勧めている[caa_battery]。電池が簡単に取り出せるおもちゃは選ばないことも挙げている[caa_battery]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'caa644',
      kind: 'official',
      title: 'Vol.644 硬い豆やナッツ類をはじめとする食品での窒息や誤嚥に注意!',
      publisher: '消費者庁',
      year: '2024年1月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240122/',
    },
    {
      id: 'caa540',
      kind: 'official',
      title: 'Vol.540 もうすぐ節分。硬い豆やナッツ類は5歳以下の子どもには食べさせないで!',
      publisher: '消費者庁',
      year: '2021年1月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20210128/',
      note: 'ページに配信日の記載はなく、年月はURLの日付（20210128）による。',
    },
    {
      id: 'caa2017',
      kind: 'official',
      title: '食品による子供の窒息事故に御注意ください！－６歳以下の子供の窒息死事故が多数発生しています－',
      publisher: '消費者庁',
      year: '2017年3月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/release/pdf/170315kouhyou_1.pdf',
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
      id: 'caa_battery',
      kind: 'official',
      title: 'Vol.547 ボタン電池誤飲を防ぐために! 電池を使う製品は子どもの手の届かないところに置きましょう。',
      publisher: '消費者庁',
      year: '2021年3月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20210318/',
    },
    {
      id: 'caa_magnet',
      kind: 'official',
      title: 'Vol.624 体の中で、くっつく「マグネットセット」、膨らむ「吸水樹脂ボール」の危険-誤飲事故防止のため販売規制へ',
      publisher: '消費者庁',
      year: '2023年4月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20230407/',
    },
    {
      id: 'cfa2025',
      kind: 'statistics',
      title: 'こどもの不慮の事故の発生傾向と事故防止に向けた取組等',
      publisher: 'こども家庭庁',
      year: '2025年12月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/c6a5ddd6-5812-4a90-ac0f-16eb5233f62d/a0ea4045/20260106councils-child-safety-actions-review-meetings-202502-02.pdf',
      note: 'こどもの事故防止に関する関係府省庁連絡会議 資料1-1（令和7年12月23日）。厚生労働省の人口動態調査を基にこども家庭庁が作成した集計。',
    },
  ],
  checked: '2026-12-01',
};
