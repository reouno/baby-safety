import type { Topic } from '../types';

export const vaccines: Topic = {
  slug: 'vaccines',
  order: 10,
  title: '予防接種と感染症',
  description:
    '乳幼児の定期予防接種は生後2か月から。Hibワクチン導入後に5歳未満のHib髄膜炎は98%減った。麻しんは2025年に265件、2026年は11月下旬時点で582件（速報）と増えており、MRワクチン2回の接種が大切だ。厚生労働省などの資料にもとづいてまとめている。',
  summary: '予防接種は生後2か月から受けられる。Hib髄膜炎はワクチンでほぼ消えた。麻しんは2025年に265件、2026年は11月下旬時点で582件（速報）。',
  verdict:
    '定期接種は**生後2か月から**始まる[mhlw_2m]。ワクチン導入後、5歳未満のHib髄膜炎は98%、肺炎球菌髄膜炎は61%減った[grant2013]。一方、麻しん（はしか）は2025年に265件と前年（45件）の約6倍（265÷45）に増え[niid2026]、2026年は11月25日時点で582件（速報値）だ[jihs_measles]。MRワクチンの2025年度の接種率は、第1期は96.3%で目標の95%を超えたが、第2期は92.7%で届いていない[mhlw_mr, niid2026]。',
  confidence: 'clear',
  category: 'health',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['ワクチン', '予防接種', '副反応', '同時接種', '麻疹', 'はしか', '風疹', '百日せき', '百日咳', 'Hib', '肺炎球菌', 'ロタ', 'RSウイルス', 'インフルエンザ', 'ヒブ', 'ロタウイルス', '腸重積', '母子免疫ワクチン'],
  actions: [
    '生後2か月になったら、ロタ・5種混合・小児用肺炎球菌・B型肝炎を始める[mhlw_2m]',
    'MR（麻しん風しん）は第1期・第2期の2回とも受ける[niid2026]',
    '妊娠中ならRSウイルスの母子免疫ワクチン（妊娠28〜36週に1回、2026年度から定期接種）を確認する[mhlw_rs]',
    'ロタの1回目は、生後14週6日までに受ける[mhlw_rota]',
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
    {
      label: '麻しんの届出（2026年）',
      value: '582',
      unit: '件',
      note: '11月25日時点の速報値。2025年は265件、2024年は45件',
      sources: ['jihs_measles'],
    },
    {
      label: 'MR 第1期の接種率（2025年度）',
      value: '96.3',
      unit: '%',
      note: '第2期は92.7%。目標は95%',
      sources: ['mhlw_mr', 'niid2026'],
    },
  ],
  keyChart: {
    title: '麻しん（はしか）の届出数',
    unit: '件',
    bars: [
      { label: '2019年', value: 744 },
      { label: '2023年', value: 28 },
      { label: '2024年', value: 45 },
      { label: '2025年', value: 265 },
      { label: '2026年（11月25日時点）', value: 582, highlight: true },
    ],
    caption: '2020〜2022年は年6〜10件。2019〜2024年は確定値、2025年と2026年は速報値（暫定）。',
    sources: ['niid2026', 'jihs_measles'],
  },
  sections: [
    {
      id: 'start',
      heading: '生後2か月から受けられるワクチン',
      paragraphs: [
        '生後2か月で受けられるのは、ロタウイルス（初回は生後8〜14週が標準）、5種混合（ジフテリア・百日せき・破傷風・ポリオ・Hib）、小児用肺炎球菌、B型肝炎だ[mhlw_2m]。5種混合と小児用肺炎球菌は、生後2か月から初回の接種を行い、一定期間をおいて追加の接種を行う[mhlw_2m]。',
      ],
    },
    {
      id: 'impact',
      heading: 'ワクチンで実際に減った病気',
      paragraphs: [
        'Hibと小児用肺炎球菌のワクチンが広く使われるようになった後、5歳未満の重い感染症は大きく減った[grant2013]。ここでの数字は、2013年時点の研究班の調査（「全国調査結果」）のものだ[grant2013]。',
      ],
      findings: [
        {
          direction: 'mixed',
          title: 'ワクチンに含まれない型の肺炎球菌は増えた',
          body: '同じ調査では、侵襲性肺炎球菌感染症（血液や髄液などに菌が入る重い感染症）のうち、当時のワクチン（7価）に含まれる型は2008〜2010年から2013年に98%減った一方、含まれない型は77%増えた[grant2013]。このため、肺炎球菌の重い感染症全体の減り方は、Hibより小さい[grant2013]。',
          sources: ['grant2013'],
        },
      ],
      charts: [
        {
          title: 'ワクチン導入後の減少率（5歳未満、2013年時点の調査。2013年と2008〜2010年の比較）',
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
        'RSウイルスは2010年代、2歳未満で年12〜18万人が診断され、3〜5万人が入院していた[mhlw_rs]。2026年度から、妊娠28週0日〜36週6日の妊婦に1回接種する母子免疫ワクチンが定期接種になった[mhlw_rs]。',
      ],
      findings: [
        {
          direction: 'supports',
          title: '生後90日までの重症化を約8割予防',
          body: '妊娠中に接種すると、生まれた赤ちゃんの、医療機関の受診が必要なRSウイルスの下気道感染を生後0〜90日で6割程度、そのうち重症のものを8割程度予防した。生後0〜180日では5割程度と7割程度だ[mhlw_rs]。この有効性は妊娠24〜36週の妊婦を対象とした結果で、定期接種の対象（妊娠28週0日〜36週6日）とは週数の範囲が少し違う[mhlw_rs]。',
          sources: ['mhlw_rs'],
        },
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: 'ロタワクチンの1回目が、生後15週を過ぎてしまいそうだ。',
          a: '厚生労働省は、腸重積症が起こりにくい時期に受けるため、1回目を生後14週6日までに受けるよう勧めていて、15週0日以降に始めることは安全性の面から勧めていない[mhlw_rota]。15週0日を過ぎてから受けたいと希望しても、医師が接種できないと判断することがある。スケジュールは医療機関と相談して決める[mhlw_rota]。',
        },
        {
          q: 'ロタワクチンを飲んだあとに吐き出してしまった。',
          a: '吐き出した場合でも、もう一度飲む必要はないと考えられるとされている[mhlw_rota]。ただし、もう一度受けられるかどうかはワクチンの種類によって扱いが違う[mhlw_rota]。',
        },
        {
          q: 'ロタワクチンのあと、どんな様子に気をつければいい？',
          a: '特に1回目のあと約1〜2週間は、腸重積症の起こる可能性が高まるといわれている[mhlw_rota]。急に激しく泣く、機嫌のよい・悪いをくり返す、吐く、血便が出る、ぐったりして顔色が悪いといった様子があれば、すぐに医療機関を受診する[mhlw_rota]。',
        },
        {
          q: 'RSウイルスの母子免疫ワクチン、前の妊娠で受けた場合や、出産が近い場合は？',
          a: '前の妊娠で受けたことがあっても、定期接種の対象になる[mhlw_rs]。接種後14日以内に生まれた赤ちゃんでは有効性が確立していないため、妊娠38週6日までに出産を予定している場合は、接種の前に医師に相談するよう厚生労働省は勧めている[mhlw_rs]。接種後14日以内に生まれた子や重症化リスクの高い子に、赤ちゃんに直接使う抗体の薬（モノクローナル抗体製剤）を補って使うことは、2026年11月に公表された国の小委員会の議論のまとめで、妥当な選択肢とされた[rsv_2611]。この抗体の薬は、2026年11月時点で定期接種の対象ではない[mhlw_rs, rsv_2611]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'mhlw_2m',
      kind: 'official',
      title: '生後2か月から推奨される予防接種',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou/yobou-sesshu/vaccine/months-2.html',
    },
    {
      id: 'grant2013',
      kind: 'research',
      title: '「小児細菌性髄膜炎および侵襲性感染症調査」に関する研究（全国調査結果）',
      publisher: '厚生労働科学研究 研究班（研究代表者 庵原俊昭）',
      year: '2013年度（平成25年度）',
      url: 'https://mhlw-grants.niph.go.jp/system/files/2013/133091/201318057A_upload/201318057A0004.pdf',
      note: '厚生労働科学研究費補助金（新型インフルエンザ等新興・再興感染症研究事業）の研究課題「Ｈｉｂ、肺炎球菌、ＨＰＶ及びロタウイルスワクチンの各ワクチンの有効性、安全性並びにその投与方法に関する基礎的・臨床的研究」の分担研究報告書。',
    },
    {
      id: 'niid2026',
      kind: 'statistics',
      title: '麻しんの発生に関するリスクアセスメント（2026年 第一版）等による最近の発生動向の説明',
      publisher: '国立健康危機管理研究機構 国立感染症研究所',
      year: '2026年4月',
      url: 'https://www.mhlw.go.jp/content/001696653.pdf',
      note: '令和8年4月24日付の資料。厚生労働省のサイトに掲載。',
    },
    {
      id: 'jihs_measles',
      kind: 'statistics',
      title: '麻しん累積報告数の推移 2019〜2026年（第1〜47週）',
      publisher: '国立健康危機管理研究機構（JIHS）',
      year: '2026年11月25日時点',
      url: 'https://id-info.jihs.go.jp/surveillance/idwr/diseases/measles/graph/2026/meas26-47.pdf',
      note: '感染症発生動向調査の集計。2019〜2024年は年報の確定値、2025〜2026年は週報の速報値（暫定値）。資料自体に発行元の記載はなく、JIHS のサイトに掲載されている。',
    },
    {
      id: 'mhlw_mr',
      kind: 'statistics',
      title: '第１期 麻しん風しんワクチン接種状況／第２期 麻しん風しんワクチン接種状況',
      publisher: '厚生労働省健康・生活衛生局感染症対策部予防接種課、国立健康危機管理研究機構国立感染症研究所予防接種研究部',
      url: 'https://www.mhlw.go.jp/bunya/kenkou/kekkaku-kansenshou21/dl/261007-01.pdf',
      note: '第1期・第2期の2つの図をあわせた資料。令和7年度（2025年度）の値を使った。資料に公表日・集計日の記載はない。',
    },
    {
      id: 'mhlw_rs',
      kind: 'official',
      title: 'RSウイルスワクチン',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou/yobou-sesshu/vaccine/rs',
    },
    {
      id: 'rsv_2611',
      kind: 'official',
      title: '小児におけるRSウイルス感染症の予防についての議論のまとめ',
      publisher: '厚生科学審議会 予防接種・ワクチン分科会 予防接種基本方針部会 ワクチン評価に関する小委員会',
      year: '2026年11月18日掲載',
      url: 'https://www.mhlw.go.jp/content/10906000/001770374.pdf',
      note: '厚生労働省のページ「高齢者に対する肺炎球菌ワクチン及び小児におけるRSウイルス感染症の予防についての議論のまとめ」に掲載',
    },
    {
      id: 'mhlw_rota',
      kind: 'official',
      title: 'ロタウイルスワクチンに関するQ&A',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/index_00001.html',
    },
  ],
  checked: '2026-12-01',
};
