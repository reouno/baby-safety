import type { Topic } from '../types';

export const choking: Topic = {
  slug: 'choking',
  order: 3,
  title: '食べ物の窒息・誤飲',
  description:
    '乳幼児の食べ物による窒息と、ボタン電池・磁石・たばこなどの誤飲について、消費者庁・こども家庭庁の統計と推奨をまとめています。ぶどう・ミニトマトは4等分、硬い豆・ナッツは5歳以下に与えないのが公的な推奨です。',
  summary:
    '丸い食べ物（ぶどう・ミニトマト）は4等分、硬い豆やナッツは5歳以下に与えない。ボタン電池と磁石は手の届かない所へ。',
  verdict:
    '食べ物による窒息で亡くなった5歳未満の子どもは、2018〜2022年の5年間で43人[caa644]。公的な推奨は、**丸い食べ物は4等分**[handbook]、**硬い豆・ナッツは5歳以下に食べさせない**[caa644]の2つです。ボタン電池と磁石は飲み込むと短時間で消化管を傷つけるため、手の届かない所に置きます[caa_battery, caa_magnet]。',
  confidence: 'clear',
  category: 'accident',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['のどに詰まる', '喉', 'つまる', '誤嚥', '誤飲', 'ボタン電池', '磁石', 'マグネット', 'ぶどう', 'ミニトマト', 'ナッツ', '豆', 'こんにゃくゼリー', 'たばこ', 'タバコ', '背部叩打法', '胸部突き上げ', '腹部突き上げ', 'きょうだい'],
  actions: [
    'ぶどう・ミニトマトなど丸くつるっとした食べ物は4等分し、皮をむく[handbook]',
    '硬い豆・ナッツ類は5歳以下には食べさせない。節分の豆まきは個包装で[caa644]',
    '食べるときは座らせて食べることに集中させる。泣いているときに食べさせない[caa644]',
    'リモコンなどの電池ぶたは外れないよう固定する[handbook]',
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
      note: '2017年の「3歳頃まで」から2021年に引き上げ',
      sources: ['caa644', 'caa2017'],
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
        '2010〜2014年の集計では、14歳以下の食品による窒息死103人のうち87人（84%）が6歳以下でした[caa2017]。件数で見ると6歳以下に集中しています。',
        '消費者庁は2017年の時点では「3歳頃まで」ナッツを避けるよう勧めていましたが、2021年に「5歳以下には食べさせない」へ強めました[caa2017, caa644]。',
      ],
      bullets: [
        'ぶどう・ミニトマトは4等分、皮をむく[handbook]',
        '硬い豆・ナッツは5歳以下は避ける[caa644]',
        '姿勢よく座って、食べることに集中させる。遊びながら、走りながら、泣きながらは食べさせない[caa644]',
        '詰まったときは背中を強くたたく「背部叩打法」がある[caa644]',
      ],
    },
    {
      id: 'swallow',
      heading: '誤飲（ボタン電池・磁石・たばこ）',
      paragraphs: [
        'コイン形のリチウム電池は、飲み込むと短時間で食道などの粘膜を傷つけ、穴があいた例もあります[caa_battery]。強力な磁石を複数飲み込むと腸どうしが引き寄せられ、癒着や穴があいた例が報告されています[caa_magnet]。',
        'たばこは吸い殻を飲み物の缶に入れると、ニコチンが溶け出した液を飲む危険があります。吸い殻は袋に密閉して捨てます[handbook]。',
        '誤飲の全国の年間件数は、今回確認できた公的資料では事例の紹介にとどまり、まとまった最新の数字は見つかりませんでした。',
      ],
    },
    {
      id: 'sleep',
      heading: '0歳は「寝る場所」の窒息が最多',
      paragraphs: [
        '0歳では、食べ物よりも寝ている間の窒息のほうが多く、2020〜2024年の0歳の事故死303人のうち109人がベッド内での窒息でした[cfa2025]。寝る環境の対策は「睡眠中の事故とSIDS」のページにまとめています。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: 'のどに詰まったとき、1歳未満と1歳以上で対処は違う？',
          a: '違います。1歳未満は「背部叩打法」と「胸部突き上げ法」を5回ずつ交互に、1歳以上はまず背部叩打法を行い、取れなければ「腹部突き上げ法」を行います[handbook]。周りの人に119番通報を頼みながらすぐに始め、意識がなくなったら心肺蘇生をします[handbook]。',
        },
        {
          q: 'ナッツや豆を細かく砕けば、食べさせてもいい？',
          a: '消費者庁は、かみ砕いた小さなかけらが気管に入ると肺炎や気管支炎を起こすことがあり、小さく切っても子どもが口に詰め込むことがあると注意しています[caa644]。そのうえで、5歳以下には硬い豆・ナッツ類を食べさせないよう勧めています[caa644]。',
        },
        {
          q: 'ボタン電池や磁石を飲み込んだかもしれないときは？',
          a: '基本は吐かせずに、飲んだかもしれない物と同じ物を持って受診します[handbook]。苦しそうな呼吸、顔色が青白い、けいれんなどがあれば救急車を呼びます[handbook]。ボタン電池は短時間で消化管を傷つけるおそれがあり、早めの対応が大切です[caa_battery]。',
        },
        {
          q: '上の子がいて、おもちゃや電池が気になります。',
          a: '消費者庁は、上の子がボタン電池を取り出して下の子の手の届く所に置いてしまうことがあるため、下の子が飲み込む危険を上の子にも教えておくよう勧めています[caa_battery]。電池が簡単に取り出せるおもちゃは選ばないことも挙げています[caa_battery]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'caa644',
      kind: 'official',
      title: '子ども安全メール Vol.644（節分の豆・ナッツ類による窒息）',
      publisher: '消費者庁',
      year: '2024年1月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240122/',
    },
    {
      id: 'caa2017',
      kind: 'statistics',
      title: '食品による子どもの窒息・誤嚥事故に注意！',
      publisher: '消費者庁',
      year: '2017年3月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/release/pdf/170315kouhyou_1.pdf',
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
      id: 'caa_battery',
      kind: 'official',
      title: '子ども安全メール（ボタン電池の誤飲）',
      publisher: '消費者庁',
      year: '2021年3月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20210318/',
    },
    {
      id: 'caa_magnet',
      kind: 'official',
      title: '子ども安全メール（磁石・吸水樹脂ボールの誤飲）',
      publisher: '消費者庁',
      year: '2023年4月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20230407/',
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
