import type { Topic } from '../types';

export const daycare: Topic = {
  slug: 'daycare-development',
  order: 54,
  title: '保育園が愛着や発達を損なうという根拠は弱い',
  description:
    '保育園に通うことが子どもの愛着や発達に悪影響を与えるか。米国の大規模追跡研究と日本の研究から見ると、保育そのものによる害の根拠は弱く、家庭の要因の影響のほうが大きい。日本では、0歳後半から集団保育に通った子のほうが3歳で発達の遅れの目安に当てはまる割合が低かった調査や、一部の家庭の子どもで保育園がプラスに働いた研究がある。',
  summary: '保育園に通うこと自体が愛着や発達を損なう根拠は弱い。影響は家庭のほうが大きく、日本では保育園がプラスに働いた研究もある。',
  verdict:
    '米国の大規模な追跡研究では、保育のどの側面よりも、**家庭の要因（親の学歴・収入・関わり方など）のほうが全体として強く**子どもの発達に関係していた[nichd]。日本の大規模な追跡調査では、生後6か月〜1歳に集団保育を始めて3歳まで続けた子は、通わなかった子より、3歳で発達の遅れの目安に当てはまる割合が低かった[kanamori2024]。保育園に通うことで学歴の低い母親の子どもの言葉の発達がよくなり、多動や攻撃性が減ったという日本の研究もある[yamaguchi2018]。ただし米国では、週30時間以上の保育で保育者から見た問題行動がやや多いという結果もあり[nichd]、関係は家庭や保育の質によって違う[nichd]。',
  confidence: 'likely',
  category: 'growth',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['保育園と発達・愛着', '保育所', '預ける', '共働き', '3歳児神話', '三歳児神話', '愛着', 'アタッチメント', '発達', 'かわいそう', '育休', '0歳入園', '祖父母に預ける'],
  actions: [
    '保育園に通うこと自体を心配しすぎなくてよい。発達との関係は家庭の要因のほうが大きい[nichd]',
    '家にいる時間に、子どもの反応に応えて関わることを大事にする[nichd]',
    '園を選ぶときは保育の質も見る（質が高いと認知・言語がやや良い）[nichd]',
  ],
  stats: [
    {
      label: '最も強い予測因子',
      value: '家庭',
      note: '親の学歴・収入・関わり方・家庭環境（米国の追跡研究）',
      sources: ['nichd'],
    },
    {
      label: '3歳でコミュニケーションの発達の目安を下回った割合（集団保育あり／なし）',
      value: '2.1／5.7',
      unit: '%',
      note: '日本のエコチル調査。生後6か月〜1歳に保育を始めて3歳まで続けた13,674人と、通わなかった26,220人',
      sources: ['kanamori2024'],
    },
  ],
  sections: [
    {
      id: 'research',
      heading: '研究の結果',
      findings: [
        {
          direction: 'mixed',
          title: '不安定な愛着との関係は、母親の敏感さが低い場合に見られた（米国）',
          body: '保育の質が低いことや、週10時間を超える保育が不安定な愛着と結びついたのは、母親が子どもとのやりとりで見せる敏感さが低い場合だった。',
          sources: ['nichd'],
        },
        {
          direction: 'supports',
          title: '保育の質が高いと3歳までの認知・言語がやや良い（米国）',
          body: 'ただし、その関係は強いものではなく、家庭の要因より小さかった。',
          sources: ['nichd'],
        },
        {
          direction: 'against',
          title: '週30時間以上の保育で問題行動がやや多い（米国）',
          body: '4歳半までに平均で週30時間以上の保育を受けた子は、4歳と幼稚園の時点で、保育者の評価による問題行動がやや多く見られた。治療が必要なレベルの問題行動とは関係がなかった。また、母親が評価した家庭での問題行動とは関係がなかった。',
          sources: ['nichd'],
        },
        {
          direction: 'mixed',
          title: '15歳まで追うと、質の良い面も長時間の面も小さく残っていた（米国）',
          body: '同じ追跡研究で15歳時点を調べた論文では、質の高い保育を受けた子ほど学力などのテストの成績が高く、本人が答えた問題行動も少なかった。一方、親族以外による保育の時間が長かった子ほど、危険を冒す行動や衝動性が多かった。関係の大きさは、幼いころに見られたものと同じくらいだった。',
          sources: ['vandell2010'],
        },
        {
          direction: 'supports',
          title: '日本：0歳後半からの集団保育で、3歳の発達の遅れの目安に当てはまる子が少なかった',
          body: '日本の大規模な追跡調査（エコチル調査）の39,894人を分析した研究で、生後6か月〜1歳に集団保育を始めて3歳まで続けた13,674人と、通わなかった26,220人を比べた。保護者が答える発達の質問票（ASQ-3）で、発達の遅れの可能性を示す目安（カットオフ値）を下回った子の割合は、生後6か月では差がなかった。3歳では5つの領域すべてで保育の群のほうが少なく、たとえばコミュニケーションは2.1%と5.7%、個人・社会は1.7%と5.1%だった。',
          sources: ['kanamori2024'],
        },
        {
          direction: 'supports',
          title: '日本：保育園の利用で一部の子どもの発達が改善',
          body: '地域ごとに保育所の整備が進んだ時期の違いを利用した分析で、学歴の低い母親の子どもでは言葉の発達が改善し、多動・不注意・攻撃性が減った。その母親の育児の質や幸福感も改善していた。',
          sources: ['yamaguchi2018'],
        },
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '0歳から預けるのは早すぎる？',
          a: '日本のエコチル調査では、生後6か月〜1歳に集団保育を始めて3歳まで続けた子は、通わなかった子より、3歳で発達の遅れの目安を下回る割合が5つの領域すべてで低かった[kanamori2024]。米国の追跡研究では、不安定な愛着が多かったのは、母親の敏感さが低く、かつ保育の質が低い場合や週10時間を超える保育の場合だった[nichd]。0歳で預けるときの睡眠中の安全は「保育園と家庭、寝ている間の安全」で扱っている。',
        },
        {
          q: '保育園と祖父母（親族）に預けるのでは、違いはある？',
          a: '米国の追跡研究は、保育所に通った子を、保育所以外の、母親以外による保育を受けた子と比べている。保育所の子は認知・言語の発達がやや良い一方、保育中と幼稚園での問題行動もやや多かった[nichd]。祖父母に預けた場合だけを取り出した比較ではなく、この研究で見つかった関係の多くは小さいか中程度だった[nichd]。',
        },
        {
          q: '保育園に通えば、どの子も言葉が伸びる？',
          a: '日本の研究の要旨は、保育園の利用で言葉の発達がよくなり、多動や攻撃性が減った対象として、学歴の低い母親の子どもを挙げている[yamaguchi2018]。学歴の高い母親の子どもでの結果は、このページでは扱っていない。米国の研究では、保育の質と認知・言語の発達の関係は強いものではなかった[nichd]。',
        },
      ],
    },
    {
      id: 'limits',
      heading: 'この結論の限界',
      bullets: [
        '米国の追跡研究は、研究機関自身が、保育の経験と発達との「関係」を示せるだけで、保育が結果の原因だとは言えないとしている[nichd]。対象の家族は全米を代表する標本ではない。報告書は過去の情報として掲載されている[nichd]。米国の研究なので、日本とは保育制度が違う点に注意がいる。',
        '15歳時点の論文も、実験ではない観察研究で、示せるのは統計的な関係だとしている[vandell2010]。',
        '日本の保育所整備の研究は、地域ごとに整備の時期が違うことを利用した分析で、効果が示されたのは特定の家庭の子どもだった[yamaguchi2018]。すべての子どもに同じ効果があるとは言えない。',
        'エコチル調査の分析は、くじで分けた比較ではない追跡調査の結果だ。著者は、参加が任意で健康に関する知識や判断力（ヘルスリテラシー）が高い親にかたよった可能性、ASQ-3が総合的な発達検査ではなく養育者が答えるふるい分けの質問票であること、データが約10年前のものであることを限界に挙げている[kanamori2024]。',
        'このため確かさは「おおむね」としている。保育施設での睡眠中の事故については「睡眠中の事故とSIDS」で扱っている。',
      ],
    },
  ],
  sources: [
    {
      id: 'nichd',
      kind: 'research',
      title: 'The NICHD Study of Early Child Care and Youth Development (SECCYD): Findings for Children up to Age 4½ Years',
      publisher: '米国国立小児保健発達研究所（NICHD）',
      year: '2006年',
      url: 'https://www.nichd.nih.gov/sites/default/files/publications/pubs/documents/seccyd_06.pdf',
    },
    {
      id: 'vandell2010',
      kind: 'research',
      title: 'Do Effects of Early Child Care Extend to Age 15 Years? Results From the NICHD Study of Early Child Care and Youth Development',
      publisher: 'Vandell DL ほか, Child Development 81(3):737–756',
      year: '2010年',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2938040/',
    },
    {
      id: 'kanamori2024',
      kind: 'research',
      title: "Group childcare has a positive impact on child development from the Japan Environment and Children's Study",
      publisher: 'Kanamori K ほか, Scientific Reports 14:29550',
      year: '2024年',
      url: 'https://www.nature.com/articles/s41598-024-81343-9',
    },
    {
      id: 'yamaguchi2018',
      kind: 'research',
      title: 'How does early childcare enrollment affect children, parents, and their interactions?',
      publisher: 'Yamaguchi S, Asai Y, Kambayashi R. Labour Economics 55:56–71',
      year: '2018年',
      url: 'https://econpapers.repec.org/RePEc:eee:labeco:v:55:y:2018:i:c:p:56-71',
    },
  ],
  checked: '2026-12-01',
};
