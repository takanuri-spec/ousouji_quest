// 末井家 大掃除スタンプカード - ステージ＆タスクデータ

const STAGES = [
    // ===== 1F =====
    {
        id: 'genkan',
        name: '玄関・外構',
        icon: '🚪',
        floor: '1F',
        tasks: [
            {
                id: 'genkan-1',
                name: '靴の整理',
                description: '履かない靴を処分し、残りをキレイに並べる',
                items: '靴箱、雑巾、靴用ブラシ',
                time: '15分',
                points: 30
            },
            {
                id: 'genkan-2',
                name: '靴磨き',
                description: '革靴をきれいに磨く',
                items: '靴箱、雑巾、靴用ブラシ',
                time: '15分',
                points: 30
            },
            {
                id: 'genkan-3',
                name: '玄関タイル掃除',
                description: 'ほうきで掃いてから水拭きする',
                items: 'ほうき、バケツ、雑巾、デッキブラシ',
                time: '20分',
                points: 40
            },
            {
                id: 'genkan-4',
                name: '植栽・草むしり',
                description: '雑草を抜き、枯葉を掃除する',
                items: '軍手、ゴミ袋、剪定ばさみ',
                time: '30分',
                points: 60
            }
        ]
    },
    {
        id: 'toilet1f',
        name: '1Fトイレ',
        icon: '🚽',
        floor: '1F',
        tasks: [
            {
                id: 'toilet1f-1',
                name: '便器掃除',
                description: '便器の内側と外側をしっかり掃除',
                items: 'トイレ用洗剤、ブラシ、ゴム手袋、オキシクリーン',
                time: '15分',
                points: 40
            },
            {
                id: 'toilet1f-2',
                name: '床・壁の拭き掃除',
                description: '床と壁を雑巾で拭く',
                items: '消毒液、雑巾、使い捨てシート',
                time: '10分',
                points: 20
            },
            {
                id: 'toilet1f-3',
                name: '備品補充・整理',
                description: 'トイレットペーパー等を補充し整理',
                items: 'トイレットペーパー、消臭剤',
                time: '5分',
                points: 10
            }
        ]
    },
    {
        id: 'senmen',
        name: '洗面所',
        icon: '🪥',
        floor: '1F',
        tasks: [
            {
                id: 'senmen-1',
                name: '洗面台掃除',
                description: '洗面ボウルと蛇口を磨く',
                items: 'スポンジ、歯ブラシ、洗剤',
                time: '15分',
                points: 30
            },
            {
                id: 'senmen-2',
                name: '鏡磨き',
                description: '水垢を落としてピカピカに',
                items: '新聞紙、洗剤、クロス',
                time: '10分',
                points: 20
            },
            {
                id: 'senmen-3',
                name: '収納整理',
                description: '引き出し・棚の整理',
                items: 'ゴミ袋、収納ボックス',
                time: '15分',
                points: 30
            },
            {
                id: 'senmen-4',
                name: '床掃除',
                description: '洗面所床の雑巾がけ',
                items: '雑巾',
                time: '5分',
                points: 10
            }
        ]
    },
    {
        id: 'closet',
        name: 'クローゼット',
        icon: '👕',
        floor: '1F',
        tasks: [
            {
                id: 'closet-1',
                name: '衣類の整理',
                description: '着ない服を仕分けして処分',
                items: 'ゴミ袋、収納ケース、ハンガー',
                time: '45分',
                points: 80
            },
            {
                id: 'closet-2',
                name: '掃除機がけ',
                description: 'クローゼット内のホコリを吸い取る',
                items: '掃除機、ノズル',
                time: '10分',
                points: 20
            },
            {
                id: 'closet-3',
                name: '防虫剤の交換',
                description: '古い防虫剤を捨てて新しいものに',
                items: '防虫剤、除湿剤',
                time: '5分',
                points: 10
            }
        ]
    },
    {
        id: 'bathroom',
        name: '浴室',
        icon: '🛁',
        floor: '1F',
        tasks: [
            {
                id: 'bathroom-1',
                name: '浴槽掃除',
                description: '浴槽を洗剤でゴシゴシ洗う',
                items: 'お風呂用洗剤、スポンジ、ブラシ',
                time: '20分',
                points: 40
            },
            {
                id: 'bathroom-2',
                name: 'カビ取り',
                description: '目地のカビをキレイに落とす',
                items: 'カビ取り剤、歯ブラシ、ゴム手袋、マスク',
                time: '30分',
                points: 70
            },
            {
                id: 'bathroom-3',
                name: '排水口掃除',
                description: '髪の毛やゴミを取り除く',
                items: 'パイプクリーナー、ゴム手袋、ブラシ',
                time: '15分',
                points: 40
            },
            {
                id: 'bathroom-4',
                name: '換気扇掃除',
                description: 'フィルターとファンの汚れを落とす',
                items: '中性洗剤、ブラシ、雑巾',
                time: '20分',
                points: 50
            }
        ]
    },
    {
        id: 'kidsroom',
        name: '子供部屋',
        icon: '🧸',
        floor: '1F',
        tasks: [
            {
                id: 'kidsroom-1',
                name: '棚の整理',
                description: '使わないものを処分・寄付',
                items: 'ゴミ袋、収納ボックス',
                time: '30分',
                points: 50
            },
            {
                id: 'kidsroom-2',
                name: '本・教科書の整理',
                description: '不要な本を処分してキレイに並べる',
                items: '本棚、ゴミ袋',
                time: '20分',
                points: 40
            },
            {
                id: 'kidsroom-3',
                name: '床・棚の掃除',
                description: '掃除機をかけて拭き掃除',
                items: '掃除機、雑巾',
                time: '15分',
                points: 30
            }
        ]
    },
    {
        id: 'study',
        name: '書斎',
        icon: '📚',
        floor: '1F',
        tasks: [
            {
                id: 'study-1',
                name: 'デスク周りの整理',
                description: '書類を整理して不要なものを処分',
                items: 'ファイル、シュレッダー、ゴミ袋',
                time: '30分',
                points: 50
            },
            {
                id: 'study-2',
                name: 'PC・電子機器の掃除',
                description: 'キーボードや画面のホコリを取る',
                items: 'エアダスター、クロス、綿棒',
                time: '15分',
                points: 30
            },
            {
                id: 'study-3',
                name: '本棚・引き出しの整理',
                description: '本を整理してホコリを払う',
                items: 'はたき、雑巾',
                time: '20分',
                points: 40
            },
            {
                id: 'study-4',
                name: '床・窓掃除',
                description: '掃除機と拭き掃除、窓ふき',
                items: '掃除機、雑巾、ガラス用洗剤',
                time: '20分',
                points: 40
            }
        ]
    },
    {
        id: 'nando',
        name: '押入',
        icon: '🗄️',
        floor: '1F',
        tasks: [
            {
                id: 'nando-1',
                name: '不用品の処分',
                description: '使わないものを思い切って処分',
                items: 'ゴミ袋、段ボール',
                time: '60分',
                points: 100
            },
            {
                id: 'nando-2',
                name: '整理整頓',
                description: 'カテゴリ別に分けて収納',
                items: '収納ケース、ラベル',
                time: '30分',
                points: 50
            },
            {
                id: 'nando-3',
                name: '掃除・換気',
                description: 'ホコリを取って換気',
                items: '掃除機、はたき',
                time: '15分',
                points: 30
            }
        ]
    },

    // ===== 全体・通路 =====
    {
        id: 'stairs',
        name: '階段・廊下',
        icon: '🪜',
        floor: '1F↔2F↔3F',
        tasks: [
            {
                id: 'stairs-1',
                name: '掃除機がけ',
                description: '各段のホコリやゴミを吸い取る',
                items: '掃除機、ノズル',
                time: '15分',
                points: 30
            },
            {
                id: 'stairs-2',
                name: '手すり・照明拭き',
                description: '手すりを消毒して拭く',
                items: '消毒液、雑巾',
                time: '10分',
                points: 20
            },
            {
                id: 'stairs-3',
                name: '壁・巾木の掃除',
                description: '壁の汚れと巾木のホコリを取る',
                items: 'はたき、雑巾',
                time: '15分',
                points: 30
            }
        ]
    },

    // ===== 2F =====
    {
        id: 'toilet2f',
        name: '2Fトイレ',
        icon: '🚽',
        floor: '2F',
        tasks: [
            {
                id: 'toilet2f-1',
                name: '便器掃除',
                description: '便器の内側と外側をしっかり掃除',
                items: 'トイレ用洗剤、ブラシ、ゴム手袋',
                time: '15分',
                points: 40
            },
            {
                id: 'toilet2f-2',
                name: '床・壁の拭き掃除',
                description: '床と壁を消毒液で拭く',
                items: '消毒液、雑巾、使い捨てシート',
                time: '10分',
                points: 20
            },
            {
                id: 'toilet2f-3',
                name: '備品補充・整理',
                description: 'トイレットペーパー等を補充し整理',
                items: 'トイレットペーパー、消臭剤',
                time: '5分',
                points: 10
            }
        ]
    },
    {
        id: 'masterbed',
        name: 'お母さんの部屋',
        icon: '🛏️',
        floor: '2F',
        tasks: [
            {
                id: 'masterbed-1',
                name: 'ベッドメイキング',
                description: 'シーツを洗濯してベッドを整える',
                items: '洗濯機、新しいシーツ',
                time: '20分',
                points: 40
            },
            {
                id: 'masterbed-2',
                name: '整理',
                description: '物品を整理',
                items: '収納ケース、ゴミ袋',
                time: '30分',
                points: 50
            },
            {
                id: 'masterbed-3',
                name: '床・窓掃除',
                description: '掃除機と拭き掃除、窓ふき',
                items: '掃除機、雑巾、ガラス用洗剤',
                time: '20分',
                points: 40
            }
        ]
    },
    {
        id: 'living',
        name: 'リビング',
        icon: '🛋️',
        floor: '2F',
        tasks: [
            {
                id: 'living-1',
                name: 'ソファー・家具掃除',
                description: 'ソファーやテーブル、家具を拭き掃除',
                items: '布用クリーナー、雑巾、コロコロ、ソファーオイル',
                time: '40分',
                points: 60
            },
            {
                id: 'living-2',
                name: 'テレビ周り掃除',
                description: 'テレビ画面とテレビ台の掃除',
                items: '画面用クロス、はたき',
                time: '15分',
                points: 30
            },
            {
                id: 'living-3',
                name: '床掃除',
                description: '掃除機をかけて拭き掃除',
                items: '掃除機、雑巾',
                time: '20分',
                points: 40
            },
            {
                id: 'living-4',
                name: '窓・ブラインド掃除【中ボス】',
                description: '窓ガラスを拭いて、ブラインドを一枚一枚ホコリ取り。枚数多いぞ！',
                items: 'ガラス用洗剤、バケツ、雑巾',
                time: '90分',
                points: 120,
                isMidBoss: true
            },
            {
                id: 'living-5',
                name: '棚掃除・整理',
                description: '棚の物・書類を掃除して整理',
                items: '掃除機、雑巾',
                time: '90分',
                points: 80
            },
            {
                id: 'living-6',
                name: '屋根裏部屋掃除・整理',
                description: '屋根裏を掃除して整理',
                items: '掃除機、雑巾、段ボール',
                time: '90分',
                points: 80
            }
        ]
    },
    {
        id: 'kitchen',
        name: 'キッチン',
        icon: '🍳',
        floor: '2F',
        tasks: [
            {
                id: 'kitchen-1',
                name: 'コンロ掃除',
                description: '油汚れをしっかり落とす',
                items: '油汚れ用洗剤、スポンジ、歯ブラシ',
                time: '30分',
                points: 60
            },
            {
                id: 'kitchen-2',
                name: '👹 換気扇掃除【大ボス】',
                description: '長年の油汚れが蓄積した最強の敵！フィルターとファンを分解して徹底的に油を落とせ！',
                items: '換気扇用洗剤、ゴム手袋、ブラシ、バケツ、オキシクリーン',
                time: '60分',
                points: 200,
                isBoss: true
            },
            {
                id: 'kitchen-3',
                name: '冷蔵庫掃除',
                description: '中身を出して拭き掃除、賞味期限チェック',
                items: '雑巾、消毒スプレー、ゴミ袋',
                time: '30分',
                points: 60
            },
            {
                id: 'kitchen-4',
                name: 'シンク・排水口掃除',
                description: 'シンクを磨き排水口のヌメリを取る',
                items: 'シンク用洗剤、スポンジ、パイプクリーナー',
                time: '20分',
                points: 40
            },
            {
                id: 'kitchen-5',
                name: '食器棚の整理',
                description: '食器を整理して棚を拭く',
                items: '雑巾、収納グッズ',
                time: '20分',
                points: 40
            },
            {
                id: 'kitchen-6',
                name: '窓・ブラインド掃除',
                description: '窓ガラスを磨きブラインドを掃除',
                items: 'ガラス用洗剤、バケツ、雑巾',
                time: '20分',
                points: 30
            }
        ]
    },
    {
        id: 'dining',
        name: 'ダイニング',
        icon: '🍽️',
        floor: '2F',
        tasks: [
            {
                id: 'dining-1',
                name: 'テーブル・椅子掃除',
                description: 'ダイニングテーブルと椅子を拭く',
                items: '中性洗剤、雑巾、椅子用クリーナー',
                time: '20分',
                points: 40
            },
            {
                id: 'dining-2',
                name: '照明掃除',
                description: 'ペンダントライトのホコリを取る',
                items: '雑巾',
                time: '15分',
                points: 30
            },
            {
                id: 'dining-3',
                name: '床掃除',
                description: '食べこぼしをキレイに掃除',
                items: '掃除機、雑巾',
                time: '15分',
                points: 30
            }
        ]
    },
    {
        id: 'balcony',
        name: 'ベランダ',
        icon: '🌿',
        floor: '2F',
        tasks: [
            {
                id: 'balcony-1',
                name: '床掃除',
                description: 'ほうきで掃き掃除',
                items: 'ほうき、ちりとり',
                time: '30分',
                points: 60
            },
            {
                id: 'balcony-2',
                name: 'プランター掃除',
                description: 'プランターの整理',
                items: 'スコップ、軍手',
                time: '30分',
                points: 50
            },
            {
                id: 'balcony-3',
                name: '排水溝掃除',
                description: '落ち葉やゴミを取り除く',
                items: 'ゴム手袋、ゴミ袋、ブラシ',
                time: '15分',
                points: 30
            },
            {
                id: 'balcony-4',
                name: '物干し竿の拭き掃除',
                description: '物干し竿をキレイに拭く',
                items: '雑巾',
                time: '10分',
                points: 20
            }
        ]
    }
];
