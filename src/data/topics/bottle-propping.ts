import type { Topic } from '../types';

export const bottlePropping: Topic = {
  slug: 'bottle-propping',
  order: 23,
  category: 'food',
  ages: ['infant'],
  title: '哺乳びんは立てかけず、抱いて少し起こした姿勢で飲ませる',
  description:
    '寝かせたまま哺乳びんでミルクを飲ませること、タオルなどで哺乳びんを立てかけて飲ませることの危険を、米国小児科学会・米国疾病対策センター（CDC）・英国NHS・米国消費者製品安全委員会（CPSC）の資料と中耳の研究でまとめた。飲んだ後に仰向けで寝かせてよいかも載せている。',
  summary:
    '哺乳びんは大人が持ち、赤ちゃんを抱いて少し起こした姿勢で飲ませる。立てかけたまま離れない。飲んだ後は仰向けで寝かせてよい。',
  verdict:
    '米国小児科学会（AAP）、米国疾病対策センター（CDC）、英国の国民保健サービス（NHS）はいずれも、哺乳びんを立てかけて赤ちゃんに一人で飲ませないよう求めている。3者ともむせて息が詰まる危険を挙げ、AAPとCDCは中耳炎も、CDCは虫歯も挙げている[aap_bottle, cdc_bottle, nhs_bottle]。NHSは抱いて少し起こした姿勢で飲ませるよう勧めている[nhs_bottle]。仰向けで飲ませると中耳炎になるかは、**小さな研究しかない**。仰向けで飲んだ後に鼓膜の動きが悪くなる子が多かったという研究はあるが、中耳炎そのものを調べたものではない[tully1995]。一方、飲んだ後に仰向けで寝かせると吐いた物で窒息しやすくなるという心配については、AAPは平らな所に仰向けで寝かせても危険は増えないとしている[aap2022ps]。',
  confidence: 'likely',
  keywords: [
    '哺乳びんの立てかけと寝かせ飲み',
    '寝かせ飲み',
    '寝ながらミルク',
    '仰向けでミルク',
    '寝たままミルク',
    '哺乳瓶',
    '哺乳びん',
    '哺乳瓶を立てかける',
    'ハンズフリー授乳',
    '哺乳瓶ホルダー',
    'セルフ授乳',
    'ミルクの姿勢',
    '授乳の姿勢',
    '中耳炎',
    '吐き戻し',
    '誤嚥',
    'げっぷ',
    'ミルク虫歯',
    '添い乳',
  ],
  actions: [
    '哺乳びんは大人が手で持ち、赤ちゃんを抱いて少し起こした姿勢で飲ませる[nhs_bottle, mhlw_guide, cpsc_selffeed]',
    'タオルやクッション、専用のホルダーで哺乳びんを立てかけて、一人で飲ませない[aap_bottle, cdc_bottle, cpsc_selffeed]',
    '哺乳びんをくわえたまま寝かせない。寝床に哺乳びんを持ち込まない[aap_bottle, cdc_bottle]',
    '飲み終わったらげっぷをさせ、寝かせるときは仰向けで[handbook]',
  ],
  stats: [
    {
      label: '仰向けで飲んだ後、鼓膜の動きに異常が出た子',
      value: '59.6',
      unit: '%',
      note: '57人中34人。少し起こした姿勢では33人中5人（15%）',
      sources: ['tully1995'],
    },
  ],
  keyChart: {
    title: 'ミルクを飲んだ後に鼓膜の動きに異常が出た子の割合（生後7〜24か月の健康な90人）',
    unit: '%',
    bars: [
      { label: '仰向けで飲んだ', value: 59.6, highlight: true },
      { label: '少し起こした姿勢で飲んだ', value: 15 },
    ],
    caption:
      '鼓膜の動き（ティンパノグラム）を飲んだ直後に測ったもの。異常が出た子の多くは、少し起こした姿勢かうつぶせで15分ほどたつと元に戻った。中耳炎になったかどうかを調べた研究ではない。',
    sources: ['tully1995'],
  },
  sections: [
    {
      id: 'propping',
      heading: '哺乳びんの立てかけが勧められない理由',
      paragraphs: [
        'AAPは、哺乳びんを立てかけて飲ませないよう求め、むせて息が詰まる危険に加え、中耳炎の危険を高めるとしている[aap_bottle]。CDCも、哺乳びんを立てかけたり口に入れたままにしたりすると、息が詰まる危険、中耳炎、虫歯につながりうるとしている[cdc_bottle]。NHSは、赤ちゃんを近くに抱いて少し起こした姿勢で飲ませ、むせることがあるため立てかけた哺乳びんで一人で飲ませないよう勧めている[nhs_bottle]。',
        'CPSCは2026年1月、哺乳びんを固定して赤ちゃんが一人で飲めるようにする枕型の製品について、ネット通販で売られていた4ブランドを挙げ、哺乳びんが危ない角度で固定されてミルクを吸い込み、窒息して重いけがや死亡につながるおそれがあるとして、すぐに使うのをやめるよう呼びかけた[cpsc_selffeed]。あわせて、枕や毛布などで哺乳びんを立てかけないこと、哺乳びんで飲ませるときは常に赤ちゃんを抱いてよく見ていることを求めている[cpsc_selffeed]。',
        '日本の厚生労働省の「授乳・離乳の支援ガイド」は、育児用ミルクで授乳するときも、しっかり抱いて優しく声をかけるなどの支援を勧めている[mhlw_guide]。哺乳びんの立てかけについて書いた日本の公的な資料や、事故の数は、このページの出典にはない。',
      ],
    },
    {
      id: 'ear',
      heading: '仰向けで飲ませると中耳炎になるのか',
      paragraphs: [
        '生後7〜24か月の健康な90人を調べた研究では、仰向けで飲んだ子の59.6%に飲んだ直後の鼓膜の動きの異常が見られ、少し起こした姿勢で飲んだ子（15%）より多かった[tully1995]。ただ、異常が出た子の多くは少し起こした姿勢かうつぶせで15分ほどたつと元に戻っており、中耳炎になったかどうかは調べていない[tully1995]。',
        'イスラエルの2つの母子保健クリニックで、一方では頭を起こした（縦抱きに近い）姿勢で飲ませるよう母親に指導し、もう一方では指導しなかった研究では、指導した側で、保護者が報告した医師の診断による中耳炎などの耳の病気が少なかった[avital2018]。ただ、クリニック単位で分けた比較で、くじ引きで一人ひとりを割り付けておらず、目隠しもしておらず、結果も保護者の報告によるため、強い根拠とは言えない[avital2018]。',
      ],
    },
    {
      id: 'after',
      heading: '飲んだ後、仰向けで寝かせてよいか',
      paragraphs: [
        'AAPは、平らで傾きのない所に仰向けで寝ても、胃食道逆流のある赤ちゃんを含め、むせたり吐いた物を吸い込んだりする危険は増えないとして、仰向けで寝かせるよう勧めている[aap2022ps, aap_parents]。こども家庭庁のハンドブックは、授乳の後はげっぷをさせてから寝かせるよう勧めている[handbook]。',
        '「寝かせて飲ませる」ことと「飲んだ後に仰向けで寝かせる」ことは別の話だ。飲ませている間は抱いて少し起こし、飲み終わってげっぷをさせたら仰向けで寝かせる、という順番になる。仰向け寝については「睡眠中の事故とSIDS」のページにまとめている。',
      ],
    },
    {
      id: 'caries',
      heading: '哺乳びんをくわえたまま寝ることと虫歯',
      paragraphs: [
        'AAPは、歯が生え始めたころは特に、ミルクの入った哺乳びんを吸いながら寝入らせないよう求め、口にたまったミルクで重い虫歯（哺乳びんう蝕）になりうるとしている[aap_bottle]。CDCも、哺乳びんを持たせたまま寝床に入れないよう勧め、ミルクが歯のまわりにたまって虫歯になりうるとしている[cdc_bottle]。虫歯の予防は「虫歯とフッ素」のページにまとめている。',
      ],
    },
    {
      id: 'claims',
      heading: 'よく聞く話は本当？',
      claims: [
        {
          text: '仰向けでミルクを飲ませると中耳炎になる',
          rating: 'unsupported',
          body: 'AAPは哺乳びんの立てかけが中耳炎の危険を高めるとしている[aap_bottle]。ただ、飲ませる姿勢と中耳炎の関係を調べた研究は小さく、仰向けで飲んだ後に鼓膜の動きが一時的に悪くなることを示したものや、頭を起こして飲ませるよう指導した側で中耳炎が少なかったという、くじ引きで割り付けていない比較にとどまる[tully1995, avital2018]。仰向けで飲ませると中耳炎になると言い切れる根拠はない。',
          sources: ['aap_bottle', 'tully1995', 'avital2018'],
        },
        {
          text: '手が離せないときは、タオルで哺乳びんを支えておけばいい',
          rating: 'contradicted',
          body: 'AAP、CDC、NHSはいずれも哺乳びんを立てかけて飲ませないよう求めている[aap_bottle, cdc_bottle, nhs_bottle]。CPSCも、哺乳びんで飲ませるときは常に抱いてよく見ているよう求めている[cpsc_selffeed]。',
          sources: ['aap_bottle', 'cdc_bottle', 'nhs_bottle', 'cpsc_selffeed'],
        },
        {
          text: '吐いた物で窒息するから、飲んだ後は横向きやうつぶせで寝かせる',
          rating: 'contradicted',
          body: 'AAPは、平らな所に仰向けで寝ても吐いた物を吸い込む危険は増えないとして、胃食道逆流のある赤ちゃんも含め仰向けで寝かせるよう勧めている[aap2022ps, aap_parents]。',
          sources: ['aap2022ps'],
        },
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '夜中のミルクも、毎回抱いて飲ませないとだめ？',
          a: 'AAPやCDCは、夜かどうかに関係なく哺乳びんを立てかけて飲ませないよう求めている[aap_bottle, cdc_bottle]。夜中に赤ちゃんを抱いたまま大人が寝てしまう危険については、「ソファでの睡眠と抱っこ中の寝落ち」のページにまとめている。',
        },
        {
          q: '添い乳（寝ながら母乳を飲ませる）は？',
          a: '東京都が首都圏の保護者3,000人に行った調査では、添い乳で赤ちゃんを体で圧迫した・しそうになった例が6件あった[tokyo_hiyari2018]。AAPは、授乳などで大人用ベッドに入れたら、大人が寝る前に赤ちゃん用の寝床に戻すよう勧めている。寝てしまうかもしれないなら枕や毛布などをどけ、寝てしまったら目が覚めたらすぐ戻すよう求めている[aap_parents]。',
        },
        {
          q: '赤ちゃんが自分で哺乳びんを持てるようになったら？',
          a: '何か月から一人で飲ませてよいかを示した資料は、このページの出典にはない。AAPは、歯が生え始めたころは特に、哺乳びんを吸いながら寝入らせないよう求めている[aap_bottle]。CPSCは、赤ちゃんに大人の見ていないところで飲ませないよう求めている[cpsc_selffeed]。',
        },
      ],
    },
    {
      id: 'limits',
      heading: 'この結論の限界',
      paragraphs: [
        '哺乳びんの立てかけを避けるよう求める勧告は、米国と英国の公的機関・学会のものだ[aap_bottle, cdc_bottle, nhs_bottle, cpsc_selffeed]。立てかけでどれくらい事故が起きているかの数は、日本のものも海外のものも、このページの出典にはない。',
        '飲ませる姿勢と耳の関係を調べた研究は、小さな研究や、くじ引きで割り付けていない比較で、中耳炎そのものの差を確かに示したものではない[tully1995, avital2018]。',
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
      id: 'aap_bottle',
      kind: 'organization',
      title: 'Practical Bottle Feeding Tips',
      publisher: '米国小児科学会（AAP） HealthyChildren.org',
      url: 'https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/Practical-Bottle-Feeding-Tips.aspx',
    },
    {
      id: 'cdc_bottle',
      kind: 'official',
      title: 'About Feeding From a Bottle',
      publisher: '米国疾病対策センター（CDC）',
      year: '2026年3月',
      url: 'https://www.cdc.gov/infant-toddler-nutrition/bottle-feeding/',
    },
    {
      id: 'nhs_bottle',
      kind: 'official',
      title: 'Bottle feeding your baby',
      publisher: '英国 国民保健サービス（NHS）',
      url: 'https://www.nhs.uk/best-start-in-life/baby/feeding-your-baby/bottle-feeding/bottle-feeding-your-baby/',
    },
    {
      id: 'cpsc_selffeed',
      kind: 'official',
      title: 'CPSC Warns Consumers to Immediately Stop Using Infant Self-Feeding Pillows Due to Risk of Serious Injury or Death from Aspiration and Suffocation',
      publisher: '米国消費者製品安全委員会（CPSC）',
      year: '2026年1月',
      url: 'https://www.cpsc.gov/Newsroom/News-Releases/2026/CPSC-Warns-Consumers-to-Immediately-Stop-Using-Infant-Self-Feeding-Pillows-Due-to-Risk-of-Serious-Injury-or-Death-from-Aspiration-and-Suffocation',
    },
    {
      id: 'tully1995',
      kind: 'research',
      title: 'Abnormal tympanography after supine bottle feeding',
      publisher: 'Tully SB, Bar-Haim Y, Bradley RL. Journal of Pediatrics 126(6):S105–11',
      year: '1995年',
      url: 'https://pubmed.ncbi.nlm.nih.gov/7776069/',
    },
    {
      id: 'avital2018',
      kind: 'research',
      title: 'Feeding young infants with their head in upright position reduces respiratory and ear morbidity',
      publisher: 'Avital A, Donchin M, Springer C, Cohen S, Danino E. Scientific Reports 8:6588',
      year: '2018年',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5920104/',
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
      id: 'mhlw_guide',
      kind: 'guideline',
      title: '授乳・離乳の支援ガイド',
      publisher: '厚生労働省',
      year: '2019年3月',
      url: 'https://www.mhlw.go.jp/content/11908000/000496257.pdf',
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
      id: 'tokyo_hiyari2018',
      kind: 'official',
      title: 'ヒヤリ・ハット調査「乳幼児の寝ているときの危険」調査報告書',
      publisher: '東京都生活文化局',
      year: '2018年',
      url: 'https://www.shouhiseikatu.metro.tokyo.lg.jp/anzen/hiyarihat/documents/houkokusyo-neteirutoki.pdf',
    },
  ],
  checked: '2026-12-06',
};
