import type { Topic } from '../types';

export const pillowCushionSleep: Topic = {
  slug: 'pillow-cushion-sleep',
  order: 21,
  category: 'sleep',
  ages: ['infant'],
  title: '授乳クッションや柔らかい枕・クッションの上で赤ちゃんを寝かせると危ない',
  description:
    '授乳クッション、ベビー用の枕、寝返り防止クッションなど、赤ちゃんの寝床に置く柔らかい物の危険を、米国消費者製品安全委員会（CPSC）の死亡の集計と規制、米国小児科学会の勧告、消費者庁・日本小児科学会の資料でまとめた。日本と米国で枕の扱いが違う点も載せている。',
  summary:
    '授乳クッションは授乳の間だけ使い、寝かせるのには使わない。赤ちゃんの寝床には、枕やクッションなど柔らかい物を置かない。',
  verdict:
    '米国では、授乳クッションでの死亡が2010〜2022年に**154件**報告され、うち**142件**は授乳クッションを寝るのに使っていた[cpsc_nursing]。米国小児科学会（AAP）は、授乳クッションを含む枕などの柔らかい物を、寝ている赤ちゃんの下に置くのは安全でないとしている[aap2022tr]。日本でも消費者庁が、寝返りでうつぶせになったときに柔らかい枕で顔が埋まる危険を挙げている[caa2016]。日本の消費者庁は枕を子ども用の固めの物にするよう勧めているが、1歳までを対象とするAAPの勧告は、寝床に枕を置かないとしている[caa2016, aap2022ps]。',
  confidence: 'clear',
  keywords: [
    '授乳クッション・枕と赤ちゃんの睡眠',
    '授乳クッション',
    '授乳枕',
    'ベビー枕',
    '赤ちゃんの枕',
    '新生児の枕',
    'ドーナツ枕',
    '寝返り防止クッション',
    '寝返り防止枕',
    'ベビーネスト',
    'ベッドインベッド',
    'クッションの上で寝る',
    '傾斜クッション',
    '吐き戻し防止クッション',
    '頭を高くして寝かせる',
    '窒息',
    'SIDS',
    '寝具',
  ],
  actions: [
    '授乳クッションは授乳の間だけ使う。赤ちゃんが寝たら、クッションから下ろしてベビーベッドなど硬く平らな場所に仰向けで寝かせる[aap2022tr, cpsc_nursing]',
    '授乳クッションに赤ちゃんを寝そべらせたり、もたれさせたりしない。授乳だけに使う[cpsc_nursing]',
    '赤ちゃんの寝床には、枕・クッション・ぬいぐるみなど柔らかい物を置かない。寝返りや転落を防ぐためのクッションも置かない[aap2022ps, handbook, cpsc_support]',
    '枕を使うなら子ども用の固めの物にする（日本の資料）。1歳までを対象とする米国の勧告では、寝床に置かない[caa2016, aap2022ps]',
    '吐き戻し対策で頭を高くしたり、傾斜のついたクッションに寝かせたりしない[aap2022ps, aap_parents, cpsc_support]',
  ],
  stats: [
    {
      label: '米国で報告された授乳クッションでの死亡',
      value: '154',
      unit: '件',
      note: '2010〜2022年。うち142件は寝るのに使っていた',
      sources: ['cpsc_nursing'],
    },
    {
      label: '米国で報告された乳児用の支えクッションでの死亡',
      value: '79',
      unit: '件以上',
      note: '2010〜2022年。8割超が生後3か月以下',
      sources: ['cpsc_support'],
    },
    {
      label: '日本で、寝ている間の突然死の記録に枕・クッションの記載があったもの',
      value: '10',
      unit: '件',
      note: '寝具の記載があった75件のうち',
      sources: ['numaguchi'],
    },
  ],
  keyChart: {
    title: '日本の乳児の、寝ている間の突然死の記録にあった寝具',
    unit: '件',
    bars: [
      { label: '掛けふとん', value: 30 },
      { label: '枕・クッション', value: 10, highlight: true },
      { label: '毛布', value: 6 },
      { label: 'タオルケット', value: 2 },
    ],
    caption:
      '日本小児科学会 予防のための子どもの死亡検証委員会の委員らが、2007年・2012年・2017〜2022年の人口動態統計を分析したもの。乳児の死亡15,098件のうち、寝ている間の突然死681件で、寝具の記載があった75件の内訳（主なもの）。記載のない例が多く、実際より少ない可能性があると著者は述べている。寝具が死亡の原因と判断された数ではない。',
    sources: ['numaguchi'],
  },
  sections: [
    {
      id: 'us',
      heading: '米国の死亡の報告と規制',
      paragraphs: [
        '米国消費者製品安全委員会（CPSC）は、2010〜2022年に授乳クッションに関わる死亡154件と、死亡に至らなかった事故88件を把握した[cpsc_nursing]。死亡のうち142件は、授乳クッションを赤ちゃんが寝るのに使っていた[cpsc_nursing]。これを受けて、2025年4月以降に製造される授乳クッションに一定の硬さを求め、赤ちゃんを固定するベルトを禁じ、「授乳クッションで寝かせたり、寝そべらせたりして赤ちゃんが亡くなっている」という警告表示を義務づけた[cpsc_nursing]。',
        '赤ちゃんを寝そべらせるための支えクッション（寝返り防止枕、傾斜のついた枕、寝そべり用の枕やマットなど）でも、2010〜2022年に少なくとも79件の死亡が報告され、8割超が生後3か月以下だった[cpsc_support]。CPSCは2025年5月から、硬さ、傾きを10度以下にすること、固定ベルトを付けないことを求めている[cpsc_support]。英国の政府機関も2025年12月、赤ちゃん用の睡眠枕が子どもの死亡に関わっているとして、1歳未満には使わないよう呼びかけた[uk_psa8]。',
      ],
    },
    {
      id: 'japan',
      heading: '日本の資料',
      paragraphs: [
        '消費者庁は、2010〜2014年の人口動態調査で0歳の就寝時の窒息死が160件あったことを示し、顔がマットレスなどに埋まったもの33件、ベッド上の衣類やクッションなどによるもの4件などを挙げている[caa2016]。そのうえで、敷き布団・マットレス・枕は子ども用の固めの物を使うよう勧め、柔らかい枕では寝返りでうつぶせになったときに顔が埋まる危険があるとしている[caa2016]。',
        '日本小児科学会も、首がすわる前や寝返りができない赤ちゃんについて、クッションや枕、寝具など周りにある物で窒息が起きると注意を呼びかけている[jps_handout]。こども家庭庁のハンドブックは、転落を防ぐためであっても、柔らかいクッションを赤ちゃんの周りに置かないよう勧めている[handbook]。',
      ],
    },
    {
      id: 'need',
      heading: 'そもそも赤ちゃんに枕は要るか',
      paragraphs: [
        'AAPは、枕やクッションをマットレスの代わりにしたり、マットレスの上に重ねたりするのは適切でないとし、赤ちゃんの寝床から枕など柔らかい物を離しておくよう求めている。AAPの寝床の勧告は1歳までが対象だ[aap2022ps]。日本の消費者庁は、枕は子ども用の固めの物を使うよう勧めており、枕を置くこと自体は否定していない[caa2016]。どちらも、柔らかい枕は避けるという点は同じだ。',
        '頭の形を整えるために枕やクッションを使うことについては、「頭の形（向き癖）とヘルメット」のページにまとめている。',
      ],
    },
    {
      id: 'claims',
      heading: 'よく聞く話は本当？',
      claims: [
        {
          text: '赤ちゃんにも枕が必要',
          rating: 'unsupported',
          body: '赤ちゃんに枕が必要だとする公的な勧告は、このページの出典にはない。AAPは寝床から枕など柔らかい物を離しておくよう求めている[aap2022ps]。日本の消費者庁も、枕は子ども用の固めの物を使うよう勧めているだけだ[caa2016]。',
          sources: ['aap2022ps', 'caa2016'],
        },
        {
          text: '授乳クッションは、そのまま寝かしつけにも使える',
          rating: 'contradicted',
          body: '米国の授乳クッションでの死亡154件のうち142件は、寝るのに使っていた[cpsc_nursing]。AAPも、授乳クッションを寝ている赤ちゃんの下に置くのは安全でないとしている[aap2022tr]。',
          sources: ['cpsc_nursing', 'aap2022tr'],
        },
        {
          text: '寝返り防止クッションで囲っておけば安全',
          rating: 'contradicted',
          body: 'こども家庭庁は、転落を防ぐためであっても柔らかいクッションを周りに置かないよう勧めている[handbook]。米国では、寝返り防止枕を含む寝そべらせる支えクッションで少なくとも79件の死亡が報告され、規制の対象になった[cpsc_support]。',
          sources: ['handbook', 'cpsc_support'],
        },
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '吐き戻しが多いので、頭を少し高くして寝かせたい',
          a: 'AAPは、胃食道逆流のある赤ちゃんも平らな所に仰向けで寝かせるよう勧めている。平らで傾きのない所に仰向けで寝ても、むせたり吐いた物を吸い込んだりする危険は増えないとしている[aap2022ps, aap_parents]。米国では、赤ちゃんを寝そべらせる支えクッションも傾きを10度以下にするよう規制され、寝かせるのに使うと死亡のおそれがあると表示させている[cpsc_support]。',
        },
        {
          q: '授乳クッションを授乳に使うのはいい？',
          a: 'CPSCは授乳クッションを、赤ちゃんも大人も起きている授乳の間だけに使う物としている。赤ちゃんが寝たときや大人が眠くなったときは、ベビーベッドなどに移すよう表示させている[cpsc_nursing]。',
        },
        {
          q: 'ドーナツ枕は？',
          a: 'AAPは、赤ちゃんの寝床に枕を含め柔らかい物を置かないよう求めている[aap2022ps]。ドーナツ枕で頭の形が整うかについては「頭の形（向き癖）とヘルメット」のページにまとめている。',
        },
      ],
    },
    {
      id: 'limits',
      heading: 'この結論の限界',
      paragraphs: [
        '死亡の数は米国の報告に基づき、すべての事故を拾えているわけではない[cpsc_nursing, cpsc_support]。報告された死亡は、製品のせいで亡くなったと判断された数ではない。日本の死亡の記録では寝具の記載がない例が多く、著者も実際より少ない可能性があるとしている[numaguchi]。',
        '日本の消費者庁は枕を固めの物にするよう勧め、AAPは1歳まで寝床から枕を離すよう勧めていて、書き方が違う[caa2016, aap2022ps]。枕の硬さごとに危険の大きさを比べた研究は、このページの出典にはない。',
      ],
    },
  ],
  sources: [
    {
      id: 'aap_parents',
      kind: 'organization',
      title: 'How to Keep Your Sleeping Baby Safe: AAP Policy Explained',
      publisher: '米国小児科学会（AAP） HealthyChildren.org',
      url: 'https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx',
    },
    {
      id: 'aap2022tr',
      kind: 'guideline',
      title:
        'Evidence Base for 2022 Updated Recommendations for a Safe Infant Sleeping Environment to Reduce the Risk of Sleep-Related Infant Deaths',
      publisher: 'Moon RY, et al. 米国小児科学会（AAP）. Pediatrics',
      year: '2022年',
      url: 'https://doi.org/10.1542/peds.2022-057991',
    },
    {
      id: 'aap2022ps',
      kind: 'guideline',
      title: 'Sleep-Related Infant Deaths: Updated 2022 Recommendations for Reducing Infant Deaths in the Sleep Environment',
      publisher: '米国小児科学会（AAP）. Pediatrics',
      year: '2022年',
      url: 'https://publications.aap.org/pediatrics/article/150/1/e2022057990/188304/Sleep-Related-Infant-Deaths-Updated-2022',
    },
    {
      id: 'cpsc_nursing',
      kind: 'official',
      title: 'Safety Standard for Nursing Pillows（最終規則）',
      publisher: '米国消費者製品安全委員会（CPSC）. Federal Register 89 FR 85388',
      year: '2024年10月',
      url: 'https://www.govinfo.gov/content/pkg/FR-2024-10-25/html/2024-24403.htm',
    },
    {
      id: 'cpsc_support',
      kind: 'official',
      title: 'Safety Standard for Infant Support Cushions（最終規則）',
      publisher: '米国消費者製品安全委員会（CPSC）. Federal Register 89 FR 87467',
      year: '2024年11月',
      url: 'https://www.govinfo.gov/content/pkg/FR-2024-11-04/html/2024-25181.htm',
    },
    {
      id: 'uk_psa8',
      kind: 'official',
      title: 'Product Safety Alert: Baby Sleep Pillows (PSA8)',
      publisher: '英国 製品安全基準局（OPSS）',
      year: '2025年12月',
      url: 'https://www.gov.uk/product-safety-alerts-reports-recalls/product-safety-alert-baby-sleep-pillows-psa8',
    },
    {
      id: 'caa2016',
      kind: 'official',
      title: '０歳児の就寝時の窒息死に御注意ください！',
      publisher: '消費者庁',
      year: '2016年10月',
      url: 'https://www.gov-online.go.jp/policies/policy/consumer_safety/release/pdf/161024kouhyou_1.pdf',
    },
    {
      id: 'jps_handout',
      kind: 'organization',
      title: '家庭での事故（傷害）予防のポイント',
      publisher: '日本小児科学会 こどもの生活環境改善委員会',
      url: 'https://www.jpeds.or.jp/uploads/files/sho_jiko_g_04.pdf',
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
      id: 'numaguchi',
      kind: 'research',
      title: '【参考資料】わが国の乳児の睡眠関連死と寝具の関係について ～人口動態統計の解析より～',
      publisher: '沼口敦ほか（厚生労働科学研究「子どもの死を検証し予防に活かす包括的制度を確立するための研究」巻末資料）',
      url: 'https://mhlw-grants.niph.go.jp/system/files/report_pdf/202427002A-kanmatsu1.pdf',
    },
  ],
  checked: '2026-12-06',
};
