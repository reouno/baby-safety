import type { Topic } from '../types';

export const checkups: Topic = {
  slug: 'checkups',
  order: 9,
  title: '健診と発達の目安',
  description:
    '乳幼児健診の種類と受診率、発達の目安の考え方。1歳6か月児健診と3歳児健診は母子保健法で市町村に実施が義務づけられ、受診率は96%台。発達の月齢は目安で個人差があります。',
  summary: '健診はすべて受ける。発達の月齢は目安で幅がある。気になることは健診や保健師に相談する。',
  verdict:
    '1歳6か月児健診と3歳児健診は法律で市町村が実施するもので、受診率はどちらも**約96%**です[mhlw_r5, cfa_kenshin]。1か月児と5歳児の健診にも国の補助が始まり、5歳児健診では社会性の発達や言葉の遅れを確認します[cfa_kenshin, cfa_5y]。発達の月齢は**あくまで目安で個人差がある**と国のガイドも書いています[cfa_rinyu]。',
  confidence: 'clear',
  category: 'growth',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['乳幼児健診', '健康診査', '1歳6か月', '3歳児健診', '発達障害', '発達の遅れ', '寝返り', 'はいはい', 'ハイハイ', '歩く', '言葉', '母子手帳', '母子健康手帳', '修正月齢', '早産', '低出生体重', '引っ越し', '5歳児健診'],
  actions: [
    '自治体から届く健診の案内はすべて受ける[cfa_kenshin]',
    '気になることはメモしておき、健診で聞く',
    '月齢の目安と比べて不安なときは、健診を待たず保健センターの保健師に相談する',
  ],
  stats: [
    { label: '1歳6か月児健診の受診率', value: '96.9', unit: '%', note: '2023年度', sources: ['mhlw_r5'] },
    { label: '3歳児健診の受診率', value: '96.0', unit: '%', note: '2023年度', sources: ['mhlw_r5'] },
    { label: '3〜5か月児健診の受診率', value: '96.1', unit: '%', note: '2023年度', sources: ['mhlw_r5'] },
    {
      label: '4〜6歳の健診に公費を出していた市町村',
      value: '15',
      unit: '%',
      note: '2021年度の調査',
      sources: ['cfa_5y'],
    },
  ],
  sections: [
    {
      id: 'kinds',
      heading: '健診の種類',
      tables: [
        {
          caption: '主な乳幼児健診',
          head: ['時期', '位置づけ'],
          rows: [
            ['1か月', '国の補助（健康診査支援事業）'],
            ['3〜6か月・9〜11か月', '地方交付税で措置'],
            ['1歳6か月', '母子保健法で市町村に実施義務'],
            ['3歳', '母子保健法で市町村に実施義務'],
            ['5歳', '国の補助。社会性の発達や発達障害のスクリーニング'],
          ],
          sources: ['cfa_kenshin', 'cfa_5y'],
        },
      ],
    },
    {
      id: 'range',
      heading: '発達の目安には幅がある',
      paragraphs: [
        '「授乳・離乳の支援ガイド」は、子どもの発育や発達には個人差があり、月齢はあくまで目安だとしています[cfa_rinyu]。ほかの子と比べて早い・遅いだけで判断せず、心配なときは専門職に相談するのが近道です。',
        '発達障害の有病率など、日本全体の公的な数値は今回の確認では見つかりませんでした。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '早産で生まれました。発達の目安は、いつの月齢で見ればいい？',
          a: '小さく生まれた赤ちゃんは、出産予定日から数えた「修正月齢」で発育や発達を見るのが基本です[lbw_manual]。いつまで修正するかに決まった答えはありませんが、3歳ごろにはおおむね実際の年齢で評価されています[lbw_manual]。',
        },
        {
          q: '健診の日に行けなかったときや、引っ越したばかりのときは？',
          a: '健診は市町村が行うので、住所のある市区町村の母子保健の担当課に問い合わせてください[cfa_kenshin]。',
        },
        {
          q: '住んでいる自治体に5歳児健診がありません。',
          a: '4〜6歳の健診に公費を出していた市町村は、2021年度で15%でした[cfa_5y]。国は5歳児健診の費用の補助を始めていますが、行うかどうかは市町村ごとです[cfa_kenshin]。健診がなくても、気になることは保健センターやかかりつけ医に相談できます。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'mhlw_r5',
      kind: 'statistics',
      title: '令和5年度 地域保健・健康増進事業報告の概況',
      publisher: '厚生労働省',
      year: '2023年度',
      url: 'https://www.mhlw.go.jp/toukei/saikin/hw/c-hoken/23/dl/R05gaikyo.pdf',
    },
    {
      id: 'cfa_kenshin',
      kind: 'official',
      title: '乳幼児健康診査',
      publisher: 'こども家庭庁',
      url: 'https://www.cfa.go.jp/policies/boshihoken/nyuyojikenshin',
    },
    {
      id: 'cfa_5y',
      kind: 'official',
      title: '5歳児健診に関する資料（成育医療等分科会）',
      publisher: 'こども家庭庁',
      year: '2024年11月',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/0238af12-b583-4c09-9a67-0f2f7cb19c1c/1b5db65b/20241120_councils_shingikai_seiiku_iryou_0238af12_05.pdf',
    },
    {
      id: 'cfa_rinyu',
      kind: 'guideline',
      title: '授乳・離乳の支援ガイド（2019年改定版）',
      publisher: '厚生労働省（こども家庭庁掲載）',
      year: '2019年',
      url: 'https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/6790a829-15c7-49d3-9156-9e40e8d9c20c/b0946e59/20230401_policies_boshihoken_junyuu_01.pdf',
    },
    {
      id: 'lbw_manual',
      kind: 'guideline',
      title: '低出生体重児 保健指導マニュアル〜小さく生まれた赤ちゃんの地域支援〜',
      publisher: '厚生労働省 子ども・子育て支援推進調査研究事業（みずほ情報総研）',
      year: '2019年3月',
      url: 'https://www.mhlw.go.jp/content/11900000/000592914.pdf',
    },
  ],
  checked: '2026-11-30',
};
