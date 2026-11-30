import type { Topic } from '../types';

export const fever: Topic = {
  slug: 'fever',
  order: 12,
  category: 'health',
  ages: ['infant', 'toddler', 'preschool'],
  title: '発熱と受診の目安',
  description:
    '子どもの発熱で急いで受診する目安、熱性けいれんへの対応、解熱剤の考え方を、消防庁・自治体の救急ガイド、熱性けいれん診療ガイドライン、海外の指針で確認しました。熱だけで脳が傷つくという根拠はなく、解熱剤は子どもを楽にするための薬です。',
  summary: '熱の高さより子どもの様子を見る。生後3か月未満の発熱は早めに受診。解熱剤は楽にするための薬で、けいれんは防げない。',
  verdict:
    '熱そのものが長く残る脳の障害を起こすという根拠はなく、解熱剤は熱を下げるためでなく**子どもを楽にするため**に使う、というのが小児科の指針の立場です[aap2011, nice]。ただし**生後3か月未満の発熱**は重い感染症が隠れていることがあり、早めの受診が勧められています[nice, fukuoka_fever]。熱性けいれんは**止まらない、止まっても意識が戻らない**ときは救急車です[fdma_qq]。迷ったら #8000 に相談できます[mhlw8000]。',
  confidence: 'clear',
  keywords: [
    '熱', 'ねつ', '高熱', '38度', '39度', '40度', '解熱薬', '熱さまし', '座薬', '坐薬', 'アセトアミノフェン', 'カロナール', '風邪', 'かぜ', '体温',
    'ひきつけ', '熱性発作', '小児救急', '夜間 受診', '救急車 呼ぶ',
    '体温計',
    '川崎病',
  ],
  actions: [
    '体温の数字だけでなく、顔色・水分がとれているか・おしっこ・機嫌を見る[fukuoka_fever]',
    '生後3か月未満で熱があるときは、早めに受診する[nice, fukuoka_fever]',
    '元気があれば、高い熱でも解熱剤を使わなくてよい。つらそうなときに使う[fukuoka_fever, nice]',
    'けいれんしたら時計を見て時間を確かめ、顔を横に向ける。口に指や物を入れない[fukuoka_seizure]',
    'けいれんが止まらない、止まっても意識が戻らないときは119番[fdma_qq]',
    '夜や休日に迷ったら #8000（小児科医・看護師への電話相談）へ[mhlw8000]',
  ],
  stats: [
    {
      label: '#8000の相談のうち発熱',
      value: '32.9',
      unit: '%',
      note: '症状別で最多。2023年度、相談272,396件',
      sources: ['mhlw8000r5'],
    },
    {
      label: '熱性けいれんを起こす子どもの割合（日本）',
      value: '最大9',
      unit: '%',
      note: '欧米より高い',
      sources: ['fs_gl'],
    },
    {
      label: '熱性けいれんの再発率',
      value: '約30',
      unit: '%',
      note: '再発しやすい要因がなければ約15%',
      sources: ['fs_gl'],
    },
  ],
  keyChart: {
    title: '#8000で相談員がすすめた対応（2023年度、全相談）',
    unit: '%',
    bars: [
      { label: '119番・すぐに受診', value: 31.6, display: '31.6%', highlight: true },
      { label: '翌日に受診', value: 29.3, display: '29.3%' },
      { label: '何かあれば受診', value: 21.0, display: '21.0%' },
      { label: '受診の必要なし', value: 13.4, display: '13.4%' },
    ],
    caption: '発熱以外の相談も含む。「119番・すぐに受診」は119番2.2%と「すぐに病院へ」29.4%の合計。',
    sources: ['mhlw8000r5'],
  },
  sections: [
    {
      id: 'urgent',
      heading: '急いで受診・救急車の目安',
      paragraphs: [
        '総務省消防庁は、子どもで迷わず119番する例として、けいれんが止まらない、けいれんが止まっても意識が戻らない、意識がない・もうろうとしている、唇が紫色、顔色が明らかに悪い、呼吸が苦しそう・弱い、乳児の様子がおかしい、などを挙げています[fdma_qq]。発熱だけは119番の例に入っておらず、相談窓口やかかりつけ医などへの受診を勧めています[fdma_qq]。',
        '福岡県の小児救急医療ガイドブックは、発熱で受診を急ぐか考える項目として、ぐったりして反応が悪い、水分がとれず半日おしっこが出ない、あやしても笑わない、「生後3か月未満である」などを挙げています[fukuoka_fever]。英国の国立医療技術評価機構（NICE）の指針も、**生後3か月未満で38℃以上**の子は重い病気の可能性が高いグループに入れています[nice]。',
        '同じガイドブックは「熱の高さと病気の重症度は相関しないこともあります」とし、35℃以下の低体温はむしろ緊急性が高いことがあるとしています[fukuoka_fever]。',
      ],
    },
    {
      id: 'seizure',
      heading: '熱性けいれん',
      paragraphs: [
        '熱性けいれんは、おもに生後6か月〜5歳ごろに、通常38℃以上の熱に伴って起こる発作です[fs_gl]。日本では最大9%の子どもが経験するとされ、欧米より多いと報告されています[fs_gl]。再発するのは全体の約30%です[fs_gl]。',
        '体の一部だけのけいれん、15分以上続く、同じ熱の間（通常24時間以内）に繰り返す、のいずれかがあるものを「複雑型」と呼びます[fs_gl]。ガイドラインは、複雑型でも大多数はてんかんにならないとしています[fs_gl]。医師の治療では、5分以上続くと薬で止めることを考える目安になっています[fs_gl]。',
      ],
      bullets: [
        'あわてず、周りの危ない物をよける[fukuoka_seizure]',
        '時計を見て、けいれんが続いている時間を確かめる[fukuoka_seizure]',
        '顔を横に向け、吐いた物で窒息しないようにする[fukuoka_seizure]',
        '口の中に指や割りばしなどを入れない。揺すったりたたいたりしない[fukuoka_seizure]',
        '5分以上続く、繰り返す、生後6か月未満、などは受診や救急車を考える目安とされています[fukuoka_seizure]',
      ],
    },
    {
      id: 'medicine',
      heading: '解熱剤の考え方',
      paragraphs: [
        '米国小児科学会の報告は、熱は病気そのものではなく感染と戦うための体の仕組みで、熱そのものが病気を悪くしたり長く残る神経の障害を起こしたりする根拠はないとしています[aap2011]。治療の目標は体温を平熱に戻すことではなく、子どもを楽にすることだとしています[aap2011]。',
        'NICEの指針も、体温を下げることだけを目的に解熱剤を使わず、つらそうなときに使うよう勧めています[nice]。2種類の解熱剤を同時に使わないこと、ぬるま湯で体を拭くことは勧めないことも書かれています[nice]。薬の量や使い方は、処方した医師や薬剤師の説明に従ってください。',
      ],
    },
    {
      id: 'claims',
      heading: 'よく聞く話は本当？',
      claims: [
        {
          text: '熱は下げないと脳に障害が残る',
          rating: 'contradicted',
          body: '米国小児科学会は、熱そのものが長く残る神経の障害を起こす根拠はないとしています[aap2011]。福岡県のガイドブックも「発熱だけで、脳にダメージを与えるわけではありません」としています[fukuoka_fever]。ただし、熱の原因になっている病気（髄膜炎など）は別で、ぐったりしている・意識がおかしいなどは急いで受診する目安です[fdma_qq]。',
          sources: ['aap2011', 'fukuoka_fever', 'fdma_qq'],
        },
        {
          text: '熱が出たら、すぐに解熱剤で下げたほうがいい',
          rating: 'contradicted',
          body: 'NICEは体温を下げることだけを目的に解熱剤を使わないよう勧めています[nice]。福岡県のガイドブックも、高熱でも元気なときは使わなくてよいとしています[fukuoka_fever]。解熱剤はつらさを和らげるために使います[aap2011, nice]。',
          sources: ['nice', 'fukuoka_fever', 'aap2011'],
        },
        {
          text: '解熱剤を使えば熱性けいれんを防げる',
          rating: 'contradicted',
          body: '日本の熱性けいれん診療ガイドラインは、解熱剤で再発を防げるという根拠はなく、再発予防のための使用は勧めないとしています[fs_gl]。NICEも同じ考えです[nice]。',
          sources: ['fs_gl', 'nice'],
        },
        {
          text: '熱性けいれんは必ず救急車を呼ぶべき',
          rating: 'partly',
          body: '消防庁は、けいれんが止まらない、止まっても意識が戻らないときは迷わず119番としています[fdma_qq]。福岡県のガイドブックも、5分以上続く、繰り返す、生後6か月未満などを急ぐ目安にしています[fukuoka_seizure]。一方で、熱性けいれんと診断されたことがあり、1回だけで5分以内に止まり、意識がいつもどおりの場合は、急ぐ場合とは別の目安として挙げています[fukuoka_seizure]。消防庁は、いつもと違う・様子がおかしいときも119番の例に挙げています[fdma_qq]。迷ったら呼んでかまいません。',
          sources: ['fdma_qq', 'fukuoka_seizure'],
        },
        {
          text: 'けいれん中は舌をかまないよう口に物をかませる',
          rating: 'contradicted',
          body: '福岡県のガイドブックは、口の中に指や割りばしなどを入れないよう求めています[fukuoka_seizure]。顔を横に向けて、吐いた物で窒息しないようにします[fukuoka_seizure]。',
          sources: ['fukuoka_seizure'],
        },
      ],
    },
    {
      id: 'consult',
      heading: '迷ったときの相談先',
      paragraphs: [
        '#8000は、夜や休日に子どもの症状で受診するか迷ったとき、小児科医や看護師に電話で相談できる窓口です[mhlw8000]。全都道府県で実施されていますが、受付時間は都道府県によって違います[mhlw8000]。2023年度の相談は272,396件で、主な症状は発熱が32.9%で最も多く、相談のおよそ半分が3歳未満の子どもについてでした[mhlw8000r5]。',
        '日本小児科学会の「こどもの救急（ONLINE-QQ）」は、生後1か月〜6歳の子どもの症状から受診の目安を確かめられるサイトです[kodomoqq]。',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: 'おでこや耳で測る体温計でもいいですか？',
          a: '英国の指針は、生後4週未満はわきの下で電子体温計を使い、4週〜5歳はわきの下の電子体温計か、耳で測る赤外線体温計などで測るとしています[nice]。おでこに貼るタイプの体温計は、医療者が使うには不正確とされています[nice]。',
        },
        {
          q: '熱が何日も続くときは？',
          a: '英国の指針は、熱が5日以上続くときは改めて相談するよう保護者に伝え、川崎病の可能性も考えるとしています[nice]。日数にかかわらず、ぐったりしている、水分がとれないなどは受診を急ぐ目安です[fukuoka_fever]。',
        },
        {
          q: '熱があるときは、厚着させて汗をかかせたほうがいいですか？',
          a: '英国の指針は、熱のある子を薄着にしすぎることも、着せすぎ・くるみすぎることも勧めていません[nice]。夜の間も子どもの様子を見るよう勧めています[nice]。',
        },
        {
          q: '母乳の赤ちゃんは、熱があるとき何を飲ませればいいですか？',
          a: '英国の指針は、こまめに水分をとらせ、母乳で育てている子には母乳がいちばん適しているとしています[nice]。水分がとれず半日おしっこが出ないときは、受診を急ぐか考える目安です[fukuoka_fever]。',
        },
        {
          q: '熱が下がったら、すぐ保育園に行ってもいいですか？',
          a: '英国の指針は、熱がある間は保育園や学校を休ませ、園に病気のことを知らせるよう勧めています[nice]。登園してよい目安は病気や園によって違うので、園やかかりつけ医に確かめてください。熱性けいれんを起こしたことがある子の予防の薬や予防接種は「熱性けいれん」で扱っています。',
        },
      ],
    },
  ],
  sources: [
    {
      id: 'fdma_qq',
      kind: 'official',
      title: '救急車を上手に使いましょう（救急車利用マニュアル）',
      publisher: '総務省消防庁（東京消防庁サイト掲載）',
      year: '2024年11月',
      url: 'https://www.tfd.metro.tokyo.lg.jp/content/000087046.pdf',
    },
    {
      id: 'fukuoka_fever',
      kind: 'official',
      title: '小児救急医療ガイドブック（2026年度版）「熱が高い・身体が冷たい」',
      publisher: '福岡県',
      year: '2026年',
      url: 'https://www.pref.fukuoka.lg.jp/uploaded/attachment/282762.pdf',
    },
    {
      id: 'fukuoka_seizure',
      kind: 'official',
      title: '小児救急医療ガイドブック（2026年度版）「けいれん・意識がおかしい」',
      publisher: '福岡県',
      year: '2026年',
      url: 'https://www.pref.fukuoka.lg.jp/uploaded/attachment/282824.pdf',
    },
    {
      id: 'fs_gl',
      kind: 'guideline',
      title: '熱性けいれん（熱性発作）診療ガイドライン2023',
      publisher: '日本小児神経学会 監修（Minds掲載）',
      year: '2023年',
      url: 'https://minds.jcqhc.or.jp/common/summary/pdf/c00763.pdf',
    },
    {
      id: 'nice',
      kind: 'guideline',
      title: 'Fever in under 5s: assessment and initial management（NG143）Recommendations',
      publisher: '英国国立医療技術評価機構（NICE）',
      url: 'https://www.nice.org.uk/Guidance/Ng143/Chapter/Recommendations',
    },
    {
      id: 'aap2011',
      kind: 'research',
      title: 'Clinical Report: Fever and Antipyretic Use in Children',
      publisher: 'Sullivan JE, Farrar HC ほか. 米国小児科学会（AAP）, Pediatrics 127(3):580-587',
      year: '2011年',
      url: 'https://pure.psu.edu/en/publications/clinical-report-fever-and-antipyretic-use-in-children/',
      note: '論文の要旨（ペンシルベニア州立大学の研究データベース）',
    },
    {
      id: 'mhlw8000',
      kind: 'official',
      title: '子ども医療電話相談事業（#8000）について',
      publisher: '厚生労働省',
      url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/newpage_55223.html',
    },
    {
      id: 'mhlw8000r5',
      kind: 'statistics',
      title: '令和5年度 #8000情報収集分析事業【概要版】',
      publisher: '厚生労働省',
      year: '2023年度',
      url: 'https://www.mhlw.go.jp/content/10800000/001326154.pdf',
    },
    {
      id: 'kodomoqq',
      kind: 'guideline',
      title: 'こどもの救急（ONLINE-QQ）',
      publisher: '日本小児科学会 監修',
      url: 'https://kodomo-qq.jp/',
    },
  ],
  checked: '2026-11-30',
};
