import type { Topic } from '../types';

export const tongueTie: Topic = {
  slug: 'tongue-tie',
  order: 57,
  category: 'health',
  ages: ['infant'],
  title: '舌小帯短縮症は切るべき？',
  description:
    '舌小帯（舌の裏のすじ）が短いと言われたら、切ったほうがいいのか。Cochraneレビューと日本小児歯科学会の見解をもとに、授乳や発音への影響、切開（舌小帯切開・切除）の効果の根拠をまとめています。',
  summary:
    '切ると母親の乳首の痛みは短期間やわらぐが、赤ちゃんの飲み方がよくなるかははっきりしない。明らかな哺乳の障害がなければ切る必要はなく、発音は5歳以降に判断する。',
  verdict:
    '舌小帯の切開で、授乳中の**母親の乳首の痛みは短い期間やわらぎます**が、**赤ちゃんの飲み方が良くなるという一貫した結果は出ていません**[cochrane_frenotomy]。日本小児歯科学会は、明らかな哺乳障害がなければ切る必要はなく、発音への影響は5歳以降に判断すればよいとしています[jspd_tongue]。SNSなどで睡眠時無呼吸や口の機能にも効くとうたわれていますが、学会は効果に疑問が多いとしています[jspd_tongue]。',
  confidence: 'likely',
  keywords: [
    '舌小帯',
    'ぜつしょうたい',
    '舌小帯短縮症',
    '舌小帯切除',
    '舌小帯切開',
    '舌癒着症',
    'タングタイ',
    'tongue-tie',
    '舌のすじ',
    '舌の裏',
    'ハート型の舌',
    '舌切り',
    '授乳がうまくいかない',
    '乳首が痛い',
    '吸着',
    'ラッチ',
    '滑舌',
    'かつぜつ',
    '発音',
    'サ行',
    'ラ行',
    '上唇小帯',
    'レーザー',
  ],
  actions: [
    '授乳がうまくいかないときは、まず授乳の姿勢や吸わせ方を、助産師・産科・小児科に相談する。原因の多くは舌小帯以外にある[jspd_tongue]',
    '明らかな哺乳の障害がなければ、舌小帯は切らなくてよい[jspd_tongue]',
    '発音（滑舌）への影響は、5歳以降に判断すれば間に合う。2〜4歳で急いで切る必要はない[jspd_tongue]',
    '切るかどうか決める前に、かかりつけの小児科や小児歯科専門医の意見を聞く[jspd_tongue]',
    '舌小帯の手術は保険診療で受けられる。高額な自費診療を勧められたら、別の医師の意見も聞く[jspd_tongue, jspd_oral]',
  ],
  stats: [
    {
      label: '舌小帯短縮症がある新生児',
      value: '4〜11',
      unit: '%',
      sources: ['cochrane_frenotomy'],
    },
    {
      label: '切開の効果を調べたくじ引きの試験',
      value: '5試験・302',
      unit: '人',
      note: '生後3か月未満の赤ちゃん',
      sources: ['cochrane_frenotomy'],
    },
    {
      label: '母親の乳首の痛みの変化（10点満点）',
      value: '-0.7',
      unit: '点',
      note: '3試験212人の統合。短期間の効果',
      sources: ['cochrane_frenotomy'],
    },
    {
      label: '発音への影響を判断する時期',
      value: '5歳以降',
      note: '構音（発音）の発達が終わってから',
      sources: ['jspd_tongue'],
    },
  ],
  sections: [
    {
      id: 'what',
      heading: '舌小帯短縮症とは',
      paragraphs: [
        '舌小帯は、舌の裏と口の底をつなぐすじです。これが短かったり舌の先近くについていたりして、舌の動きが制限されている状態を舌小帯短縮症（舌癒着症、タングタイ）と呼びます。新生児の4〜11%に見られます[cochrane_frenotomy]。',
        '舌を前に出すと、すじに引っぱられて舌の先がハート型にくぼむことがあります[jspd_tongue]。授乳がうまくいかない、母親の乳首が痛いといった問題との関係が言われてきました[cochrane_frenotomy]。',
        '日本小児歯科学会は2024年に、SNSなどで授乳や発音だけでなく口の機能や睡眠時無呼吸にも効くとうたわれて切る件数が急に増え、学会に問い合わせが多く寄せられていると述べています[jspd_tongue]。',
      ],
    },
    {
      id: 'feeding',
      heading: '授乳への効果：研究の結果',
      paragraphs: [
        '生後3か月未満の赤ちゃんで、切る群と切らない群にくじ引きで分けた5つの試験（302人）を、Cochraneがまとめています[cochrane_frenotomy]。',
      ],
      findings: [
        {
          direction: 'supports',
          title: '母親の乳首の痛みは短期間やわらいだ',
          body: '3つの試験（212人）をまとめると、10点満点の痛みが0.7点下がりました。別の1試験（58人）でも痛みが減りました。ただし短い期間の効果です。',
          sources: ['cochrane_frenotomy'],
        },
        {
          direction: 'against',
          title: '赤ちゃんの飲み方は、一貫して良くならなかった',
          body: '2つの試験（155人）をまとめると、10点満点の哺乳の評価に差はありませんでした（-0.1点）。1試験（58人）だけは改善が見られました。著者は「赤ちゃんの授乳への一貫した良い効果は見られなかった」としています。',
          sources: ['cochrane_frenotomy'],
        },
        {
          direction: 'mixed',
          title: '長く授乳を続けられるかは分かっていない',
          body: '切ったことで長い期間の授乳がうまくいったかを報告した試験はありませんでした。試験は小さく、根拠の確かさは「とても低い〜中程度」です。どの試験も比べる群にも後から切開を勧めており、多くが実際に切っていました。',
          sources: ['cochrane_frenotomy'],
        },
      ],
    },
    {
      id: 'speech',
      heading: '発音への影響と、切る時期',
      paragraphs: [
        '日本小児歯科学会は、舌小帯が原因と思われる発音の障害は、**発音の発達が終わる5歳以降に判定する**としています[jspd_tongue]。5歳以降に判断しても機能は十分回復するため、2〜4歳での早期の切除は必要ないとしています[jspd_tongue]。2026年の見解でも、明らかな哺乳障害の原因と判断される場合を除き、4歳以下での早い手術は学会として勧めていないとしています[jspd_oral]。',
        '切ったあとも、発音を良くするには舌の動かし方を練習することも考えるとしています[jspd_tongue]。',
      ],
    },
    {
      id: 'claims',
      heading: 'よく聞く話は本当？',
      claims: [
        {
          text: '舌小帯を切れば授乳がうまくいく',
          rating: 'partly',
          body: '母親の乳首の痛みは短い期間やわらぎました[cochrane_frenotomy]。しかし赤ちゃんの飲み方が良くなるという一貫した結果はなく、長く授乳を続けられるかも分かっていません[cochrane_frenotomy]。日本小児歯科学会は、授乳の問題の多くは授乳姿勢など舌小帯以外に原因があるとしています[jspd_tongue]。',
          sources: ['cochrane_frenotomy', 'jspd_tongue'],
        },
        {
          text: '舌小帯が短いと滑舌が悪くなるので、早く切ったほうがいい',
          rating: 'unsupported',
          body: '日本小児歯科学会は、発音への影響は5歳以降に判定し、それからでも機能は十分回復するので、2〜4歳での早期切除は必要ないとしています[jspd_tongue]。4歳以下での早い手術は、明らかな哺乳障害がある場合を除き勧めていません[jspd_oral]。',
          sources: ['jspd_tongue', 'jspd_oral'],
        },
        {
          text: '舌小帯を切ると、いびき・睡眠時無呼吸や口の機能、歯並びが良くなる',
          rating: 'unsupported',
          body: '日本小児歯科学会は、こうした効果がSNSなどでうたわれていることに対し、効果には疑問が多いとしています[jspd_tongue]。今回確認した資料に、切開でこれらが良くなると示した試験はありませんでした。Cochraneのまとめも授乳についての試験だけです[cochrane_frenotomy]。',
          sources: ['jspd_tongue', 'cochrane_frenotomy'],
        },
        {
          text: '舌小帯の切除は自費の高額治療でしか受けられない',
          rating: 'contradicted',
          body: '舌小帯短縮症に対する舌小帯切除術は保険診療で受けられ、高額な自費診療で行うものではないと日本小児歯科学会は明言しています[jspd_tongue, jspd_oral]。',
          sources: ['jspd_tongue', 'jspd_oral'],
        },
        {
          text: '赤ちゃんの舌小帯の切開は簡単で、やっておいて損はない',
          rating: 'unsupported',
          body: '試験では切開後の副作用は報告されませんでしたが、人数が少なく、まれな副作用までは分かりません[cochrane_frenotomy]。日本小児歯科学会は、不十分な方法で一度切ると、のちに機能を良くするためにより大きな負担がかかり、施術も難しくなると注意しています[jspd_tongue]。',
          sources: ['cochrane_frenotomy', 'jspd_tongue'],
        },
      ],
    },
    {
      id: 'decide',
      heading: '切るかどうか迷ったら',
      bullets: [
        '授乳の問題は、まず授乳に関わる専門職（助産師など）と一緒に原因を探す。舌小帯が原因と判断された場合に、十分な説明を受けたうえで切る[jspd_tongue]',
        '切る前に、本当に治療が必要な機能の障害があるか、小児歯科専門医などに確かめてもらう[jspd_tongue]',
        '発音が気になる場合は、5歳以降に判断する。切ったあとも舌の練習が必要なことがある[jspd_tongue]',
        '口の機能の相談で歯並びの矯正や高額な自費診療を勧められたら、別の医師の意見を求める[jspd_oral]',
      ],
    },
    {
      id: 'faq',
      heading: 'よくある質問',
      faqs: [
        {
          q: '授乳は困っていないのに、健診で「舌小帯が短い」「舌がハート型」と言われました。',
          a: '日本小児歯科学会は、明らかな哺乳の障害がなければ切る必要はないとしています[jspd_tongue]。発音への影響は、5歳以降に判断すれば間に合うとされています[jspd_tongue]。',
        },
        {
          q: '赤ちゃんのときに切ったのに、発音が気になります。',
          a: '学会は、発音への影響は発音の発達が終わる5歳以降に判定するとし、切ったあとも舌の動かし方の練習を考えるとしています[jspd_tongue]。不十分な方法で一度切ると、のちに機能を良くするための負担が大きくなることもあるため[jspd_tongue]、小児歯科専門医などに相談してください。',
        },
        {
          q: '5歳を過ぎて、サ行やラ行が言いにくいようです。',
          a: '学会は、舌小帯が原因と思われる発音の障害は5歳以降に判定し、それからでも機能は十分回復するとしています[jspd_tongue]。舌小帯が原因かどうかを小児歯科専門医などに確かめてもらい、手術が必要な場合は保険診療で受けられます[jspd_tongue, jspd_oral]。',
        },
      ],
    },
    {
      id: 'limits',
      heading: 'この結論の限界',
      paragraphs: [
        '授乳への効果の根拠は、5つの小さな試験だけです[cochrane_frenotomy]。2017年以降の新しい試験は、今回は直接読んでいません。米国小児科学会（AAP）などの海外の見解や、日本小児科学会・日本小児外科学会の見解も、今回は本文を確認できていません。',
        '発音や睡眠への影響は、日本小児歯科学会の見解をもとに書いており、個々の研究の数字は確認していません[jspd_tongue]。',
      ],
    },
  ],
  sources: [
    {
      id: 'cochrane_frenotomy',
      kind: 'research',
      title: 'Frenotomy for tongue-tie in newborn infants',
      publisher: "O'Shea JE, Foster JP, O'Donnell CPF, Breathnach D, Jacobs SE, Todd DA, Davis PG. Cochrane Database of Systematic Reviews（CD011065.pub2）",
      year: '2017年',
      url: 'https://www.cochrane.org/CD011065',
      note: '一般向け要約のページで確認',
    },
    {
      id: 'jspd_tongue',
      kind: 'guideline',
      title: '舌小帯切除に関する見解',
      publisher: '日本小児歯科学会',
      year: '2024年2月',
      url: 'https://www.jspd.or.jp/recommendation/article25/',
    },
    {
      id: 'jspd_oral',
      kind: 'guideline',
      title: '口腔機能発達不全の治療に関する重要なお知らせ～口腔機能を育てる治療と矯正治療との関係について～',
      publisher: '日本小児歯科学会',
      year: '2026年1月',
      url: 'https://www.jspd.or.jp/recommendation/article26/',
    },
  ],
  checked: '2026-11-30',
};
