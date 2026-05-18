import React, { useState } from 'react';
/* ─── DATA ─────────────────────────────────────── */
const CATEGORIES = [
  'すべて',
  '保全',
  '生産',
  '組み立て',
  '品質管理',
  '加工・溶接',
];

const JOBS = [
  {
    id: 1,
    company: '愛知精機工業株式会社',
    dept: '精密加工部',
    category: '加工・溶接',
    copy: '0.001mmの精度で、未来を削り出す。',
    location: '愛知県豊田市',
    tag: '精密旋盤加工',
    people: '320名',
    founded: '1982年',
    color: '#E84118',
    heroGrad: 'linear-gradient(135deg,#E84118 0%,#FF8C00 50%,#FFD700 100%)',
    img: 'https://picsum.photos/seed/machining1/800/480',
    cardImg: 'https://picsum.photos/seed/machining1/600/360',
    story: {
      what: '私たちは自動車・航空・医療機器など、幅広い産業向けの精密加工部品を製造しています。素材はアルミ・ステンレス・チタンなど多岐にわたり、NC旋盤・マシニングセンタを駆使して1ミクロン単位の精度を日々追い求めています。\n\n豊田市内の工場には最新鋭の5軸加工機が20台以上稼働しており、航空宇宙部品から自動車エンジン部品まで、「ここでしか作れない」形状の部品を一貫して手掛けています。',
      why: '「この部品が入っているから、飛行機は飛べる」——そう言われたとき、現場の職人たちは誰も言葉を失いました。私たちが毎日削っている金属の塊は、単なる「仕事」ではなく、社会インフラそのものです。\n\nGDPの20%を支える日本製造業の中で、精密加工は特に職人の技術と誇りが凝縮された分野。0.001mmの世界で戦うプロフェッショナルとして、「日本のものづくりはまだ終わっていない」ということを証明し続けたい——それが私たちの原動力です。',
      how: '朝8時、まず前日の加工品の測定データを確認するところから一日が始まります。工具の摩耗状況を見ながら切削条件を微調整し、試し削りで精度を確認。OKが出れば量産開始です。\n\n午後は検査チームと連携しながら品質の最終確認。困難な形状の加工依頼が来たときは、チーム全員で知恵を出し合います。「この形状、誰も切ったことがない」——そんな壁を越えるたびに技術力が上がっていく、刺激的な環境です。',
      members: [
        {
          name: '田中 雄一',
          role: '加工チームリーダー / 在籍12年',
          quote:
            '最初は失敗ばかりでした。でも先輩に教わって気づいたのは、機械より先に『材料の声を聞く』ことが大事だということ。',
        },
        {
          name: '山本 健太',
          role: 'NC旋盤オペレーター / 在籍5年',
          quote:
            '転職前はまったく別の仕事をしていましたが、今は自分が削った部品が世界に出ていくことが純粋に誇らしい。',
        },
      ],
      requirements: [
        '旋盤・フライス加工の経験1年以上（未経験者は要相談）',
        '品質・精度への高い意識',
        'チームワークを大切にできる方',
      ],
      salary: '月給 22〜38万円（スキルにより応相談）',
      hours: '8:00〜17:00（実働8h）',
      holiday: '土日祝・年間120日',
      gallery: [
        'https://picsum.photos/seed/cnc1/400/280',
        'https://picsum.photos/seed/metal2/400/280',
        'https://picsum.photos/seed/factory3/400/280',
        'https://picsum.photos/seed/precision1/400/280',
      ],
    },
  },
  {
    id: 2,
    company: '日本製鉄 東日本製鉄所',
    dept: '高炉設備保全部',
    category: '保全',
    copy: '鉄が日本を支える。その命綱を守るのが俺たちだ。',
    location: '千葉県君津市',
    tag: '高炉設備保全',
    people: '1,200名',
    founded: '1970年',
    color: '#CC4400',
    heroGrad: 'linear-gradient(135deg,#1A0A00 0%,#8B3A00 50%,#FF6600 100%)',
    img: 'https://picsum.photos/seed/steelworks/800/480',
    cardImg: 'https://picsum.photos/seed/steelworks/600/360',
    story: {
      what: '東日本最大級の高炉を擁する君津製鉄所で、設備の保全・維持管理を担当しています。高炉・転炉・連続鋳造機など、巨大なプラント設備が24時間365日安定稼働するよう守り続けるのが私たちの仕事です。\n\n扱う設備は高さ100m超の高炉から精密な制御システムまで多岐にわたり、機械・電気・計装など幅広い専門知識が求められます。スケールの大きさは、日本の製造業でも随一です。',
      why: '「炉が止まれば、日本の鉄が止まる」——この言葉が私たちの使命を表しています。自動車・建設・造船・家電……日本中の産業が鉄を使って成り立っています。その根幹を守るのが保全チームです。\n\nトラブルが起きてから直すのではなく、トラブルを未然に防ぐ予防保全の思想こそが私たちの誇り。設備が静かに動き続けているとき、それが私たちの最高の成果です。',
      how: '巡回点検・振動測定・潤滑管理・定期整備——毎日のルーティンワークに命運がかかっています。定期修繕時には、設備を止めて大規模な分解・整備を行います。数百名のチームが一斉に動く修繕期間は、圧巻の現場です。\n\nベテランから若手へ技術が伝承されるOJT文化が根付いており、入社後は先輩と一緒に学びながら確実にスキルを積み上げられます。',
      members: [
        {
          name: '佐藤 修二',
          role: '設備保全マネージャー / 在籍24年',
          quote:
            'この仕事の醍醐味は、自分が守った設備が何十年も動き続けることです。自分の仕事が工場の歴史になっていく感覚がある。',
        },
        {
          name: '木村 直樹',
          role: '電気設備担当 / 在籍7年',
          quote:
            '文系出身でも入社できました。最初は電気の知識ゼロでしたが、3年目には一人で制御盤のトラブル対応ができるようになっていました。',
        },
      ],
      requirements: [
        '機械・電気・計装いずれかの設備保全経験',
        'プラント・製造設備での実務経験者優遇',
        '体力があり、チームで動ける方',
      ],
      salary: '月給 25〜42万円',
      hours: 'シフト制（日勤/夜勤）',
      holiday: 'シフト休暇・年間114日',
      gallery: [
        'https://picsum.photos/seed/steel1/400/280',
        'https://picsum.photos/seed/furnace1/400/280',
        'https://picsum.photos/seed/plant2/400/280',
        'https://picsum.photos/seed/maintenance1/400/280',
      ],
    },
  },
  {
    id: 3,
    company: '川崎重工業 航空宇宙カンパニー',
    dept: 'エンジン組立部',
    category: '組み立て',
    copy: '空を飛ぶ、その信頼は俺たちの手から始まる。',
    location: '岐阜県各務原市',
    tag: '航空エンジン組立',
    people: '680名',
    founded: '1896年',
    color: '#1464B4',
    heroGrad: 'linear-gradient(135deg,#0A1628 0%,#1464B4 60%,#4A9FE0 100%)',
    img: 'https://picsum.photos/seed/aerospace1/800/480',
    cardImg: 'https://picsum.photos/seed/aerospace1/600/360',
    story: {
      what: '航空自衛隊・民間航空機向けのジェットエンジンを組み立てる部門です。設計図面から部品を組み上げ、最終的に空を飛ぶエンジンへと仕上げていきます。\n\n航空エンジンは「空飛ぶ精密機械」とも呼ばれ、何万点もの部品が完璧に組み合わさって初めて機能します。一つの工程でも妥協は許されません。ここでは完璧が当たり前、それが航空の世界です。',
      why: '「自分が組んだエンジンで飛行機が飛ぶ」——この事実を誇りに思わない人間は、この職場にはいません。航空エンジンの組み立ては、国家の安全保障と民間航空の安全を直接支える仕事です。\n\n製造業の中でも航空は別格の品質基準が求められます。その基準を毎日クリアし続けることこそが、職人としての自信と誇りに直結しています。',
      how: 'エンジン1基の組み立ては、数ヶ月に及ぶ工程です。各工程のスペシャリストが分担して作業を進め、品質管理チームが各ポイントで確認を行います。\n\n特殊工具の扱いから、トルク管理・漏れ検査・試験運転まで——一つひとつの作業に手順書があり、それを確実に守ることがプロとしての基本です。',
      members: [
        {
          name: '鈴木 誠一',
          role: 'エンジン組立チーフ / 在籍18年',
          quote:
            '最初にエンジンが試験台で火を噴いた瞬間、全身に鳥肌が立ちました。あの感覚を若い人にも経験させたい。',
        },
        {
          name: '伊藤 彩',
          role: '品質確認担当 / 在籍4年',
          quote:
            '女性も活躍できる職場です。細かい作業が得意なことが生かせますし、チームの仲間がとても頼もしい。',
        },
      ],
      requirements: [
        '機械組立・機械系業務の経験2年以上',
        '手順書に沿った丁寧な作業ができる方',
        '品質へのこだわりと責任感',
      ],
      salary: '月給 24〜40万円',
      hours: '8:00〜17:00（実働8h）',
      holiday: '土日祝・年間125日',
      gallery: [
        'https://picsum.photos/seed/engine1/400/280',
        'https://picsum.photos/seed/assembly2/400/280',
        'https://picsum.photos/seed/aerospace3/400/280',
        'https://picsum.photos/seed/turbine1/400/280',
      ],
    },
  },
  {
    id: 4,
    company: 'キヤノン 宇都宮光学工場',
    dept: '光学品質保証グループ',
    category: '品質管理',
    copy: '完璧を世界へ届ける。ゼロ不良への飽くなき挑戦。',
    location: '栃木県宇都宮市',
    tag: '光学品質管理',
    people: '450名',
    founded: '1937年',
    color: '#167A4A',
    heroGrad: 'linear-gradient(135deg,#0A2010 0%,#167A4A 55%,#44CC88 100%)',
    img: 'https://picsum.photos/seed/optics1/800/480',
    cardImg: 'https://picsum.photos/seed/optics1/600/360',
    story: {
      what: '世界中のカメラ・医療機器・半導体露光装置向けの光学レンズ・光学系の品質保証を担当しています。顕微鏡レベルの傷・ゆがみを発見する高精度な検査技術が求められる仕事です。',
      why: 'キヤノン製品が世界中で信頼されているのは、出荷前の検査で妥協しないからです。ここでNGを出す勇気と、その理由を説明できる技術力が品質保証の本質。「良いものだけを世界へ届ける」という使命感が、私たちを動かしています。',
      how: '最新の光学測定装置・干渉計・表面粗さ計などを使い、設計値通りの光学特性が出ているかを確認します。不合格品は原因を追究し、製造工程へフィードバック。品質を守るだけでなく、工場全体の品質を改善する役割も担います。',
      members: [
        {
          name: '高橋 明子',
          role: '光学検査リーダー / 在籍15年',
          quote:
            '肉眼では見えない傷を見つけたとき、悔しさと同時に「守れた」という安堵があります。この仕事は世界のユーザーへの約束だと思っています。',
        },
        {
          name: '渡辺 拓也',
          role: '品質エンジニア / 在籍6年',
          quote:
            '理工系の知識を現場で使えることに充実感があります。測定結果を分析して工程改善につなげられたときが一番やりがいを感じる瞬間です。',
        },
      ],
      requirements: [
        '製造業での品質管理・検査経験1年以上',
        '測定機器の操作経験（精度への関心が高い方）',
        '論理的に問題を分析できる方',
      ],
      salary: '月給 22〜36万円',
      hours: '8:30〜17:30（実働8h）',
      holiday: '土日祝・年間122日',
      gallery: [
        'https://picsum.photos/seed/lens1/400/280',
        'https://picsum.photos/seed/quality1/400/280',
        'https://picsum.photos/seed/inspection1/400/280',
        'https://picsum.photos/seed/camera1/400/280',
      ],
    },
  },
  {
    id: 5,
    company: 'コマツ 粟津工場',
    dept: '建機ボディ製造部',
    category: '加工・溶接',
    copy: '世界の建設現場を動かす力は、ここから生まれる。',
    location: '石川県小松市',
    tag: '大型ボディ溶接',
    people: '890名',
    founded: '1921年',
    color: '#C87800',
    heroGrad: 'linear-gradient(135deg,#1A0E00 0%,#C87800 55%,#FFB830 100%)',
    img: 'https://picsum.photos/seed/komatsu1/800/480',
    cardImg: 'https://picsum.photos/seed/komatsu1/600/360',
    story: {
      what: 'コマツの建設機械（油圧ショベル・ブルドーザー等）の鉄骨ボディを溶接・製造しています。1枚の鋼板から、世界の建設現場で活躍する巨大な機械の骨格を作り上げます。',
      why: 'コマツの建機が動いている現場は、世界140以上の国・地域に広がっています。インフラ整備・災害復旧・採掘現場——人類の営みを支える仕事に自分が加わっているという実感が、現場の誇りを支えています。',
      how: '大型ロボット溶接と職人による手溶接を組み合わせ、高い品質と生産効率を両立しています。溶接後の変形矯正・仕上げ・検査まで、一台一台に真剣勝負で向き合います。',
      members: [
        {
          name: '中村 大輔',
          role: '溶接チーフ / 在籍16年',
          quote:
            '溶接のビード（溶接跡）は職人の署名だと思っています。自分の仕事が世界中の現場で使われていることが最高の報酬です。',
        },
        {
          name: '小林 亮',
          role: '溶接工 / 在籍3年',
          quote:
            '最初は溶接棒を持つ手が震えていました。でも今は、どんな形状でも任せてもらえる自信がある。現場で鍛えてもらいました。',
        },
      ],
      requirements: [
        '溶接技術（アーク溶接・半自動溶接等）経験者',
        '溶接技能士資格保有者優遇',
        '大型構造物製造に興味がある方',
      ],
      salary: '月給 23〜40万円',
      hours: '7:45〜16:45（実働8h）',
      holiday: '土日祝・年間118日',
      gallery: [
        'https://picsum.photos/seed/welding1/400/280',
        'https://picsum.photos/seed/construction1/400/280',
        'https://picsum.photos/seed/steel3/400/280',
        'https://picsum.photos/seed/fabrication1/400/280',
      ],
    },
  },
  {
    id: 6,
    company: 'パナソニック エナジー社',
    dept: '電池生産技術部',
    category: '生産',
    copy: 'EVの心臓を、日本の職人技で。次世代を動かす電池の製造最前線。',
    location: '大阪府守口市',
    tag: 'リチウムイオン電池生産',
    people: '750名',
    founded: '1918年',
    color: '#1060A8',
    heroGrad: 'linear-gradient(135deg,#050E20 0%,#1060A8 55%,#44AAFF 100%)',
    img: 'https://picsum.photos/seed/battery1/800/480',
    cardImg: 'https://picsum.photos/seed/battery1/600/360',
    story: {
      what: '電気自動車・産業用蓄電システム向けのリチウムイオン電池を製造しています。電極製造から組立・化成・検査まで、一貫した生産ラインを担っています。',
      why: 'カーボンニュートラルへの世界的な潮流の中で、電池は最重要技術のひとつです。テスラとの協業でも知られるパナソニックの電池技術は、世界の脱炭素社会を支えています。その最前線に立つ誇りは格別です。',
      how: 'クリーンルーム環境での電極製造、高精度な巻取り工程、品質試験まで、細部への注意力と手順遵守が命です。生産技術チームとして、ラインの改善活動にも積極的に関わります。',
      members: [
        {
          name: '林 真由美',
          role: '生産ラインリーダー / 在籍9年',
          quote:
            'EVが普及するたびに、自分たちの仕事の意味が大きくなっていく感覚があります。時代の波に乗っている感じがワクワクします。',
        },
        {
          name: '松田 健',
          role: '生産技術担当 / 在籍5年',
          quote:
            '改善提案が採用されて、ラインの生産性が10%上がったときは本当に嬉しかった。自分のアイデアが形になる職場です。',
        },
      ],
      requirements: [
        '製造ライン・生産技術の経験1年以上',
        'クリーンルーム作業経験者優遇',
        '改善マインドを持つ方',
      ],
      salary: '月給 22〜37万円',
      hours: 'シフト制（2交代）',
      holiday: 'シフト休暇・年間116日',
      gallery: [
        'https://picsum.photos/seed/ev1/400/280',
        'https://picsum.photos/seed/electronics1/400/280',
        'https://picsum.photos/seed/cleanroom1/400/280',
        'https://picsum.photos/seed/energy1/400/280',
      ],
    },
  },
  {
    id: 7,
    company: '明治 埼玉工場',
    dept: '品質管理グループ',
    category: '品質管理',
    copy: '毎日の食卓を守る。食の安全は私たちの誇りだ。',
    location: '埼玉県上尾市',
    tag: '食品品質管理',
    people: '280名',
    founded: '1916年',
    color: '#167A4A',
    heroGrad: 'linear-gradient(135deg,#0A2018 0%,#167A4A 55%,#66DD99 100%)',
    img: 'https://picsum.photos/seed/food1/800/480',
    cardImg: 'https://picsum.photos/seed/food1/600/360',
    story: {
      what: 'チョコレート・乳製品・栄養食品の品質検査・衛生管理を担当しています。毎日何百万人もの食卓に届く食品を守る、最後の砦です。',
      why: '食の安全が揺らぐと、社会全体の信頼が失われます。明治ブランドへの信頼を守ることは、単に会社を守ることではなく、消費者との約束を守ることです。その責任感が私たちの一番の原動力です。',
      how: '微生物検査・理化学検査・官能検査——毎日多様な検査を組み合わせて、基準を満たした製品だけを出荷します。異常の早期発見・原因追究・製造部門へのフィードバックも重要な業務です。',
      members: [
        {
          name: '岡田 さくら',
          role: '品質検査リーダー / 在籍11年',
          quote:
            '子どもが明治のお菓子を食べているのを見るたびに、この仕事をやっていて良かったと思います。',
        },
        {
          name: '加藤 浩二',
          role: '微生物検査担当 / 在籍4年',
          quote:
            '検査結果が出る瞬間は毎回緊張します。でもその緊張感が、仕事へのプライドにつながっています。',
        },
      ],
      requirements: [
        '食品・製薬・化学系の品質管理経験1年以上',
        'HACCP・ISO22000の知識は尚可',
        '食品衛生管理士資格保有者優遇',
      ],
      salary: '月給 21〜34万円',
      hours: '8:00〜17:00（実働8h）',
      holiday: '土日祝・年間120日',
      gallery: [
        'https://picsum.photos/seed/food3/400/280',
        'https://picsum.photos/seed/lab1/400/280',
        'https://picsum.photos/seed/production2/400/280',
        'https://picsum.photos/seed/foodqc1/400/280',
      ],
    },
  },
  {
    id: 8,
    company: 'デンソー 安城製作所',
    dept: '自動車部品生産部',
    category: '生産',
    copy: '1億個の部品がクルマを動かす。その精度を守り続ける現場がある。',
    location: '愛知県安城市',
    tag: '電子部品量産',
    people: '2,100名',
    founded: '1949年',
    color: '#1464B4',
    heroGrad: 'linear-gradient(135deg,#060F1E 0%,#1464B4 55%,#60B0FF 100%)',
    img: 'https://picsum.photos/seed/denso1/800/480',
    cardImg: 'https://picsum.photos/seed/denso1/600/360',
    story: {
      what: '自動車用電子制御ユニット・センサー・アクチュエータの量産ラインを担当しています。年間数千万個規模の部品を、100ppm以下の不良率で出荷し続けることが求められます。',
      why: '現代のクルマは1台に数万個の電子部品が使われています。その一つひとつが正確に動かなければ、走らない・止まらない危険な乗り物になります。安全への責任が、私たちの仕事の重さです。',
      how: '高速ラインでの目視・センサー検査・抜取検査を組み合わせた多層的な品質管理体制。不良が出れば即ライン停止・原因追究——このスピード感が現場の緊張感と充実感を生み出しています。',
      members: [
        {
          name: '斎藤 勇気',
          role: 'ライン管理担当 / 在籍10年',
          quote:
            '数字の達成よりも、自分のラインを自分でコントロールできる感覚が好きです。ここは任せてもらえる職場です。',
        },
        {
          name: '西田 奈々',
          role: '品質改善担当 / 在籍3年',
          quote:
            '改善活動が文化として根付いていて、若手でもアイデアを出せる。製造業のイメージが入社後に大きく変わりました。',
        },
      ],
      requirements: [
        '製造ライン経験者（自動車部品業界経験者優遇）',
        'QC7つ道具の基礎知識があれば尚可',
        'ライン改善への関心が高い方',
      ],
      salary: '月給 24〜40万円',
      hours: 'シフト制（2交代）',
      holiday: 'シフト休暇・年間118日',
      gallery: [
        'https://picsum.photos/seed/auto1/400/280',
        'https://picsum.photos/seed/pcb1/400/280',
        'https://picsum.photos/seed/assembly3/400/280',
        'https://picsum.photos/seed/sensor1/400/280',
      ],
    },
  },
  {
    id: 9,
    company: '住友重機械工業',
    dept: 'プラント設備保全課',
    category: '保全',
    copy: '止まらない工場を作るのが、俺たちの仕事だ。',
    location: '神奈川県横須賀市',
    tag: 'プラント設備保全',
    people: '560名',
    founded: '1888年',
    color: '#8B2800',
    heroGrad: 'linear-gradient(135deg,#120500 0%,#8B2800 55%,#FF6030 100%)',
    img: 'https://picsum.photos/seed/plant1/800/480',
    cardImg: 'https://picsum.photos/seed/plant1/600/360',
    story: {
      what: '化学・エネルギー・産業機械向けの大型プラント設備の保全・維持管理を担当しています。ポンプ・コンプレッサー・減速機・配管設備まで、大規模な設備群を365日管理しています。',
      why: '「工場が止まる」とはどういうことか——影響は生産損失だけでなく、取引先・社会インフラにまで波及します。だから私たちは止まらない工場を作る使命を持っています。その責任の重さが、仕事への誇りに直結しています。',
      how: '日常点検・定期整備・突発対応——メンテナンスエンジニアとして全スキルが試されます。現代の保全はデジタル診断技術も活用しており、振動センサー・熱画像による予知保全も積極的に展開中です。',
      members: [
        {
          name: '吉田 誠司',
          role: '保全グループ長 / 在籍22年',
          quote:
            '夜中の緊急対応を乗り越えたとき、チームの絆が深まります。この仕事は技術だけじゃなく、人の力で成り立っている。',
        },
        {
          name: '藤本 裕介',
          role: '機械保全担当 / 在籍6年',
          quote:
            '電気・機械・計装——いろんな技術を横断的に学べます。資格取得を支援してもらえるので、スキルが着実に積み上がっています。',
        },
      ],
      requirements: [
        '機械・設備保全の実務経験2年以上',
        '危険物取扱者・ボイラー技士等の資格保有者優遇',
        '緊急時対応ができる責任感のある方',
      ],
      salary: '月給 25〜42万円',
      hours: 'シフト制（日勤・夜勤あり）',
      holiday: 'シフト休暇・年間112日',
      gallery: [
        'https://picsum.photos/seed/pump1/400/280',
        'https://picsum.photos/seed/compressor1/400/280',
        'https://picsum.photos/seed/pipe1/400/280',
        'https://picsum.photos/seed/maintenance2/400/280',
      ],
    },
  },
];

/* ─── IMAGE COMPONENT ───────────────────────────── */
function Img({ src, alt = '', style = {}, fallbackColor = '#1A1A2E' }) {
  const [err, setErr] = useState(false);
  if (err) {
    return (
      <div
        style={{
          background: fallbackColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          ...style,
        }}
      >
        <span style={{ fontSize: 36, opacity: 0.4 }}>🏭</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      style={{ objectFit: 'cover', display: 'block', ...style }}
      onError={() => setErr(true)}
    />
  );
}

/* ─── STYLE CONSTANTS ───────────────────────────── */
const S = {
  page: {
    fontFamily: "'Noto Sans JP','Hiragino Kaku Gothic ProN',sans-serif",
    background: '#fff',
    color: '#1A1A1A',
    minHeight: '100vh',
  },
  oswald: { fontFamily: "'Oswald','Impact',sans-serif" },
  orangeGrad: 'linear-gradient(135deg,#E84118,#FF8C00)',
};

/* ─── MAIN APP ──────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState('list');
  const [selectedJob, setSelectedJob] = useState(null);
  const [filterCat, setFilterCat] = useState('すべて');
  const [modalJob, setModalJob] = useState(null);
  const [entryName, setEntryName] = useState('');
  const [entryEmail, setEntryEmail] = useState('');
  const [entryDone, setEntryDone] = useState(false);

  const goDetail = (job) => {
    setSelectedJob(job);
    setPage('detail');
    window.scrollTo(0, 0);
  };
  const goList = () => {
    setPage('list');
    setSelectedJob(null);
  };

  const openModal = (job) => {
    setModalJob(job);
    setEntryName('');
    setEntryEmail('');
    setEntryDone(false);
  };
  const closeModal = () => setModalJob(null);
  const submitEntry = () => {
    if (!entryName || !entryEmail) return;
    setEntryDone(true);
    setTimeout(closeModal, 2500);
  };

  const filtered =
    filterCat === 'すべて'
      ? JOBS
      : JOBS.filter((j) => j.category === filterCat);

  return (
    <>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        .hover-lift{transition:transform .25s,box-shadow .25s;cursor:pointer}
        .hover-lift:hover{transform:translateY(-5px);box-shadow:0 16px 48px rgba(0,0,0,.12)}
        .img-zoom{overflow:hidden}
        .img-zoom img,.img-zoom div{transition:transform .4s ease}
        .img-zoom:hover img,.img-zoom:hover div{transform:scale(1.05)}
        .btn{border:none;cursor:pointer;font-family:inherit;font-weight:700;transition:opacity .2s}
        .btn:hover{opacity:.87}
        .pill{display:inline-flex;align-items:center;padding:4px 12px;border-radius:100px;font-size:11px;font-weight:700;letter-spacing:.3px;white-space:nowrap}
        .cat-btn{border:none;cursor:pointer;font-family:inherit;border-radius:100px;white-space:nowrap;transition:all .2s}
        input{font-family:inherit;outline:none;transition:border-color .2s}
        input:focus{border-color:#E84118!important}
        .scroll-x{overflow-x:auto;-ms-overflow-style:none;scrollbar-width:none}
        .scroll-x::-webkit-scrollbar{display:none}
        .card-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}
        .two-col{display:grid;grid-template-columns:1fr 360px;gap:48px;align-items:start}
        .nav{position:sticky;top:0;z-index:100;background:rgba(255,255,255,.97);box-shadow:0 1px 20px rgba(0,0,0,.07);backdrop-filter:blur(12px)}
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .a1{animation:fadeUp .6s .05s both}
        .a2{animation:fadeUp .6s .18s both}
        .a3{animation:fadeUp .6s .3s both}
        .a4{animation:fadeUp .6s .42s both}
        .story-section{padding:40px 0;border-bottom:1px solid #F0F0F0}
        .story-section:last-of-type{border-bottom:none}
        .pull-quote{border-left:4px solid #E84118;padding:18px 24px;background:#FFF8F5;border-radius:0 10px 10px 0;margin:24px 0}
        .member-card{background:#FAFAFA;border-radius:12px;padding:20px;border:1px solid #EBEBEB}
        .sticky-sidebar{position:sticky;top:88px}
        .divider-bar{width:44px;height:4px;background:linear-gradient(90deg,#E84118,#FF8C00);border-radius:2px}
        .modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.55);backdrop-filter:blur(8px);z-index:200;display:flex;align-items:center;justify-content:center;padding:24px}
        .modal{background:#fff;border-radius:18px;padding:40px;max-width:440px;width:100%}
        .stats-grid{display:grid;grid-template-columns:repeat(4,1fr)}
        @media(max-width:900px){.card-grid{grid-template-columns:repeat(2,1fr)}.two-col{grid-template-columns:1fr}}
      `}</style>

      <div style={S.page}>
        {/* ── GLOBAL NAV ── */}
        <nav className="nav">
          <div
            style={{
              maxWidth: 1280,
              margin: '0 auto',
              padding: '0 32px',
              height: 66,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div
              onClick={goList}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  background: S.orangeGrad,
                  borderRadius: 7,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 15,
                }}
              >
                🏭
              </div>
              <div>
                <div
                  style={{
                    ...S.oswald,
                    fontSize: 18,
                    letterSpacing: 3,
                    color: '#1A1A1A',
                    lineHeight: 1,
                  }}
                >
                  JAPANESE FACTORY
                </div>
                <div
                  style={{
                    fontSize: 9,
                    color: '#E84118',
                    letterSpacing: 2,
                    marginTop: 2,
                    opacity: 0.75,
                  }}
                >
                  MANUFACTURING PRIDE
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
              {['現場を探す', '掲載について', 'Revotとは'].map((l) => (
                <span
                  key={l}
                  onClick={goList}
                  style={{
                    fontSize: 13,
                    color: '#555',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                >
                  {l}
                </span>
              ))}
              <button
                className="btn"
                style={{
                  background: S.orangeGrad,
                  color: '#fff',
                  padding: '10px 22px',
                  borderRadius: 10,
                  fontSize: 13,
                }}
              >
                無料掲載のご相談
              </button>
            </div>
          </div>
        </nav>

        {/* ── PAGES ── */}
        {page === 'list' && (
          <ListPage
            jobs={filtered}
            filterCat={filterCat}
            setFilterCat={setFilterCat}
            onJobClick={goDetail}
            onEntry={openModal}
          />
        )}
        {page === 'detail' && selectedJob && (
          <DetailPage job={selectedJob} onBack={goList} onEntry={openModal} />
        )}

        {/* ── ENTRY MODAL ── */}
        {modalJob && (
          <div
            className="modal-bg"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="modal">
              {entryDone ? (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
                  <h3
                    style={{
                      ...S.oswald,
                      fontSize: 24,
                      color: '#E84118',
                      letterSpacing: 2,
                      marginBottom: 10,
                    }}
                  >
                    エントリー完了！
                  </h3>
                  <p style={{ color: '#888', fontSize: 14, lineHeight: 2 }}>
                    ご登録ありがとうございます。
                    <br />
                    担当者より3営業日以内にご連絡いたします。
                  </p>
                </div>
              ) : (
                <>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: 18,
                    }}
                  >
                    <div>
                      <div
                        style={{ fontSize: 11, color: '#AAA', marginBottom: 5 }}
                      >
                        {modalJob.company}
                      </div>
                      <h3
                        style={{
                          fontSize: 19,
                          fontWeight: 700,
                          color: '#111',
                          lineHeight: 1.45,
                        }}
                      >
                        {modalJob.dept}の話を
                        <br />
                        聞いてみたい
                      </h3>
                    </div>
                    <button
                      onClick={closeModal}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#CCC',
                        fontSize: 24,
                        cursor: 'pointer',
                      }}
                    >
                      ×
                    </button>
                  </div>
                  <div
                    style={{
                      background: '#FFF8F5',
                      borderLeft: '3px solid #E84118',
                      borderRadius: '0 8px 8px 0',
                      padding: '11px 16px',
                      marginBottom: 22,
                      fontSize: 13,
                      color: '#888',
                      lineHeight: 1.8,
                    }}
                  >
                    これは応募ではありません。まずはカジュアルに現場の話を聞いてみませんか？
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <label
                      style={{
                        fontSize: 12,
                        color: '#888',
                        display: 'block',
                        marginBottom: 7,
                        fontWeight: 600,
                      }}
                    >
                      お名前
                    </label>
                    <input
                      value={entryName}
                      onChange={(e) => setEntryName(e.target.value)}
                      placeholder="山田 太郎"
                      style={{
                        width: '100%',
                        border: '1.5px solid #E8E8E8',
                        borderRadius: 8,
                        padding: '12px 14px',
                        fontSize: 14,
                        background: '#FAFAFA',
                        color: '#1A1A1A',
                      }}
                    />
                  </div>
                  <div style={{ marginBottom: 26 }}>
                    <label
                      style={{
                        fontSize: 12,
                        color: '#888',
                        display: 'block',
                        marginBottom: 7,
                        fontWeight: 600,
                      }}
                    >
                      メールアドレス
                    </label>
                    <input
                      value={entryEmail}
                      onChange={(e) => setEntryEmail(e.target.value)}
                      placeholder="yamada@example.com"
                      style={{
                        width: '100%',
                        border: '1.5px solid #E8E8E8',
                        borderRadius: 8,
                        padding: '12px 14px',
                        fontSize: 14,
                        background: '#FAFAFA',
                        color: '#1A1A1A',
                      }}
                    />
                  </div>
                  <button
                    className="btn"
                    onClick={submitEntry}
                    style={{
                      width: '100%',
                      padding: '15px',
                      borderRadius: 10,
                      background:
                        entryName && entryEmail ? S.orangeGrad : '#EEE',
                      color: entryName && entryEmail ? '#fff' : '#BBB',
                      fontSize: 15,
                    }}
                  >
                    話を聞きたい →
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/* ─── LIST PAGE ─────────────────────────────────── */
function ListPage({ jobs, filterCat, setFilterCat, onJobClick, onEntry }) {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          background: '#FFF8F5',
          padding: '72px 32px 80px',
          borderBottom: '1px solid #F0EAE6',
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            gap: 56,
          }}
        >
          <div style={{ flex: '0 0 500px' }}>
            <div
              className="a1"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(232,65,24,.08)',
                border: '1px solid rgba(232,65,24,.2)',
                borderRadius: 100,
                padding: '7px 18px',
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  background: '#E84118',
                  borderRadius: '50%',
                  display: 'inline-block',
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  color: '#E84118',
                  letterSpacing: 1.5,
                  fontWeight: 700,
                }}
              >
                製造現場の最前線を、世界へ届ける
              </span>
            </div>
            <h1
              className="a2"
              style={{
                ...S.oswald,
                fontSize: 72,
                lineHeight: 1.04,
                letterSpacing: 2,
                color: '#111',
                marginBottom: 8,
              }}
            >
              現場が、
              <br />
              <span style={{ color: '#E84118' }}>日本を</span>
              <br />
              動かしている。
            </h1>
            <p
              className="a3"
              style={{
                fontSize: 15,
                color: '#666',
                lineHeight: 2.1,
                marginTop: 20,
                marginBottom: 36,
                maxWidth: 420,
              }}
            >
              日本のGDPの約<strong style={{ color: '#E84118' }}>20%</strong>
              を支える製造業。溶接・組み立て・保全・品質管理——最前線で汗を流すプロフェッショナルたちの物語を届けるキャリアメディア。
            </p>
            <div className="a4" style={{ display: 'flex', gap: 14 }}>
              <button
                className="btn"
                onClick={() =>
                  document
                    .getElementById('jobs')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                style={{
                  background: S.orangeGrad,
                  color: '#fff',
                  padding: '16px 40px',
                  borderRadius: 10,
                  fontSize: 15,
                }}
              >
                現場を探す →
              </button>
              <button
                className="btn"
                style={{
                  background: 'transparent',
                  border: '1.5px solid rgba(232,65,24,.35)',
                  color: '#E84118',
                  padding: '16px 28px',
                  borderRadius: 10,
                  fontSize: 14,
                }}
              >
                掲載の仕組みを見る
              </button>
            </div>
            <div
              className="a4"
              style={{
                display: 'flex',
                gap: 20,
                marginTop: 36,
                paddingTop: 28,
                borderTop: '1px solid #F0EAE6',
              }}
            >
              {[
                ['324', '掲載中の現場'],
                ['2,841', '登録者数'],
                ['¥0', '掲載費用'],
              ].map(([n, l], i) => (
                <div
                  key={i}
                  style={{ display: 'flex', gap: 16, alignItems: 'center' }}
                >
                  {i > 0 && (
                    <div
                      style={{ width: 1, height: 36, background: '#E8E8E8' }}
                    />
                  )}
                  <div>
                    <div
                      style={{
                        ...S.oswald,
                        fontSize: 26,
                        color: '#E84118',
                        letterSpacing: 1,
                      }}
                    >
                      {n}
                    </div>
                    <div style={{ fontSize: 11, color: '#999' }}>{l}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Photo collage */}
          <div
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gridTemplateRows: '220px 220px',
              gap: 14,
              minWidth: 0,
            }}
          >
            {[
              {
                src: 'https://picsum.photos/seed/factory-hero1/500/300',
                color: '#442200',
              },
              {
                src: 'https://picsum.photos/seed/factory-hero2/500/300',
                color: '#001844',
              },
              {
                src: 'https://picsum.photos/seed/factory-hero3/500/300',
                color: '#002210',
              },
              {
                src: 'https://picsum.photos/seed/factory-hero4/500/300',
                color: '#1A0800',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="img-zoom"
                style={{ borderRadius: 14, overflow: 'hidden' }}
              >
                <Img
                  src={item.src}
                  style={{ width: '100%', height: '100%' }}
                  fallbackColor={item.color}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        style={{ background: '#fff', borderBottom: '1px solid #F0EAE6' }}
      >
        <div
          className="stats-grid"
          style={{ maxWidth: 1280, margin: '0 auto' }}
        >
          {[
            ['約 20%', '日本GDPに占める製造業の割合', '国の経済の屋台骨'],
            ['1,046万人', '製造業の就業者数', '全産業の約16%'],
            ['約 20万社', '全国の製造業事業所数', '生活を支える生産拠点'],
            ['完全無料', '掲載・採用支援費用', 'Revotが原稿も作成'],
          ].map(([n, l, s], i) => (
            <div
              key={i}
              style={{
                padding: '34px 28px',
                textAlign: 'center',
                borderRight: i < 3 ? '1px solid #F0EAE6' : 'none',
              }}
            >
              <div style={{ ...S.oswald, fontSize: 30, color: '#E84118' }}>
                {n}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: '#444',
                  marginTop: 6,
                  fontWeight: 600,
                }}
              >
                {l}
              </div>
              <div style={{ fontSize: 11, color: '#AAA', marginTop: 3 }}>
                {s}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Listing */}
      <section
        id="jobs"
        style={{ background: '#FAFAFA', padding: '72px 32px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ marginBottom: 40 }}>
            <div className="divider-bar" style={{ marginBottom: 14 }} />
            <h2
              style={{
                ...S.oswald,
                fontSize: 34,
                letterSpacing: 2,
                color: '#111',
                marginBottom: 6,
              }}
            >
              FEATURED FACTORIES
            </h2>
            <p style={{ fontSize: 14, color: '#888' }}>
              注目の製造現場・求人情報
            </p>
          </div>
          <div className="scroll-x" style={{ marginBottom: 32 }}>
            <div
              style={{
                display: 'flex',
                gap: 8,
                minWidth: 'max-content',
                paddingBottom: 4,
              }}
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className="cat-btn"
                  onClick={() => setFilterCat(cat)}
                  style={{
                    padding: '10px 24px',
                    fontSize: 13,
                    fontWeight: filterCat === cat ? 700 : 500,
                    background: filterCat === cat ? S.orangeGrad : '#fff',
                    color: filterCat === cat ? '#fff' : '#555',
                    border: filterCat === cat ? 'none' : '1.5px solid #E8E8E8',
                    boxShadow:
                      filterCat === cat
                        ? '0 4px 16px rgba(232,65,24,.28)'
                        : 'none',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="card-grid">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="hover-lift"
                style={{
                  background: '#fff',
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid #EBEBEB',
                }}
                onClick={() => onJobClick(job)}
              >
                <div className="img-zoom" style={{ height: 196 }}>
                  <Img
                    src={job.cardImg}
                    style={{ width: '100%', height: '100%' }}
                    fallbackColor={job.color + '44'}
                  />
                </div>
                <div style={{ padding: '18px 20px 22px' }}>
                  <div
                    style={{
                      display: 'flex',
                      gap: 6,
                      marginBottom: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      className="pill"
                      style={{
                        background: job.color + '18',
                        color: job.color,
                        border: `1px solid ${job.color}30`,
                      }}
                    >
                      {job.tag}
                    </span>
                    <span
                      className="pill"
                      style={{ background: '#F5F5F5', color: '#888' }}
                    >
                      📍 {job.location}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: '#AAA',
                      marginBottom: 3,
                      fontWeight: 600,
                    }}
                  >
                    {job.company}
                  </div>
                  <div style={{ fontSize: 13, color: '#777', marginBottom: 9 }}>
                    {job.dept}
                  </div>
                  <p
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      lineHeight: 1.7,
                      color: '#1A1A1A',
                      marginBottom: 16,
                      minHeight: 48,
                    }}
                  >
                    {job.copy}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontSize: 12, color: '#AAA' }}>
                      👥 {job.people}
                    </span>
                    <button
                      className="btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEntry(job);
                      }}
                      style={{
                        background: S.orangeGrad,
                        color: '#fff',
                        padding: '9px 20px',
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    >
                      話を聞きたい
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {jobs.length === 0 && (
            <div
              style={{ textAlign: 'center', padding: '72px 0', color: '#BBB' }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>🔧</div>
              <div>このカテゴリの求人は準備中です</div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/* ─── DETAIL PAGE ───────────────────────────────── */
function DetailPage({ job, onBack, onEntry }) {
  const s = job.story;
  return (
    <>
      {/* Hero */}
      <div style={{ position: 'relative', height: 420, overflow: 'hidden' }}>
        <Img
          src={job.img}
          style={{ width: '100%', height: '100%' }}
          fallbackColor={job.color}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(0,0,0,.72) 0%, rgba(0,0,0,.2) 60%, transparent 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '40px 48px',
          }}
        >
          <button
            onClick={onBack}
            style={{
              background: 'rgba(255,255,255,.15)',
              border: '1px solid rgba(255,255,255,.3)',
              color: '#fff',
              padding: '8px 18px',
              borderRadius: 100,
              fontSize: 12,
              cursor: 'pointer',
              marginBottom: 20,
              backdropFilter: 'blur(8px)',
            }}
          >
            ← 一覧に戻る
          </button>
          <div
            style={{
              display: 'flex',
              gap: 8,
              marginBottom: 12,
              flexWrap: 'wrap',
            }}
          >
            <span
              className="pill"
              style={{ background: job.color, color: '#fff' }}
            >
              {job.category}
            </span>
            <span
              className="pill"
              style={{
                background: 'rgba(255,255,255,.15)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,.3)',
              }}
            >
              📍 {job.location}
            </span>
          </div>
          <h1
            style={{
              ...S.oswald,
              fontSize: 42,
              color: '#fff',
              letterSpacing: 1.5,
              lineHeight: 1.15,
              textShadow: '0 2px 20px rgba(0,0,0,.4)',
            }}
          >
            {job.company}
            <br />
            {job.dept}
          </h1>
        </div>
      </div>

      {/* Body */}
      <div
        style={{ maxWidth: 1180, margin: '0 auto', padding: '52px 32px 80px' }}
      >
        <div className="two-col">
          {/* ── MAIN CONTENT ── */}
          <div>
            {/* Quick copy */}
            <p
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: '#1A1A1A',
                lineHeight: 1.65,
                marginBottom: 40,
                borderLeft: `4px solid ${job.color}`,
                paddingLeft: 20,
              }}
            >
              {job.copy}
            </p>

            {/* WHAT */}
            <div className="story-section">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    background: job.color + '18',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                  }}
                >
                  🏭
                </div>
                <h2
                  style={{
                    ...S.oswald,
                    fontSize: 22,
                    letterSpacing: 1.5,
                    color: '#111',
                  }}
                >
                  このメーカーについて
                </h2>
              </div>
              {s.what.split('\n\n').map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: 15,
                    color: '#444',
                    lineHeight: 1.95,
                    marginBottom: 14,
                  }}
                >
                  {p}
                </p>
              ))}
            </div>

            {/* WHY */}
            <div className="story-section">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    background: job.color + '18',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                  }}
                >
                  🔥
                </div>
                <h2
                  style={{
                    ...S.oswald,
                    fontSize: 22,
                    letterSpacing: 1.5,
                    color: '#111',
                  }}
                >
                  なぜ、この仕事なのか
                </h2>
              </div>
              {s.why.split('\n\n').map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: 15,
                    color: '#444',
                    lineHeight: 1.95,
                    marginBottom: 14,
                  }}
                >
                  {p}
                </p>
              ))}
            </div>

            {/* HOW */}
            <div className="story-section">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    background: job.color + '18',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                  }}
                >
                  ⚙️
                </div>
                <h2
                  style={{
                    ...S.oswald,
                    fontSize: 22,
                    letterSpacing: 1.5,
                    color: '#111',
                  }}
                >
                  現場の一日
                </h2>
              </div>
              {s.how.split('\n\n').map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: 15,
                    color: '#444',
                    lineHeight: 1.95,
                    marginBottom: 14,
                  }}
                >
                  {p}
                </p>
              ))}
            </div>

            {/* PHOTO GALLERY */}
            <div className="story-section">
              <h2
                style={{
                  ...S.oswald,
                  fontSize: 22,
                  letterSpacing: 1.5,
                  color: '#111',
                  marginBottom: 20,
                }}
              >
                現場の様子
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                }}
              >
                {s.gallery.map((src, i) => (
                  <div
                    key={i}
                    className="img-zoom"
                    style={{
                      borderRadius: 10,
                      overflow: 'hidden',
                      height: 180,
                    }}
                  >
                    <Img
                      src={src}
                      style={{ width: '100%', height: '100%' }}
                      fallbackColor={job.color + (i % 2 === 0 ? '55' : '33')}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* MEMBERS */}
            <div className="story-section">
              <h2
                style={{
                  ...S.oswald,
                  fontSize: 22,
                  letterSpacing: 1.5,
                  color: '#111',
                  marginBottom: 20,
                }}
              >
                一緒に働く仲間
              </h2>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              >
                {s.members.map((m, i) => (
                  <div key={i} className="member-card">
                    <div
                      style={{
                        display: 'flex',
                        gap: 14,
                        alignItems: 'flex-start',
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          background: `linear-gradient(135deg, ${job.color}55, ${job.color}AA)`,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 20,
                          flexShrink: 0,
                        }}
                      >
                        👤
                      </div>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 14,
                            color: '#1A1A1A',
                            marginBottom: 2,
                          }}
                        >
                          {m.name}
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            color: '#AAA',
                            marginBottom: 12,
                          }}
                        >
                          {m.role}
                        </div>
                        <div className="pull-quote" style={{ margin: 0 }}>
                          <p
                            style={{
                              fontSize: 14,
                              color: '#555',
                              lineHeight: 1.8,
                              fontStyle: 'italic',
                            }}
                          >
                            「{m.quote}」
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* REQUIREMENTS */}
            <div className="story-section">
              <h2
                style={{
                  ...S.oswald,
                  fontSize: 22,
                  letterSpacing: 1.5,
                  color: '#111',
                  marginBottom: 20,
                }}
              >
                求める人材像
              </h2>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                {s.requirements.map((r, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start',
                      padding: '14px 18px',
                      background: '#FAFAFA',
                      borderRadius: 10,
                      border: '1px solid #EBEBEB',
                    }}
                  >
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        background: S.orangeGrad,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 10,
                        color: '#fff',
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      ✓
                    </div>
                    <span
                      style={{ fontSize: 14, color: '#444', lineHeight: 1.6 }}
                    >
                      {r}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── SIDEBAR ── */}
          <div className="sticky-sidebar">
            {/* Entry CTA */}
            <div
              style={{
                background: '#fff',
                border: '1.5px solid #EBEBEB',
                borderRadius: 16,
                padding: '28px 24px',
                marginBottom: 20,
                boxShadow: '0 4px 24px rgba(0,0,0,.07)',
              }}
            >
              <span
                className="pill"
                style={{
                  background: job.color + '18',
                  color: job.color,
                  border: `1px solid ${job.color}30`,
                  marginBottom: 14,
                  display: 'inline-flex',
                }}
              >
                {job.tag}
              </span>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: '#1A1A1A',
                  lineHeight: 1.5,
                  marginBottom: 8,
                }}
              >
                {job.dept}
              </h3>
              <div style={{ fontSize: 12, color: '#999', marginBottom: 20 }}>
                {job.company}
              </div>
              <button
                className="btn"
                onClick={() => onEntry(job)}
                style={{
                  width: '100%',
                  background: S.orangeGrad,
                  color: '#fff',
                  padding: '16px',
                  borderRadius: 10,
                  fontSize: 15,
                  marginBottom: 10,
                }}
              >
                話を聞きたい →
              </button>
              <p
                style={{
                  fontSize: 11,
                  color: '#BBB',
                  textAlign: 'center',
                  lineHeight: 1.7,
                }}
              >
                応募ではありません。まずはカジュアルにどうぞ。
              </p>
            </div>

            {/* Job info */}
            <div
              style={{
                background: '#FAFAFA',
                borderRadius: 14,
                padding: '22px 22px',
                border: '1px solid #EBEBEB',
              }}
            >
              <h4
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#888',
                  marginBottom: 16,
                  letterSpacing: 1,
                }}
              >
                BASIC INFO
              </h4>
              {[
                ['📍', '勤務地', job.location],
                ['👥', '従業員数', job.people],
                ['🏢', '設立', job.founded],
                ['💴', '給与', s.salary],
                ['🕐', '勤務時間', s.hours],
                ['📅', '休日・休暇', s.holiday],
              ].map(([icon, label, val]) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    gap: 12,
                    padding: '11px 0',
                    borderBottom: '1px solid #EBEBEB',
                  }}
                >
                  <span
                    style={{
                      fontSize: 15,
                      flexShrink: 0,
                      width: 22,
                      textAlign: 'center',
                    }}
                  >
                    {icon}
                  </span>
                  <div>
                    <div
                      style={{ fontSize: 11, color: '#AAA', marginBottom: 2 }}
                    >
                      {label}
                    </div>
                    <div
                      style={{ fontSize: 13, color: '#333', fontWeight: 500 }}
                    >
                      {val}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Revot badge */}
            <div
              style={{
                background: 'linear-gradient(135deg,#FFF8F5,#FFF0EA)',
                border: '1px solid rgba(232,65,24,.15)',
                borderRadius: 12,
                padding: '18px 20px',
                marginTop: 16,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: '#E84118',
                  fontWeight: 700,
                  marginBottom: 6,
                  letterSpacing: 1,
                }}
              >
                POWERED BY REVOT
              </div>
              <p style={{ fontSize: 12, color: '#888', lineHeight: 1.8 }}>
                この求人はRevotチームが現場取材し、原稿を作成しています。掲載企業の費用負担はゼロです。
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
