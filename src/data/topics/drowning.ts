import type { Topic } from '../types';

export const drowning: Topic = {
  slug: 'drowning',
  order: 4,
  title: 'お風呂・水の事故',
  description:
    '乳幼児の溺水を消費者庁・こども家庭庁のデータで整理。0〜2歳はお風呂が最も多く、3歳以降は川や海が増えます。浴槽の水を抜く、目を離さない、浮き輪は救命具ではないことが基本です。',
  summary: '0〜2歳の溺水はお風呂が最多。使った後は水を抜き、入浴中は目を離さない。子どもは音を立てずに溺れる。',
  verdict:
    '溺水は0〜2歳では**家の浴槽**が最も多く、3歳以降は川や海などの自然の水辺が多くなります[cfa2023]。医療機関から寄せられた子どもの溺水100件のうち74件が家庭の入浴中でした[caa2021]。子どもは**声を上げずに静かに溺れる**ため、短い時間でも目を離さないことが基本です[handbook]。',
  confidence: 'clear',
  category: 'accident',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['溺れる', 'おぼれる', '溺水', '浴槽', '風呂', 'プール', '海', '川', '浮き輪', 'ライフジャケット', '残し湯', '首浮き輪', 'ビニールプール', 'きょうだい'],
  actions: [
    'お風呂の水は使い終わったら抜く[caa2021]',
    '子どもだけで浴室に入れないよう、ドアに鍵やベビーゲートを付ける[caa2021]',
    '大人が髪を洗う間は、子どもを浴槽から出しておく[caa2021]',
    '子ども用の浮き輪は救命具ではない。川や海ではライフジャケットを[caa2021, handbook]',
    '洗濯機やバケツに水をためておかない[caa2021]',
  ],
  stats: [
    {
      label: '1歳の事故死のうち浴槽での溺水',
      value: '18',
      unit: '人',
      note: '1歳の事故死109人の16.5%（2020〜2024年）',
      sources: ['cfa2025'],
    },
    {
      label: '子どもの溺水事例のうち家庭の入浴中',
      value: '74',
      unit: '件',
      note: '医療機関ネットワークの100件中（2021年5月まで）',
      sources: ['caa2021'],
    },
    {
      label: '溺水で亡くなった1〜4歳',
      value: '59',
      unit: '人',
      note: '2018〜2022年の合計。0歳は19人',
      sources: ['cfa2023'],
    },
  ],
  sections: [
    {
      id: 'where',
      heading: '年齢で変わる「溺れる場所」',
      paragraphs: [
        '2018〜2022年の集計では、0〜2歳は浴槽での溺水が最も多く、3歳と5〜14歳では川や海などの自然の水辺が最多でした[cfa2023]。2020〜2024年の5〜9歳では、浴槽22人に対し自然の水辺36人です[cfa2025]。',
        '溺水による子どもの死亡は、この期間に年60人から37人へ減っています[cfa2023]。',
      ],
    },
    {
      id: 'how',
      heading: 'なぜ気づけないのか',
      paragraphs: [
        'こども家庭庁のハンドブックは、子どもは音を立てずに静かに溺れること、膝くらいの深さでも流されることを注意点に挙げています[handbook]。消費者庁が入浴後に浴槽の水を抜くよう勧めているのも、水が残っていること自体がリスクになるためです[caa2021]。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '首浮き輪や浴槽用の浮き輪をつけていれば、少し離れても大丈夫？',
          a: '大丈夫ではありません。首に浮き輪をつけて浴槽に浮かべ、5分ほど離れた間に沈んでいた例や、浴槽用の浮き輪で回転して顔が水に入った例が報告されています[caa2021]。浮き輪は救命具ではないので、使うときも目を離さないようにします[caa2021, handbook]。',
        },
        {
          q: '上の子と一緒にお風呂に入れているときは？',
          a: '年上の子と一緒に入浴していたときにも溺水事故が起きています。子どもだけで入浴させず、必ず大人が付き添いましょう[caa2021]。',
        },
        {
          q: 'ビニールプールやバケツなど、浅い水なら安心？',
          a: '鼻と口を覆う深さがあれば少しの水でも溺れることがあり、報告の中で最も浅かったのは約10cmでした[caa2021]。水深の浅いプールでも溺れることがあるので、必ず大人が付き添います[handbook]。',
        },
        {
          q: '溺れかけたけれど、泣いて元気そうです。受診は必要？',
          a: '反応がなければ119番に通報し、無理に水を吐かせないでください[caa2021]。意識がある場合に受診が必要かどうかの目安は、確認した資料には明確に書かれていません[caa2021]。迷ったら#8000に相談してください[handbook]。',
        },
        {
          q: '5歳を過ぎたら、お風呂はもう心配ない？',
          a: '浴槽での溺水は5歳以上でも多く起きています[caa2021]。5歳以上では、川や海などの自然の水辺での事故も多くなります[caa2021, cfa2025]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'caa2021',
      kind: 'official',
      title: '子どもの溺水事故に注意！',
      publisher: '消費者庁',
      year: '2021年7月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_052/assets/caution_052_210707_0001.pdf',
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
      id: 'cfa2023',
      kind: 'statistics',
      title: 'こどもの事故防止に関する関係府省庁連絡会議 資料（不慮の事故の推移）',
      publisher: 'こども家庭庁',
      year: '2024年3月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/b968efe0-f049-48d7-8a03-ccf03fd2ce09/dd7838b7/20230401_councils_child-safety-actions-review-meetings_202303_01.pdf',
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
