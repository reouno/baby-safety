import type { Topic } from '../types';

export const checkups: Topic = {
  slug: 'checkups',
  order: 44,
  title: '健診はすべて受け、発達が気になれば相談窓口へ',
  description:
    '乳幼児健診の種類と受診率、発達の目安の考え方。1歳6か月児健診と3歳児健診は母子保健法で市町村に実施が義務づけられ、受診率は96%台。発育や発達には個人差があり、気になることは保健センターなどで相談できる。',
  summary: '健診はすべて受ける。発育や発達には個人差がある。発達障害かどうかの判断が難しいときなどは、保健センターや子育て相談窓口で相談できる。',
  verdict:
    '1歳6か月児健診と3歳児健診は法律で市町村が実施するもので[cfa_kenshin]、受診率はどちらも**96%台**だ[mhlw_r6]。1か月児と5歳児の健診にも国の補助があり、5歳児健診では社会性の発達や言葉の遅れを確認する[cfa_kenshin, cfa_5y]。国の授乳・離乳の支援ガイドは、子どもの**発育や発達には個人差がある**としている[cfa_rinyu]。発達障害かどうかの判断が難しいときなどは、保健センターや子育て相談窓口で相談できる[hattatsu_consult]。',
  confidence: 'clear',
  category: 'growth',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['健診と発達の目安', '乳幼児健診', '健康診査', '1歳6か月', '3歳児健診', '発達障害', '発達の遅れ', '寝返り', 'はいはい', 'ハイハイ', '歩く', '言葉', '母子手帳', '母子健康手帳', '修正月齢', '早産', '低出生体重', '引っ越し', '5歳児健診'],
  actions: [
    '自治体から届く健診の案内はすべて受ける[cfa_kenshin]',
    '発達障害かどうかの判断が難しいときなどは、保健センターや子育て相談窓口で相談できる[hattatsu_consult]',
  ],
  stats: [
    { label: '1歳6か月児健診の受診率', value: '96.8', unit: '%', note: '2024年度', sources: ['mhlw_r6'] },
    { label: '3歳児健診の受診率', value: '96.4', unit: '%', note: '2024年度', sources: ['mhlw_r6'] },
    { label: '3〜5か月児健診の受診率', value: '95.9', unit: '%', note: '2024年度', sources: ['mhlw_r6'] },
    {
      label: '4〜6歳の健診に公費を出していた自治体',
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
        '国の「授乳・離乳の支援ガイド」は、からだの大きさや発育には個人差があり、一人ひとり特有のパターンを描きながら大きくなっていくとしている[cfa_rinyu]。離乳を始める時期についても、子どもの発育や発達には個人差があるので、月齢はあくまでも目安だとしている[cfa_rinyu]。',
        '発達障害かどうかの判断が難しいときや、親が子どもの状態を受け止めきれないときは、保健センターや子育て相談窓口で相談できる[hattatsu_consult]。発達障害がどのくらいの子にあるかは「発達障害の原因は育て方？」で扱っている。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '早産で生まれた。発達の目安は、いつの月齢で見ればいい？',
          a: '小さく生まれた赤ちゃんは、乳児期から幼児期前半にかけて、出産予定日から数えた「修正月齢」で発達を評価する[lbw_manual]。いつまで修正するかに決まった答えはないが、3歳ごろにはおおむね実際の年齢で評価されている[lbw_manual]。',
        },
        {
          q: '健診の日に行けなかったときや、引っ越したばかりのときは？',
          a: '健診は市町村が行うので、住所のある市区町村の母子保健の担当課に問い合わせる[cfa_kenshin]。',
        },
        {
          q: '住んでいる自治体に5歳児健診がない。',
          a: '4〜6歳の健診に公費を出していた自治体は、2021年度で15%だった[cfa_5y]。国は5歳児健診の費用を補助しているが、法律で市町村に実施が義務づけられているのは1歳6か月児と3歳児の健診で、そのほかは市町村が必要に応じて行う[cfa_kenshin]。健診がなくても、発達障害かどうかの判断が難しいときなどは、保健センターや子育て相談窓口で相談できる[hattatsu_consult]。',
        },
      ],
    },
    {
      id: 'limits',
      heading: 'この結論の限界',
      bullets: [
        '受診率は、健康診査の対象者のうち一般健康診査を受けた実人数の割合で、計数が不詳の市区町村を除いた全国の値だ[mhlw_r6]。市区町村ごとの差はこの数字からは分からない。',
        '4〜6歳の健診に公費を出していた自治体の15%は2021年度の調査で、国が1か月児・5歳児の健診に補助をしている現在の実施状況は表していない[cfa_5y, cfa_kenshin]。',
        '「月齢はあくまでも目安」という国のガイドの記述は、離乳を始める時期についてのものだ[cfa_rinyu]。首すわり・はいはい・歩き始めなど、個々の運動発達の月齢の目安は、このページでは扱っていない。',
      ],
    },
  ],
  sources: [
    {
      id: 'mhlw_r6',
      kind: 'statistics',
      title: '令和６(2024)年度地域保健・健康増進事業報告の概況',
      publisher: '厚生労働省',
      year: '2024年度',
      url: 'https://www.mhlw.go.jp/toukei/saikin/hw/c-hoken/24/dl/R06gaikyo.pdf',
    },
    {
      id: 'cfa_kenshin',
      kind: 'official',
      title: '乳幼児健診に関する取組み',
      publisher: 'こども家庭庁',
      url: 'https://www.cfa.go.jp/policies/boshihoken/nyuyojikenshin',
    },
    {
      id: 'cfa_5y',
      kind: 'official',
      title: '乳幼児健診について（第４回こども家庭審議会成育医療等分科会 資料２－２）',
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
    {
      id: 'hattatsu_consult',
      kind: 'official',
      title: '相談（発達障害ナビポータル）',
      publisher: '国立障害者リハビリテーションセンター・国立特別支援教育総合研究所',
      year: '2021年',
      url: 'https://hattatsu.go.jp/supporter/welfare/consult-2/welfare-consultation/',
    },
  ],
  checked: '2026-12-01',
};
