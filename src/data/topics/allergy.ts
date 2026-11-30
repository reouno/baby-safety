import type { Topic } from '../types';

export const allergy: Topic = {
  slug: 'food-allergy',
  order: 11,
  title: '食物アレルギーと離乳食',
  description:
    '食物アレルギーが心配でも、離乳食や卵を始める時期を遅らせる必要はありません。日本の臨床試験では、少量の加熱卵を早めに始めた群で卵アレルギーが8.3%と、完全に除去した群の37.7%より少なくなりました。湿疹がある場合は先に治療し、医師と相談して始めます。',
  summary: 'アレルギーが心配でも離乳食や卵は遅らせない。湿疹は先に治療。湿疹がある子は医師と相談して少量から。',
  verdict:
    '国は「離乳食の開始や特定の食物を遅らせても、アレルギー予防に効果があるという根拠はない」としています[mchbook]。日本の臨床試験では、生後6か月から少量の加熱卵を始めた群の卵アレルギーは**8.3%**で、除去した群の**37.7%**より少なくなりました[jspaci2017]。**湿疹のある肌**から食べ物が入ることがリスクになるため、湿疹の治療が先です[mchbook, jspaci2017]。',
  confidence: 'likely',
  category: 'food',
  ages: ['infant', 'toddler'],
  keywords: ['アレルギー', '卵', 'たまご', '鶏卵', 'ピーナッツ', '落花生', '牛乳', '小麦', '離乳食', '湿疹', 'アトピー', '保湿', '食べさせる時期', '家族歴', 'じんましん', 'アナフィラキシー'],
  actions: [
    '離乳食は生後5〜6か月ごろから。アレルギーが心配でも遅らせない[mchbook]',
    '湿疹があれば、まず治療して肌の状態を整える[mchbook, jspaci2017]',
    '湿疹のある子に卵を始めるときは、医師と相談して少量の加熱卵から[jspaci2017]',
    '自己判断で食べ物を除去しない[mchbook]',
    'アレルギー予防のために、母親が自分の食事で特定の食べ物を避ける必要はない[cfa_rinyu]',
  ],
  stats: [
    {
      label: '卵アレルギー：早めに少量（日本の臨床試験）',
      value: '8.3',
      unit: '%',
      note: '完全除去の群は37.7%',
      sources: ['jspaci2017'],
    },
    { label: '1歳の卵アレルギーの割合', value: '5.3', unit: '%', note: '2歳4.7%、3歳3.2%', sources: ['fsc'] },
    {
      label: '早く発症した卵アレルギーが6歳までに治る割合',
      value: '73',
      unit: '%',
      note: '国内の追跡調査',
      sources: ['fsc'],
    },
  ],
  keyChart: {
    title: '1歳時点の卵アレルギー（日本の臨床試験 PETIT）',
    unit: '%',
    bars: [
      { label: '早めに少量の加熱卵', value: 8.3, display: '8.3%', highlight: true },
      { label: '完全に除去', value: 37.7, display: '37.7%' },
    ],
    caption: 'アトピー性皮膚炎のある乳児が対象。湿疹の治療と並行して実施。',
    sources: ['jspaci2017'],
  },
  sections: [
    {
      id: 'research',
      heading: '研究の結果',
      findings: [
        {
          direction: 'supports',
          title: '卵：早めの少量摂取で発症が減った（日本、PETIT試験）',
          body: '湿疹を治療しながら生後6か月から微量の加熱卵を食べた群は、1歳時点の卵アレルギーが8.3%で、除去した群の37.7%より少なくなりました。',
          sources: ['jspaci2017'],
        },
        {
          direction: 'supports',
          title: 'ピーナッツ：早めに食べた群で大きく減った（英国、LEAP試験）',
          body: 'アレルギーの高リスク乳児で、5歳時のピーナッツアレルギーは食べた群1.9%、避けた群13.7%でした。1年中断した後も差は続きました。',
          sources: ['leap'],
        },
        {
          direction: 'mixed',
          title: 'うまくいかなかった試験もある',
          body: '他の試験では有意な差が出なかったものや安全面の問題があったものもあり、最適な量や頻度はまだ決まっていません。牛乳や小麦では確かめられていません。',
          sources: ['jspaci2017'],
        },
      ],
    },
    {
      id: 'nuts',
      heading: 'ナッツの「窒息」との両立',
      paragraphs: [
        '消費者庁は窒息予防のため、硬い豆・ナッツ類を5歳以下に食べさせないよう勧めています[caa644]。ピーナッツを早めに試す場合は、粒ではなく形状を工夫する必要があり、医師に相談するのが前提です。この両立について国の公式な見解は今回の確認では見つかりませんでした。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '親やきょうだいにアレルギーがあります。離乳食を遅らせたほうがいい？',
          a: '日本小児アレルギー学会の提言は、家族歴だけで高リスクとはみなさず、家族歴があっても特定の食べ物を始める時期を遅らせることは勧めていません[jspaci2017]。ただし、家族歴のある子で早く始める効果を確かめた報告はないとしています[jspaci2017]。',
        },
        {
          q: '湿疹がない子も、卵は医師と相談してから始めるべき？',
          a: '医師の管理のもとで生後6か月から少量の卵を始めるという学会の提言は、湿疹（アトピー性皮膚炎）のある赤ちゃんが対象です[jspaci2017]。湿疹のない赤ちゃんでは、卵を始める時期がアレルギーに影響するという根拠はいまのところなく、ふつうの離乳食の進め方を目安にします[jspaci2017]。',
        },
        {
          q: 'すでに卵で赤くなったことがあります。それでも早めに少しずつ食べさせる？',
          a: 'すでに卵アレルギーが疑われる赤ちゃんに安易に卵を食べさせるのは、きわめて危険だとされています[jspaci2017]。医師の判断にもとづいて進めてください[mchbook]。',
        },
        {
          q: '食べたあとにじんましんが出たら？',
          a: '食物アレルギーを疑う症状が出たら、自己判断せず医師に相談します。アナフィラキシー（全身の強いアレルギー反応）が疑われるときは、すぐに救急車で受診します[mchbook]。何を、どれくらい食べて、何分後に、どんな症状が出たかを記録しておくと役に立ちます[mchbook]。',
        },
        {
          q: '卵アレルギーと診断されました。ほかの食べ物も遅らせたほうがいい？',
          a: '食物アレルギーと診断されている子でも、基本的には原因の食べ物以外を遅らせる必要はありません[mchbook]。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'mchbook',
      kind: 'official',
      title: '母子健康手帳情報支援サイト：食物アレルギー',
      publisher: 'こども家庭庁',
      url: 'https://mchbook.cfa.go.jp/category04/page04_02.php',
    },
    {
      id: 'jspaci2017',
      kind: 'guideline',
      title: '鶏卵アレルギー発症予防に関する提言',
      publisher: '日本小児アレルギー学会',
      year: '2017年',
      url: 'https://www.jspaci.jp/uploads/2017/06/teigen20170616.pdf',
      note: 'PETIT試験（Natsume O, et al. Lancet 2017）の結果を含む',
    },
    {
      id: 'fsc',
      kind: 'official',
      title: 'アレルゲンを含む食品（卵）評価書',
      publisher: '食品安全委員会（厚生労働省掲載）',
      year: '2021年6月',
      url: 'https://www.mhlw.go.jp/content/10905000/000812132.pdf',
    },
    {
      id: 'leap',
      kind: 'research',
      title: 'Early exposure to peanut snacks can lead to sustained protection in high-risk children（LEAP / LEAP-On）',
      publisher: 'NIHR Evidence（Du Toit G, et al. NEJM 2015, 2016 の解説）',
      url: 'https://evidence.nihr.ac.uk/alert/early-exposure-to-peanut-snacks-can-lead-to-sustained-protection-in-high-risk-children/',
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
      id: 'caa644',
      kind: 'official',
      title: '子ども安全メール Vol.644（節分の豆・ナッツ類による窒息）',
      publisher: '消費者庁',
      year: '2024年1月',
      url: 'https://www.caa.go.jp/policies/policy/consumer_safety/child/project_001/mail/20240122/',
    },
  ],
  checked: '2026-11-30',
};
