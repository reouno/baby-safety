import type { Topic } from '../types';

export const daycare: Topic = {
  slug: 'daycare-development',
  order: 10,
  title: '保育園と発達・愛着',
  description:
    '保育園に通うことが子どもの愛着や発達に悪影響を与えるか。米国の大規模追跡研究と日本の研究から見ると、保育そのものによる害の根拠は弱く、家庭の要因の影響のほうが大きい。日本では一部の家庭の子どもで保育園がプラスに働いた研究があります。',
  summary: '保育園に通うこと自体が愛着や発達を損なう根拠は弱い。影響は家庭のほうが大きく、日本では保育園がプラスに働いた研究もある。',
  verdict:
    '米国の大規模な追跡研究では、保育を利用したこと自体よりも**家庭の要因（親の関わり方など）のほうが一貫して強く**子どもの発達に関係していました[nichd]。日本の研究では、保育園に通うことで学歴の低い母親の子どもの言葉の発達がよくなり、多動や攻撃性が減っていました[yamaguchi2018]。ただし長時間の保育でやや問題行動が増えたという結果もあり、効果は家庭や保育の質によって違います[nichd]。',
  confidence: 'likely',
  category: 'growth',
  ages: ['infant', 'toddler', 'preschool'],
  keywords: ['保育所', '預ける', '共働き', '3歳児神話', '三歳児神話', '愛着', 'アタッチメント', '発達', 'かわいそう', '育休', '0歳入園', '祖父母に預ける'],
  actions: [
    '「保育園に預けると愛着が育たない」と心配しすぎなくてよい[nichd]',
    '家にいる時間に、子どもの反応に応えて関わることを大事にする[nichd]',
    '園を選ぶときは保育の質も見る（質が高いと認知・言語がやや良い）[nichd]',
  ],
  stats: [
    {
      label: '最も強い予測因子',
      value: '家庭',
      note: '親の学歴・収入・関わり方・家庭環境',
      sources: ['nichd'],
    },
  ],
  sections: [
    {
      id: 'research',
      heading: '研究の結果',
      findings: [
        {
          direction: 'supports',
          title: '愛着の鍵は保育より母親の敏感さ（米国）',
          body: '保育の利用そのものは愛着の安定と関係がなく、母親の敏感さが低い場合に限って、週10時間を超える保育で不安定な愛着のリスクが上がりました。',
          sources: ['nichd'],
        },
        {
          direction: 'supports',
          title: '保育の質が高いと3歳までの認知・言語がやや良い（米国）',
          body: 'ただし、その影響は家庭の要因より小さいものでした。',
          sources: ['nichd'],
        },
        {
          direction: 'against',
          title: '週30時間を超える保育で問題行動がやや多い（米国）',
          body: '4歳と幼稚園の時点で、保育者の評価による問題行動がやや多く見られました。治療が必要なレベルではありません。',
          sources: ['nichd'],
        },
        {
          direction: 'supports',
          title: '日本：保育園の利用で一部の子どもの発達が改善',
          body: '地域ごとの保育所の整備の差を利用した分析で、学歴の低い母親の子どもでは言葉の発達が改善し、多動・不注意・攻撃性が減りました。母親の育児の質や幸福感も改善していました。',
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
          a: '米国の追跡研究の報告書は、預け始めた年齢ごとの結果を示していません[nichd]。この研究では、保育の利用そのものは愛着の安定と関係がなく、母親の敏感な関わりのほうが鍵でした[nichd]。0歳で預けるときの睡眠中の安全は「保育園と家庭、寝ている間の安全」で扱っています。',
        },
        {
          q: '保育園と祖父母（親族）に預けるのでは、違いはある？',
          a: '米国の追跡研究では、保育所での保育を多く経験した子どもは、認知・言語の発達がやや良い一方、問題行動もやや多く見られました[nichd]。ただし、この研究で見つかった関係の多くは小さいか中程度でした[nichd]。',
        },
        {
          q: '保育園に通えば、どの子も言葉が伸びる？',
          a: '日本の研究で、保育園の利用による言葉の発達や行動の改善がはっきり示されたのは、学歴の低い母親の子どもでした[yamaguchi2018]。米国の研究でも、保育の質と認知・言語の発達の関係は強いものではありませんでした[nichd]。',
        },
      ],
    },
    {
      id: 'limits',
      heading: 'この結論の限界',
      paragraphs: [
        '米国の追跡研究は日本とは保育制度が違い、研究機関自身も過去の情報として掲載しています[nichd]。日本の研究は特定の家庭で効果が大きいことを示しており、すべての子どもに同じ効果があるとは言えません[yamaguchi2018]。そのため確かさは「おおむね」としています。',
        '保育施設での睡眠中の事故については「睡眠中の事故とSIDS」で扱っています。',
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
      id: 'yamaguchi2018',
      kind: 'research',
      title: 'How does early childcare enrollment affect children, parents, and their interactions?',
      publisher: 'Yamaguchi S, Asai Y, Kambayashi R. Labour Economics 55:56–71',
      year: '2018年',
      url: 'https://econpapers.repec.org/RePEc:eee:labeco:v:55:y:2018:i:c:p:56-71',
    },
  ],
  checked: '2026-11-30',
};
