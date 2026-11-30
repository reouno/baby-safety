import type { Topic } from '../types';

export const vaccines: Topic = {
  slug: 'vaccines',
  order: 6,
  title: '予防接種と感染症',
  description:
    '乳幼児の定期予防接種は生後2か月から。Hibワクチン導入後に5歳未満のHib髄膜炎は98%減りました。麻しんは2025年に265件と再び増えており、MRワクチン2回の接種が大切です。厚生労働省などの資料にもとづいてまとめています。',
  summary: '予防接種は生後2か月から、遅らせない。Hib髄膜炎はワクチンでほぼ消えた。麻しんは2025年に再び増加。',
  verdict:
    '定期接種は**生後2か月から**始まります[mhlw_2m]。ワクチン導入後、5歳未満のHib髄膜炎は98%、肺炎球菌髄膜炎は61%減りました[grant2013]。一方、麻しん（はしか）は2025年に265件と前年の約6倍に増え、MRワクチンの接種率は目標の95%に届いていません[niid2026]。',
  confidence: 'clear',
  category: 'health',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['ワクチン', '予防接種', '副反応', '同時接種', '麻疹', 'はしか', '風疹', '百日せき', '百日咳', 'Hib', '肺炎球菌', 'ロタ', 'RSウイルス', 'インフルエンザ', 'ヒブ', 'ロタウイルス', '腸重積', '母子免疫ワクチン'],
  actions: [
    '生後2か月になったら、ロタ・5種混合・小児用肺炎球菌・B型肝炎を始める[mhlw_2m]',
    'MR（麻しん風しん）は第1期・第2期の2回とも受ける[niid2026]',
    '妊娠中ならRSウイルスの母子免疫ワクチン（妊娠28〜36週に1回、2026年度から定期接種）を確認する[mhlw_rs]',
    '予定がずれたら、かかりつけの小児科で組み直してもらう',
  ],
  stats: [
    {
      label: '5歳未満のHib髄膜炎の減少',
      value: '−98',
      unit: '%',
      note: '2013年と2008〜2010年の比較',
      sources: ['grant2013'],
    },
    {
      label: '5歳未満の肺炎球菌髄膜炎の減少',
      value: '−61',
      unit: '%',
      note: '同上',
      sources: ['grant2013'],
    },
    { label: '麻しんの届出（2025年）', value: '265', unit: '件', note: '2024年は45件', sources: ['niid2026'] },
    {
      label: 'MR 第1期の接種率（2024年度）',
      value: '92.7',
      unit: '%',
      note: '第2期は91.0%。目標は95%',
      sources: ['niid2026'],
    },
  ],
  keyChart: {
    title: '麻しん（はしか）の届出数',
    unit: '件',
    bars: [
      { label: '2019年', value: 744 },
      { label: '2023年', value: 28 },
      { label: '2024年', value: 45 },
      { label: '2025年', value: 265, highlight: true },
    ],
    caption: '2020〜2022年は年6〜10件。2026年は4月16日時点で241件。',
    sources: ['niid2026'],
  },
  sections: [
    {
      id: 'start',
      heading: '生後2か月から始める理由',
      paragraphs: [
        '生後2か月で受けられるのは、ロタウイルス（初回は生後8〜14週が標準）、5種混合（ジフテリア・百日せき・破傷風・ポリオ・Hib）、小児用肺炎球菌、B型肝炎です[mhlw_2m]。この時期から受けられるワクチンが複数あるため、かかりつけの小児科でスケジュールを相談して始めます。',
      ],
    },
    {
      id: 'impact',
      heading: 'ワクチンで実際に減った病気',
      paragraphs: [
        'Hibと小児用肺炎球菌のワクチンが広く使われるようになった後、5歳未満の重い感染症は大きく減りました[grant2013]。',
      ],
      charts: [
        {
          title: 'ワクチン導入後の減少率（5歳未満、2013年と2008〜2010年の比較）',
          unit: '%',
          bars: [
            { label: 'Hib 髄膜炎', value: 98, display: '−98%', highlight: true },
            { label: 'Hib 髄膜炎以外', value: 98, display: '−98%' },
            { label: '肺炎球菌 髄膜炎', value: 61, display: '−61%' },
            { label: '肺炎球菌 髄膜炎以外', value: 56, display: '−56%' },
          ],
          sources: ['grant2013'],
        },
      ],
    },
    {
      id: 'rsv',
      heading: 'RSウイルス',
      paragraphs: [
        'RSウイルスは2010年代、2歳未満で年12〜18万人が診断され、3〜5万人が入院していました[mhlw_rs]。2026年度から、妊娠28週0日〜36週6日の妊婦に1回接種する母子免疫ワクチンが定期接種になりました[mhlw_rs]。',
      ],
      findings: [
        {
          direction: 'supports',
          title: '臨床試験で赤ちゃんの重症化が約8割減',
          body: '生後0〜90日の、受診が必要なRSウイルスの下気道感染は約60%、重症例は約80%減りました。0〜180日では約50%と約70%の減少です。',
          sources: ['mhlw_rs'],
        },
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: 'ロタワクチンの1回目が、生後15週を過ぎてしまいそうです。',
          a: '厚生労働省は、腸重積症が起こりにくい時期に受けるため、1回目を生後14週6日までに受けるよう勧めていて、15週0日以降に始めることは安全性の面から勧めていません[mhlw_rota]。間に合わないときは、かかりつけの小児科に相談してください。',
        },
        {
          q: 'ロタワクチンを飲んだあとに吐き出してしまいました。',
          a: '吐き出した場合でも、もう一度飲む必要はないと考えられるとされています[mhlw_rota]。ワクチンの種類によって扱いが違うので、気になるときは接種した医療機関に確認してください[mhlw_rota]。',
        },
        {
          q: 'ロタワクチンのあと、どんな様子に気をつければいい？',
          a: '特に1回目のあと約1〜2週間は、腸重積症のリスクが高まるとされています[mhlw_rota]。急に激しく泣く、機嫌のよい・悪いをくり返す、吐く、血便が出る、ぐったりして顔色が悪いといった様子があれば、すぐに医療機関を受診してください[mhlw_rota]。',
        },
        {
          q: 'RSウイルスの母子免疫ワクチン、前の妊娠で受けた場合や、接種後すぐに生まれた場合は？',
          a: '前の妊娠で受けたことがあっても、接種できます[mhlw_rs]。接種から14日以内に生まれた赤ちゃんでは効果が確かめられていないので、小児科で相談してください[mhlw_rs]。赤ちゃんに直接使う抗体の薬は、いまは定期接種の対象ではありません（「RSウイルスの予防と重症化のサイン」）[mhlw_rs]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'mhlw_2m',
      kind: 'official',
      title: '生後2か月から受けられる予防接種',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou/yobou-sesshu/vaccine/months-2.html',
    },
    {
      id: 'grant2013',
      kind: 'research',
      title: '小児細菌性髄膜炎および侵襲性感染症調査（厚生労働科学研究）',
      publisher: '厚生労働科学研究成果データベース',
      year: '2013年度',
      url: 'https://mhlw-grants.niph.go.jp/system/files/2013/133091/201318057A_upload/201318057A0004.pdf',
    },
    {
      id: 'niid2026',
      kind: 'statistics',
      title: '麻しんに関するリスクアセスメント',
      publisher: '国立感染症研究所（厚生労働省掲載資料）',
      year: '2026年4月',
      url: 'https://www.mhlw.go.jp/content/001696653.pdf',
    },
    {
      id: 'mhlw_rs',
      kind: 'official',
      title: 'RSウイルス感染症（母子免疫ワクチン）',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou/yobou-sesshu/vaccine/rs',
    },
    {
      id: 'mhlw_rota',
      kind: 'official',
      title: 'ロタウイルスワクチンに関するQ&A',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/index_00001.html',
    },
  ],
  checked: '2026-11-30',
};
