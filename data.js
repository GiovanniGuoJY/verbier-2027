// 2027 Shenzhen Verbier Festival — Complete Bilingual Dataset (28 Concerts, Feb 9–18, 2027)

window.VERBIER_DATA = {
  festival: {
    zh: "2027 深圳韦尔比耶音乐周",
    en: "2027 Shenzhen Verbier Festival",
    datesZh: "2027年2月9日 – 2月18日（正月初四至十三）",
    datesEn: "Feb 9 – Feb 18, 2027 · Lunar New Year",
  },
  venues: {
    grand: {
      id: "grand",
      zh: "深圳音乐厅演奏大厅",
      shortZh: "演奏大厅",
      en: "Shenzhen Concert Hall · Symphony Hall",
      shortEn: "Symphony Hall",
      color: "coral"
    },
    chamber: {
      id: "chamber",
      zh: "深圳音乐厅小剧场",
      shortZh: "小剧场",
      en: "Shenzhen Concert Hall · Chamber Hall",
      shortEn: "Chamber Hall",
      color: "teal"
    },
    antuoshan: {
      id: "antuoshan",
      zh: "安托山公共文化中心七楼音乐厅",
      shortZh: "安托山7F",
      en: "Antuoshan Public Culture Center · 7F Hall",
      shortEn: "Antuoshan 7F",
      color: "cobalt"
    },
    tbc: {
      id: "tbc",
      zh: "场地待定（盲盒加场）",
      shortZh: "待定/盲盒",
      en: "Venue TBC · Surprise Late-Night",
      shortEn: "Venue TBC",
      color: "rose"
    }
  },
  days: [
    { date: "2027-02-09", label: "2.09", weekdayZh: "周二", weekdayEn: "Tue", lunar: "正月初四" },
    { date: "2027-02-10", label: "2.10", weekdayZh: "周三", weekdayEn: "Wed", lunar: "正月初五" },
    { date: "2027-02-11", label: "2.11", weekdayZh: "周四", weekdayEn: "Thu", lunar: "正月初六" },
    { date: "2027-02-12", label: "2.12", weekdayZh: "周五", weekdayEn: "Fri", lunar: "正月初七" },
    { date: "2027-02-13", label: "2.13", weekdayZh: "周六", weekdayEn: "Sat", lunar: "正月初八" },
    { date: "2027-02-14", label: "2.14", weekdayZh: "周日", weekdayEn: "Sun", lunar: "正月初九 · 情人节" },
    { date: "2027-02-15", label: "2.15", weekdayZh: "周一", weekdayEn: "Mon", lunar: "正月初十" },
    { date: "2027-02-16", label: "2.16", weekdayZh: "周二", weekdayEn: "Tue", lunar: "正月十一" },
    { date: "2027-02-17", label: "2.17", weekdayZh: "周三", weekdayEn: "Wed", lunar: "正月十二" },
    { date: "2027-02-18", label: "2.18", weekdayZh: "周四", weekdayEn: "Thu", lunar: "正月十三" }
  ],
  concerts: [
    // DAY 1: Feb 9
    {
      id: "c01",
      date: "2027-02-09",
      time: "20:00",
      period: "evening",
      venue: "grand",
      titleZh: "开幕音乐会—民族瑰宝",
      titleEn: "Opening Gala — National Treasures",
      durationZh: "约110分钟（含中场休息）",
      durationEn: "ca. 110 min (incl. intermission)",
      prices: "980 / 780 / 580 / 480 / 380 / 280 / 180 / 100（惠民票）",
      tags: ["管弦乐/室内乐团", "小提琴", "钢琴", "声乐/京剧"],
      artists: [
        { roleZh: "演出团体", roleEn: "Orchestra", zh: "韦尔比耶音乐节室内乐团", en: "Verbier Festival Chamber Orchestra" },
        { roleZh: "指挥", roleEn: "Conductor", zh: "加伯尔·塔卡克斯-纳吉", en: "Gábor Takács-Nagy" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "约书亚·贝尔", en: "Joshua Bell" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "尼古拉·卢甘斯基", en: "Nikolai Lugansky" },
        { roleZh: "特邀", roleEn: "Guest Ensemble", zh: "深圳京剧院", en: "Shenzhen Peking Opera Theatre" }
      ],
      program: [
        { composerZh: "安东尼·德沃夏克", composerEn: "Antonín Dvořák", workZh: "f小调浪漫曲，Op. 11", workEn: "Romance in F minor, Op. 11", noteZh: "小提琴：约书亚·贝尔", noteEn: "Violin: Joshua Bell" },
        { composerZh: "谢尔盖·拉赫玛尼诺夫", composerEn: "Sergei Rachmaninoff", workZh: "c小调第二钢琴协奏曲，Op. 18", workEn: "Piano Concerto No. 2 in C minor, Op. 18", noteZh: "钢琴：尼古拉·卢甘斯基", noteEn: "Piano: Nikolai Lugansky" },
        { intermission: true },
        { composerZh: "京剧与乐队（编配：杨乃林）", composerEn: "Peking Opera & Orchestra (arr. Yang Nailin)", workZh: "“海岛冰轮初转腾”，选自《贵妃醉酒》", workEn: "“The Ice Wheel Rises Over the Island” from The Drunken Concubine", noteZh: "特邀：深圳京剧院", noteEn: "Guest: Shenzhen Peking Opera Theatre" },
        { composerZh: "安东尼·德沃夏克", composerEn: "Antonín Dvořák", workZh: "G大调第八交响曲，Op. 88", workEn: "Symphony No. 8 in G major, Op. 88" }
      ]
    },

    // DAY 2: Feb 10
    {
      id: "c02",
      date: "2027-02-10",
      time: "11:00",
      period: "morning",
      venue: "grand",
      titleZh: "变奏与私语",
      titleEn: "Variations & Whispers",
      durationZh: "约60分钟（无中场休息）",
      durationEn: "ca. 60 min (no intermission)",
      prices: "380 / 280 / 220 / 180 / 120 / 80（惠民票）",
      tags: ["钢琴"],
      artists: [
        { roleZh: "钢琴", roleEn: "Piano", zh: "贝佐德·阿布杜瑞莫夫", en: "Behzod Abduraimov" }
      ],
      program: [
        { composerZh: "约翰内斯·勃拉姆斯", composerEn: "Johannes Brahms", workZh: "四首钢琴小品，Op. 119", workEn: "Four Piano Pieces, Op. 119" },
        { composerZh: "卡尔·车尔尼", composerEn: "Carl Czerny", workZh: "罗德主题变奏曲，Op. 33", workEn: "Variations on a Theme by Rode, Op. 33" },
        { composerZh: "克劳德·德彪西", composerEn: "Claude Debussy", workZh: "贝加摩组曲，CD 82", workEn: "Suite bergamasque, CD 82" },
        { composerZh: "伊戈尔·斯特拉文斯基", composerEn: "Igor Stravinsky", workZh: "《彼得鲁什卡》三首选段", workEn: "Three Movements from Petrushka" }
      ]
    },
    {
      id: "c03",
      date: "2027-02-10",
      time: "14:30",
      period: "afternoon",
      venue: "chamber",
      titleZh: "邵子瑜的幻想与漫步",
      titleEn: "Ziyu Shao: Fantasies & Promenade",
      durationZh: "约80分钟（无中场休息）",
      durationEn: "ca. 80 min (no intermission)",
      prices: "280 / 220 / 160 / 120 / 80（惠民票）",
      tags: ["钢琴"],
      artists: [
        { roleZh: "钢琴", roleEn: "Piano", zh: "邵子瑜", en: "Ziyu Shao" }
      ],
      program: [
        { composerZh: "弗朗茨·李斯特", composerEn: "Franz Liszt", workZh: "巴赫主题幻想曲与赋格，S.529", workEn: "Fantasy and Fugue on the Theme B-A-C-H, S. 529" },
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "g小调幻想曲，Op. 77", workEn: "Fantasia in G minor, Op. 77" },
        { composerZh: "曼努埃尔·德·法雅", composerEn: "Manuel de Falla", workZh: "贝蒂卡幻想曲", workEn: "Fantasia Bética" },
        { composerZh: "亚历山大·斯克里亚宾", composerEn: "Alexander Scriabin", workZh: "b小调幻想曲，Op. 28", workEn: "Fantaisie in B minor, Op. 28" },
        { composerZh: "穆捷斯特·穆索尔斯基", composerEn: "Modest Mussorgsky", workZh: "图画展览会", workEn: "Pictures at an Exhibition" }
      ]
    },
    {
      id: "c04",
      date: "2027-02-10",
      time: "20:00",
      period: "evening",
      venue: "grand",
      titleZh: "大卫·葛瑞特“不朽之旅”世界首演",
      titleEn: "David Garrett “Iconic / Timeless Journey” World Premiere",
      durationZh: "约105分钟（含中场休息）",
      durationEn: "ca. 105 min (incl. intermission)",
      prices: "1080 / 880 / 680 / 580 / 480 / 380 / 280 / 180（惠民票）",
      tags: ["小提琴", "钢琴", "室内乐重奏"],
      artists: [
        { roleZh: "小提琴", roleEn: "Violin", zh: "大卫·葛瑞特", en: "David Garrett" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "朱利安·昆汀", en: "Julien Quentin" },
        { roleZh: "吉他", roleEn: "Guitar", zh: "弗兰克·范·德·海登", en: "Franck van der Heijden" }
      ],
      program: [
        { composerZh: "彼得·伊里奇·柴可夫斯基", composerEn: "Pyotr Ilyich Tchaikovsky", workZh: "忧伤圆舞曲，选自《六首小品》Op. 51", workEn: "Valse sentimentale, from Six Pieces, Op. 51" },
        { composerZh: "弗里茨·克莱斯勒", composerEn: "Fritz Kreisler", workZh: "马尔蒂尼风格的小行板", workEn: "Andantino in the Style of Martini" },
        { composerZh: "弗兰切斯科·马里亚·韦拉奇尼", composerEn: "Francesco Maria Veracini", workZh: "快板，选自A大调小提琴奏鸣曲，Op. 1 No. 7", workEn: "Allegro from Violin Sonata in A major, Op. 1 No. 7" },
        { composerZh: "约翰·威廉姆斯", composerEn: "John Williams", workZh: "电影《辛德勒的名单》主题曲", workEn: "Theme from Schindler's List" },
        { composerZh: "约翰·塞巴斯蒂安·巴赫", composerEn: "Johann Sebastian Bach", workZh: "众赞歌前奏曲，BWV 147", workEn: "Jesu, Joy of Man's Desiring, BWV 147" },
        { composerZh: "谢尔盖·普罗科菲耶夫", composerEn: "Sergei Prokofiev", workZh: "进行曲，选自歌剧《三橘爱》Op. 33", workEn: "March from The Love for Three Oranges, Op. 33" },
        { composerZh: "罗伯特·舒曼", composerEn: "Robert Schumann", workZh: "纯朴而真挚，选自《三首浪漫曲》，Op. 94", workEn: "Einfach, innig from Three Romances, Op. 94" },
        { composerZh: "让·西贝柳斯", composerEn: "Jean Sibelius", workZh: "夜曲，选自《伯沙撒的盛宴》Op. 51", workEn: "Nocturne from Belshazzar's Feast, Op. 51" },
        { composerZh: "弗雷德里克·肖邦", composerEn: "Frédéric Chopin", workZh: "E大调第三首练习曲“离别”，Op. 10", workEn: "Étude in E major, Op. 10 No. 3 “Tristesse”" },
        { composerZh: "亨里克·维尼亚夫斯基", composerEn: "Henryk Wieniawski", workZh: "传奇曲，Op. 17", workEn: "Légende, Op. 17" },
        { composerZh: "弗里茨·克莱斯勒", composerEn: "Fritz Kreisler", workZh: "狩猎（卡尔捷风格）", workEn: "La Chasse (in the Style of Cartier)" },
        { composerZh: "卡米耶·圣-桑", composerEn: "Camille Saint-Saëns", workZh: "骷髅之舞，Op. 40", workEn: "Danse macabre, Op. 40" },
        { intermission: true },
        { composerZh: "儒勒·马斯涅", composerEn: "Jules Massenet", workZh: "挽歌", workEn: "Élégie" },
        { composerZh: "沃尔夫冈·阿马德乌斯·莫扎特", composerEn: "Wolfgang Amadeus Mozart", workZh: "小步舞曲，选自《D大调嬉游曲》K. 334", workEn: "Menuet from Divertimento in D major, K. 334" },
        { composerZh: "尼科罗·帕格尼尼", composerEn: "Niccolò Paganini", workZh: "如歌，Op. 17, MS 109", workEn: "Cantabile in D major, Op. 17, MS 109" },
        { composerZh: "格里戈拉什·迪尼库", composerEn: "Grigoraș Dinicu", workZh: "霍拉舞曲", workEn: "Hora staccato" },
        { composerZh: "德米特里·肖斯塔科维奇", composerEn: "Dmitri Shostakovich", workZh: "第二圆舞曲", workEn: "Waltz No. 2" },
        { composerZh: "克劳德·德彪西", composerEn: "Claude Debussy", workZh: "美丽黄昏，CD 84", workEn: "Beau soir, CD 84" },
        { composerZh: "约翰内斯·勃拉姆斯", composerEn: "Johannes Brahms", workZh: "升f小调第17首匈牙利舞曲，WoO 1", workEn: "Hungarian Dance No. 17 in F-sharp minor, WoO 1" },
        { composerZh: "谢尔盖·拉赫玛尼诺夫", composerEn: "Sergei Rachmaninoff", workZh: "柔板，选自e小调第二交响曲，Op. 27", workEn: "Adagio from Symphony No. 2 in E minor, Op. 27" },
        { composerZh: "贾科莫·普契尼", composerEn: "Giacomo Puccini", workZh: "今夜无人入睡，选自歌剧《图兰朵》SC 91", workEn: "Nessun dorma from Turandot, SC 91" },
        { composerZh: "费利克斯·门德尔松", composerEn: "Felix Mendelssohn", workZh: "稍快的行板，选自《无词歌》Op. 19b", workEn: "Andante con moto from Songs Without Words, Op. 19b" },
        { composerZh: "帕布罗·德·萨拉萨蒂", composerEn: "Pablo de Sarasate", workZh: "安达卢西亚浪漫曲，选自《西班牙舞曲》Op. 22 No. 1", workEn: "Romanza Andaluza, Op. 22 No. 1" },
        { composerZh: "奥托卡尔·诺瓦契克", composerEn: "Ottokar Nováček", workZh: "无穷动", workEn: "Perpetuum mobile" }
      ]
    },

    // DAY 3: Feb 11
    {
      id: "c05",
      date: "2027-02-11",
      time: "11:00",
      period: "morning",
      venue: "grand",
      titleZh: "室内乐音乐会：格里格与圣桑",
      titleEn: "Chamber Concert: Grieg & Saint-Saëns",
      durationZh: "约70分钟（无中场休息）",
      durationEn: "ca. 70 min (no intermission)",
      prices: "480 / 380 / 280 / 180 / 120 / 80（惠民票）",
      tags: ["室内乐重奏", "小提琴", "中提琴", "大提琴", "钢琴"],
      artists: [
        { roleZh: "小提琴", roleEn: "Violin", zh: "丹尼尔·洛扎科维奇", en: "Daniel Lozakovich" },
        { roleZh: "中提琴", roleEn: "Viola", zh: "布莱斯·郑·恩斯特伦", en: "Blythe Teh Engstroem" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "巴勃罗·费兰德斯", en: "Pablo Ferrández" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "贝佐德·阿布杜瑞莫夫", en: "Behzod Abduraimov" }
      ],
      program: [
        { composerZh: "爱德华·格里格", composerEn: "Edvard Grieg", workZh: "c小调第三小提琴奏鸣曲，Op. 45", workEn: "Violin Sonata No. 3 in C minor, Op. 45", noteZh: "洛扎科维奇 / 阿布杜瑞莫夫", noteEn: "Lozakovich / Abduraimov" },
        { composerZh: "爱德华·格里格", composerEn: "Edvard Grieg", workZh: "c小调活泼的行板，EG 116", workEn: "Andante con moto in C minor, EG 116", noteZh: "洛扎科维奇 / 费兰德斯 / 阿布杜瑞莫夫", noteEn: "Lozakovich / Ferrández / Abduraimov" },
        { composerZh: "卡米耶·圣-桑", composerEn: "Camille Saint-Saëns", workZh: "降B大调钢琴四重奏，Op. 41", workEn: "Piano Quartet in B-flat major, Op. 41", noteZh: "洛扎科维奇 / 阿布杜瑞莫夫 / 恩斯特伦 / 费兰德斯", noteEn: "Lozakovich / Abduraimov / Engstroem / Ferrández" }
      ]
    },
    {
      id: "c06",
      date: "2027-02-11",
      time: "14:30",
      period: "afternoon",
      venue: "antuoshan",
      titleZh: "卢甘斯基的浪漫四境",
      titleEn: "Nikolai Lugansky: Four Romantic Horizons",
      durationZh: "约70分钟（无中场休息）",
      durationEn: "ca. 70 min (no intermission)",
      prices: "680 / 480 / 280 / 100（惠民票）",
      tags: ["钢琴"],
      artists: [
        { roleZh: "钢琴", roleEn: "Piano", zh: "尼古拉·卢甘斯基", en: "Nikolai Lugansky" }
      ],
      program: [
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "G大调第十六钢琴奏鸣曲，Op. 31 No. 1", workEn: "Piano Sonata No. 16 in G major, Op. 31 No. 1" },
        { composerZh: "罗伯特·舒曼", composerEn: "Robert Schumann", workZh: "C大调幻想曲，Op. 17", workEn: "Fantasie in C major, Op. 17" },
        { composerZh: "弗雷德里克·肖邦", composerEn: "Frédéric Chopin", workZh: "船歌，Op. 60", workEn: "Barcarolle in F-sharp major, Op. 60" },
        { composerZh: "弗雷德里克·肖邦", composerEn: "Frédéric Chopin", workZh: "降A大调波罗乃兹舞曲，Op. 53", workEn: "Polonaise in A-flat major, Op. 53 “Heroic”" }
      ]
    },
    {
      id: "c07",
      date: "2027-02-11",
      time: "20:00",
      period: "evening",
      venue: "grand",
      titleZh: "巴巴扬和贝尔的古典与浪漫",
      titleEn: "Babayan & Bell: Classical to Romantic",
      durationZh: "约120分钟（含中场休息）",
      durationEn: "ca. 120 min (incl. intermission)",
      prices: "980 / 780 / 580 / 480 / 380 / 280 / 180 / 100（惠民票）",
      tags: ["管弦乐/室内乐团", "钢琴", "小提琴"],
      artists: [
        { roleZh: "演出团体", roleEn: "Orchestra", zh: "韦尔比耶音乐节室内乐团", en: "Verbier Festival Chamber Orchestra" },
        { roleZh: "指挥", roleEn: "Conductor", zh: "加伯尔·塔卡克斯-纳吉", en: "Gábor Takács-Nagy" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "谢尔盖·巴巴扬", en: "Sergei Babayan" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "约书亚·贝尔", en: "Joshua Bell" }
      ],
      program: [
        { composerZh: "沃尔夫冈·阿马德乌斯·莫扎特", composerEn: "Wolfgang Amadeus Mozart", workZh: "降E大调第九钢琴协奏曲，K. 271", workEn: "Piano Concerto No. 9 in E-flat major, K. 271 “Jeunehomme”", noteZh: "钢琴：谢尔盖·巴巴扬", noteEn: "Piano: Sergei Babayan" },
        { composerZh: "马克斯·布鲁赫", composerEn: "Max Bruch", workZh: "苏格兰幻想曲，Op. 46", workEn: "Scottish Fantasy, Op. 46", noteZh: "小提琴：约书亚·贝尔", noteEn: "Violin: Joshua Bell" },
        { intermission: true },
        { composerZh: "费利克斯·门德尔松", composerEn: "Felix Mendelssohn", workZh: "a小调第三交响曲“苏格兰”，Op. 56", workEn: "Symphony No. 3 in A minor, Op. 56 “Scottish”" }
      ]
    },

    // DAY 4: Feb 12
    {
      id: "c08",
      date: "2027-02-12",
      time: "11:00",
      period: "morning",
      venue: "grand",
      titleZh: "春天的礼赞——贝尔的小提琴独奏音乐会",
      titleEn: "Tribute to Spring — Joshua Bell Violin Recital",
      durationZh: "约65分钟（无中场休息）",
      durationEn: "ca. 65 min (no intermission)",
      prices: "580 / 380 / 280 / 180 / 120 / 80（惠民票）",
      tags: ["小提琴", "钢琴"],
      artists: [
        { roleZh: "小提琴", roleEn: "Violin", zh: "约书亚·贝尔", en: "Joshua Bell" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "杰瑞米·登克", en: "Jeremy Denk" }
      ],
      program: [
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "F大调第五小提琴奏鸣曲“春天”，Op. 24", workEn: "Violin Sonata No. 5 in F major, Op. 24 “Spring”" },
        { composerZh: "约翰·塞巴斯蒂安·巴赫", composerEn: "Johann Sebastian Bach", workZh: "恰空，选自第二无伴奏小提琴组曲，BWV 1004", workEn: "Chaconne from Violin Partita No. 2 in D minor, BWV 1004", noteZh: "小提琴：约书亚·贝尔", noteEn: "Violin: Joshua Bell" },
        { composerZh: "沃尔夫冈·阿马德乌斯·莫扎特", composerEn: "Wolfgang Amadeus Mozart", workZh: "a小调回旋曲，K. 511", workEn: "Rondo in A minor, K. 511", noteZh: "钢琴：杰瑞米·登克", noteEn: "Piano: Jeremy Denk" },
        { composerZh: "莫里斯·拉威尔", composerEn: "Maurice Ravel", workZh: "G大调第二小提琴奏鸣曲，M. 77", workEn: "Violin Sonata No. 2 in G major, M. 77" }
      ]
    },
    {
      id: "c09",
      date: "2027-02-12",
      time: "14:30",
      period: "afternoon",
      venue: "grand",
      titleZh: "安德烈与昆汀的低音吟游",
      titleEn: "Marc André & Julien Quentin: Bass Minstrelsy",
      durationZh: "约70分钟（无中场休息）",
      durationEn: "ca. 70 min (no intermission)",
      prices: "480 / 380 / 280 / 180 / 80（惠民票）",
      tags: ["低音提琴", "钢琴"],
      artists: [
        { roleZh: "低音提琴", roleEn: "Double Bass", zh: "马克·安德烈", en: "Marc André" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "朱利安·昆汀", en: "Julien Quentin" }
      ],
      program: [
        { composerZh: "弗拉基米尔·索坦（改编：马克·安德烈）", composerEn: "Vladimir Soltan (arr. Marc André)", workZh: "悲歌", workEn: "Élégie" },
        { composerZh: "彼得·伊里奇·柴可夫斯基", composerEn: "Pyotr Ilyich Tchaikovsky", workZh: "忧伤圆舞曲，选自《六首小品》Op. 51", workEn: "Valse sentimentale, Op. 51" },
        { composerZh: "罗伯特·舒曼", composerEn: "Robert Schumann", workZh: "声乐套曲《诗人之恋》，Op. 48", workEn: "Dichterliebe, Op. 48" },
        { composerZh: "阿斯托尔·皮亚佐拉（改编：马克·安德烈）", composerEn: "Astor Piazzolla (arr. Marc André)", workZh: "1960夜总会，选自《探戈的历史》", workEn: "Nightclub 1960 from Histoire du Tango" },
        { composerZh: "安东尼·德沃夏克（改编：克莱斯勒 / 安德烈）", composerEn: "Antonín Dvořák (arr. Kreisler / André)", workZh: "母亲教我的歌，Op. 55 No. 4", workEn: "Songs My Mother Taught Me, Op. 55 No. 4" },
        { composerZh: "克劳德·德彪西（改编：罗伦斯 / 安德烈）", composerEn: "Claude Debussy (arr. Roelens / André)", workZh: "美丽黄昏，CD 84", workEn: "Beau soir, CD 84" },
        { composerZh: "克劳德·德彪西（改编：罗伦斯 / 安德烈）", composerEn: "Claude Debussy (arr. Roelens / André)", workZh: "月光，选自《贝加摩组曲》CD 82", workEn: "Clair de lune from Suite bergamasque, CD 82" },
        { composerZh: "曼努埃尔·德·法雅", composerEn: "Manuel de Falla", workZh: "第一西班牙舞曲，选自《人生短暂》", workEn: "Spanish Dance No. 1 from La vida breve" },
        { composerZh: "克里斯托夫·维利巴尔德·格鲁克（改编：克莱斯勒）", composerEn: "C. W. Gluck (arr. Kreisler)", workZh: "旋律，选自《奥菲欧与尤丽狄茜》", workEn: "Mélodie from Orfeo ed Euridice" },
        { composerZh: "埃尼奥·莫里康内（改编：马克·安德烈）", composerEn: "Ennio Morricone (arr. Marc André)", workZh: "电影《天堂电影院》主题曲", workEn: "Main Theme from Cinema Paradiso" },
        { composerZh: "阿斯托尔·皮亚佐拉（改编：马克·安德烈）", composerEn: "Astor Piazzolla (arr. Marc André)", workZh: "我是玛丽亚，选自《布宜诺斯艾利斯的玛丽亚》", workEn: "Yo soy María from María de Buenos Aires" }
      ]
    },
    {
      id: "c10",
      date: "2027-02-12",
      time: "20:00",
      period: "evening",
      venue: "grand",
      titleZh: "双钢琴与钢琴五重奏",
      titleEn: "Two Pianos & Piano Quintet",
      durationZh: "约100分钟（含中场休息）",
      durationEn: "ca. 100 min (incl. intermission)",
      prices: "780 / 580 / 480 / 380 / 280 / 180 / 80（惠民票）",
      tags: ["钢琴", "室内乐重奏", "小提琴", "中提琴", "大提琴"],
      artists: [
        { roleZh: "钢琴", roleEn: "Piano", zh: "瓦季姆·鲁登科", en: "Vadim Rudenko" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "尼古拉·卢甘斯基", en: "Nikolai Lugansky" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "康珠美", en: "Clara-Jumi Kang" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "马克·布赫科夫", en: "Marc Bouchkov" },
        { roleZh: "中提琴", roleEn: "Viola", zh: "安托万·塔梅斯蒂", en: "Antoine Tamestit" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "巴勃罗·费兰德斯", en: "Pablo Ferrández" }
      ],
      program: [
        { composerZh: "谢尔盖·拉赫玛尼诺夫", composerEn: "Sergei Rachmaninoff", workZh: "为双钢琴而作的g小调第一组曲，Op. 5", workEn: "Suite No. 1 in G minor for Two Pianos, Op. 5", noteZh: "钢琴：瓦季姆·鲁登科、尼古拉·卢甘斯基", noteEn: "Pianos: Vadim Rudenko & Nikolai Lugansky" },
        { composerZh: "谢尔盖·拉赫玛尼诺夫", composerEn: "Sergei Rachmaninoff", workZh: "为双钢琴而作的C大调第二组曲，Op. 17", workEn: "Suite No. 2 in C major for Two Pianos, Op. 17", noteZh: "钢琴：瓦季姆·鲁登科、尼古拉·卢甘斯基", noteEn: "Pianos: Vadim Rudenko & Nikolai Lugansky" },
        { intermission: true },
        { composerZh: "安东尼·德沃夏克", composerEn: "Antonín Dvořák", workZh: "A大调第二钢琴五重奏，Op. 81", workEn: "Piano Quintet No. 2 in A major, Op. 81", noteZh: "卢甘斯基 / 康珠美 / 布赫科夫 / 塔梅斯蒂 / 费兰德斯", noteEn: "Lugansky / Kang / Bouchkov / Tamestit / Ferrández" }
      ]
    },

    // DAY 5: Feb 13
    {
      id: "c11",
      date: "2027-02-13",
      time: "11:00",
      period: "morning",
      venue: "antuoshan",
      titleZh: "德巴格的三百年键盘之旅",
      titleEn: "Lucas Debargue: 300 Years of Keyboard Journey",
      durationZh: "约65分钟（无中场休息）",
      durationEn: "ca. 65 min (no intermission)",
      prices: "380 / 280 / 180 / 80（惠民票）",
      tags: ["钢琴"],
      artists: [
        { roleZh: "钢琴", roleEn: "Piano", zh: "卢卡斯·德巴格", en: "Lucas Debargue" }
      ],
      program: [
        { composerZh: "多梅尼科·斯卡拉蒂", composerEn: "Domenico Scarlatti", workZh: "d小调奏鸣曲，K. 32", workEn: "Sonata in D minor, K. 32" },
        { composerZh: "多梅尼科·斯卡拉蒂", composerEn: "Domenico Scarlatti", workZh: "D大调奏鸣曲，K. 214", workEn: "Sonata in D major, K. 214" },
        { composerZh: "多梅尼科·斯卡拉蒂", composerEn: "Domenico Scarlatti", workZh: "a小调奏鸣曲，K. 109", workEn: "Sonata in A minor, K. 109" },
        { composerZh: "多梅尼科·斯卡拉蒂", composerEn: "Domenico Scarlatti", workZh: "D大调奏鸣曲，K. 45", workEn: "Sonata in D major, K. 45" },
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "升c小调第十四钢琴奏鸣曲“月光”，Op. 27 No. 2", workEn: "Piano Sonata No. 14 in C-sharp minor, Op. 27 No. 2 “Moonlight”" },
        { composerZh: "谢尔盖·拉赫玛尼诺夫", composerEn: "Sergei Rachmaninoff", workZh: "降b小调第二钢琴奏鸣曲，Op. 36", workEn: "Piano Sonata No. 2 in B-flat minor, Op. 36" },
        { composerZh: "卢卡斯·德巴格", composerEn: "Lucas Debargue", workZh: "乔治·格什温《夏日时光》的20段变奏和终曲", workEn: "20 Concert Variations and Finale on Gershwin's “Summertime”" }
      ]
    },
    {
      id: "c12",
      date: "2027-02-13",
      time: "14:30",
      period: "afternoon",
      venue: "chamber",
      titleZh: "大提琴与钢琴深情对话——费兰德斯与昆汀",
      titleEn: "Cello & Piano Dialogue — Ferrández & Quentin",
      durationZh: "约70分钟（无中场休息）",
      durationEn: "ca. 70 min (no intermission)",
      prices: "480 / 380 / 280 / 180 / 80（惠民票）",
      tags: ["大提琴", "钢琴"],
      artists: [
        { roleZh: "大提琴", roleEn: "Cello", zh: "巴勃罗·费兰德斯", en: "Pablo Ferrández" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "朱利安·昆汀", en: "Julien Quentin" }
      ],
      program: [
        { composerZh: "约翰·塞巴斯蒂安·巴赫", composerEn: "Johann Sebastian Bach", workZh: "G大调第一无伴奏大提琴组曲，BWV 1007", workEn: "Cello Suite No. 1 in G major, BWV 1007" },
        { composerZh: "加斯帕·卡萨多", composerEn: "Gaspar Cassadó", workZh: "大提琴独奏组曲", workEn: "Suite for Solo Cello" },
        { composerZh: "罗伯特·舒曼", composerEn: "Robert Schumann", workZh: "三首幻想小品，Op. 73", workEn: "Fantasiestücke, Op. 73" },
        { composerZh: "谢尔盖·普罗科菲耶夫", composerEn: "Sergei Prokofiev", workZh: "C大调大提琴奏鸣曲，Op. 119", workEn: "Cello Sonata in C major, Op. 119" }
      ]
    },
    {
      id: "c13",
      date: "2027-02-13",
      time: "20:00",
      period: "evening",
      venue: "grand",
      titleZh: "从古典到浪漫",
      titleEn: "From Classical to Romantic",
      durationZh: "约115分钟（含中场休息）",
      durationEn: "ca. 115 min (incl. intermission)",
      prices: "980 / 780 / 580 / 480 / 380 / 280 / 180 / 100（惠民票）",
      tags: ["管弦乐/室内乐团", "小提琴", "钢琴"],
      artists: [
        { roleZh: "演出团体", roleEn: "Orchestra", zh: "韦尔比耶音乐节室内乐团", en: "Verbier Festival Chamber Orchestra" },
        { roleZh: "指挥", roleEn: "Conductor", zh: "加伯尔·塔卡克斯-纳吉", en: "Gábor Takács-Nagy" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "平夏斯·祖克曼", en: "Pinchas Zukerman" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "贝佐德·阿布杜瑞莫夫", en: "Behzod Abduraimov" }
      ],
      program: [
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "D大调小提琴协奏曲，Op. 61", workEn: "Violin Concerto in D major, Op. 61", noteZh: "小提琴：平夏斯·祖克曼", noteEn: "Violin: Pinchas Zukerman" },
        { intermission: true },
        { composerZh: "罗伯特·舒曼", composerEn: "Robert Schumann", workZh: "降E大调第三交响曲“莱茵”，Op. 97", workEn: "Symphony No. 3 in E-flat major, Op. 97 “Rhenish”" },
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "c小调幻想曲“合唱幻想曲”，Op. 80", workEn: "Choral Fantasy in C minor, Op. 80", noteZh: "钢琴：贝佐德·阿布杜瑞莫夫", noteEn: "Piano: Behzod Abduraimov" }
      ]
    },

    // DAY 6: Feb 14
    {
      id: "c14",
      date: "2027-02-14",
      time: "11:00",
      period: "morning",
      venue: "grand",
      titleZh: "康珠美与德巴格",
      titleEn: "Clara-Jumi Kang & Lucas Debargue",
      durationZh: "约65分钟（无中场休息）",
      durationEn: "ca. 65 min (no intermission)",
      prices: "480 / 380 / 280 / 180 / 120 / 80（惠民票）",
      tags: ["小提琴", "钢琴"],
      artists: [
        { roleZh: "小提琴", roleEn: "Violin", zh: "康珠美", en: "Clara-Jumi Kang" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "卢卡斯·德巴格", en: "Lucas Debargue" }
      ],
      program: [
        { composerZh: "卢卡斯·德巴格", composerEn: "Lucas Debargue", workZh: "莫扎特作品改编曲", workEn: "Transcriptions after Mozart" },
        { composerZh: "谢尔盖·普罗科菲耶夫", composerEn: "Sergei Prokofiev", workZh: "f小调第一小提琴奏鸣曲，Op. 80", workEn: "Violin Sonata No. 1 in F minor, Op. 80" },
        { composerZh: "塞萨尔·弗兰克", composerEn: "César Franck", workZh: "A大调小提琴和钢琴奏鸣曲", workEn: "Sonata in A major for Violin and Piano" }
      ]
    },
    {
      id: "c15",
      date: "2027-02-14",
      time: "14:30",
      period: "afternoon",
      venue: "antuoshan",
      titleZh: "琴键上的哲思",
      titleEn: "Jeremy Denk: Philosophy on the Keys",
      durationZh: "约65分钟（无中场休息）",
      durationEn: "ca. 65 min (no intermission)",
      prices: "380 / 280 / 180 / 80（惠民票）",
      tags: ["钢琴"],
      artists: [
        { roleZh: "钢琴", roleEn: "Piano", zh: "杰瑞米·登克", en: "Jeremy Denk" }
      ],
      program: [
        { composerZh: "约翰·塞巴斯蒂安·巴赫", composerEn: "Johann Sebastian Bach", workZh: "B大调前奏曲与赋格，BWV 892（《平均律》第二卷）", workEn: "Prelude and Fugue in B major, BWV 892 (WTC Book II)" },
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "降A大调第三十一钢琴奏鸣曲，Op. 110", workEn: "Piano Sonata No. 31 in A-flat major, Op. 110" },
        { composerZh: "荷雷纳·蒙特格柔尔特", composerEn: "Hélène de Montgeroult", workZh: "练习曲", workEn: "Études (Selected)" },
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "c小调第三十二钢琴奏鸣曲，Op. 111", workEn: "Piano Sonata No. 32 in C minor, Op. 111" }
      ]
    },
    {
      id: "c16",
      date: "2027-02-14",
      time: "19:30",
      period: "evening",
      venue: "grand",
      titleZh: "群星荟萃—韦尔比耶室内乐之夜",
      titleEn: "All-Star Verbier Chamber Gala",
      durationZh: "约95分钟（含中场休息）",
      durationEn: "ca. 95 min (incl. intermission)",
      prices: "880 / 680 / 480 / 380 / 280 / 180 / 80（惠民票）",
      tags: ["室内乐重奏", "小提琴", "中提琴", "大提琴", "钢琴", "声乐/京剧"],
      artists: [
        { roleZh: "小提琴", roleEn: "Violin", zh: "丹尼尔·洛扎科维奇", en: "Daniel Lozakovich" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "康珠美", en: "Clara-Jumi Kang" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "马克·布赫科夫", en: "Marc Bouchkov" },
        { roleZh: "中提琴", roleEn: "Viola", zh: "安托万·塔梅斯蒂", en: "Antoine Tamestit" },
        { roleZh: "中提琴", roleEn: "Viola", zh: "布莱斯·郑·恩斯特伦", en: "Blythe Teh Engstroem" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "巴勃罗·费兰德斯", en: "Pablo Ferrández" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "基安·索尔塔尼", en: "Kian Soltani" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "米沙·麦斯基", en: "Mischa Maisky" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "赵静", en: "Jing Zhao" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "谢尔盖·巴巴扬", en: "Sergei Babayan" },
        { roleZh: "女高音", roleEn: "Soprano", zh: "安娜·奥尼亚尼", en: "Ana Oniani" }
      ],
      program: [
        { composerZh: "埃托尔·维拉-洛博斯", composerEn: "Heitor Villa-Lobos", workZh: "巴西的巴赫风格曲第5首", workEn: "Bachianas Brasileiras No. 5", noteZh: "女高音：安娜·奥尼亚尼；大提琴八重奏（麦斯基领衔）", noteEn: "Soprano: Ana Oniani; 8 Cellos led by Mischa Maisky" },
        { composerZh: "彼得·伊里奇·柴可夫斯基", composerEn: "Pyotr Ilyich Tchaikovsky", workZh: "弦乐六重奏《佛罗伦萨的回忆》，Op. 70", workEn: "String Sextet “Souvenir de Florence”, Op. 70", noteZh: "洛扎科维奇 / 康珠美 / 塔梅斯蒂 / 恩斯特伦 / 索尔塔尼 / 赵静", noteEn: "Lozakovich / Kang / Tamestit / Engstroem / Soltani / Zhao" },
        { intermission: true },
        { composerZh: "德米特里·肖斯塔科维奇", composerEn: "Dmitri Shostakovich", workZh: "g小调钢琴五重奏，Op. 57", workEn: "Piano Quintet in G minor, Op. 57", noteZh: "布赫科夫 / 洛扎科维奇 / 恩斯特伦 / 麦斯基 / 巴巴扬", noteEn: "Bouchkov / Lozakovich / Engstroem / Maisky / Babayan" }
      ]
    },
    {
      id: "c17",
      date: "2027-02-14",
      time: "22:30",
      period: "latenight",
      venue: "tbc",
      titleZh: "午夜玫瑰——情人节特别音乐会",
      titleEn: "Midnight Rose — Valentine's Day Special",
      durationZh: "盲盒加场，敬请期待",
      durationEn: "Surprise Encore Concert · Details TBC",
      prices: "TBC（不参与套票活动）",
      tags: ["特别加场"],
      artists: [
        { roleZh: "阵容", roleEn: "Lineup", zh: "神秘嘉宾（盲盒加场）", en: "Surprise Artists (To Be Announced)" }
      ],
      program: [
        { composerZh: "曲目待揭晓", composerEn: "Programme To Be Announced", workZh: "情人节午夜特别企划", workEn: "Valentine's Midnight Special Programme" }
      ]
    },

    // DAY 7: Feb 15
    {
      id: "c18",
      date: "2027-02-15",
      time: "11:00",
      period: "morning",
      venue: "grand",
      titleZh: "浪漫诗篇",
      titleEn: "Romantic Poems",
      durationZh: "约60分钟（无中场休息）",
      durationEn: "ca. 60 min (no intermission)",
      prices: "780 / 580 / 480 / 380 / 280 / 180 / 80（惠民票）",
      tags: ["室内乐重奏", "小提琴", "中提琴", "大提琴", "低音提琴", "钢琴"],
      artists: [
        { roleZh: "小提琴", roleEn: "Violin", zh: "康珠美", en: "Clara-Jumi Kang" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "平夏斯·祖克曼", en: "Pinchas Zukerman" },
        { roleZh: "中提琴", roleEn: "Viola", zh: "安托万·塔梅斯蒂", en: "Antoine Tamestit" },
        { roleZh: "中提琴", roleEn: "Viola", zh: "布莱斯·郑·恩斯特伦", en: "Blythe Teh Engstroem" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "基安·索尔塔尼", en: "Kian Soltani" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "赵静", en: "Jing Zhao" },
        { roleZh: "低音提琴", roleEn: "Double Bass", zh: "马克·安德烈", en: "Marc André" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "杰瑞米·登克", en: "Jeremy Denk" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "卢卡斯·德巴格", en: "Lucas Debargue" }
      ],
      program: [
        { composerZh: "费利克斯·门德尔松", composerEn: "Felix Mendelssohn", workZh: "D大调钢琴六重奏，Op. 110", workEn: "Piano Sextet in D major, Op. 110", noteZh: "康珠美 / 塔梅斯蒂 / 恩斯特伦 / 索尔塔尼 / 安德烈 / 登克", noteEn: "Kang / Tamestit / Engstroem / Soltani / André / Denk" },
        { composerZh: "约翰内斯·勃拉姆斯", composerEn: "Johannes Brahms", workZh: "c小调第三钢琴四重奏，Op. 60", workEn: "Piano Quartet No. 3 in C minor, Op. 60", noteZh: "祖克曼 / 塔梅斯蒂 / 赵静 / 德巴格", noteEn: "Zukerman / Tamestit / Zhao / Debargue" }
      ]
    },
    {
      id: "c19",
      date: "2027-02-15",
      time: "14:30",
      period: "afternoon",
      venue: "antuoshan",
      titleZh: "鲁登科的时光巡礼",
      titleEn: "Vadim Rudenko: Odyssey Through Time",
      durationZh: "约65分钟（无中场休息）",
      durationEn: "ca. 65 min (no intermission)",
      prices: "380 / 280 / 180 / 80（惠民票）",
      tags: ["钢琴"],
      artists: [
        { roleZh: "钢琴", roleEn: "Piano", zh: "瓦季姆·鲁登科", en: "Vadim Rudenko" }
      ],
      program: [
        { composerZh: "约翰·塞巴斯蒂安·巴赫", composerEn: "Johann Sebastian Bach", workZh: "c小调第二帕蒂塔，BWV 826", workEn: "Partita No. 2 in C minor, BWV 826" },
        { composerZh: "沃尔夫冈·阿马德乌斯·莫扎特", composerEn: "Wolfgang Amadeus Mozart", workZh: "D大调第九钢琴奏鸣曲，K. 311", workEn: "Piano Sonata No. 9 in D major, K. 311" },
        { composerZh: "约翰内斯·勃拉姆斯", composerEn: "Johannes Brahms", workZh: "帕格尼尼主题变奏曲第二册，Op. 35", workEn: "Variations on a Theme of Paganini, Op. 35 (Book II)" },
        { composerZh: "谢尔盖·拉赫玛尼诺夫", composerEn: "Sergei Rachmaninoff", workZh: "《6首音乐瞬间》选段，Op. 16", workEn: "Six Moments Musicaux, Op. 16 (Selected)" },
        { composerZh: "彼得·伊里奇·柴可夫斯基（改编：普莱特涅夫）", composerEn: "Pyotr Ilyich Tchaikovsky (arr. Mikhail Pletnev)", workZh: "芭蕾舞剧《胡桃夹子》音乐会组曲", workEn: "Concert Suite from The Nutcracker" }
      ]
    },
    {
      id: "c20",
      date: "2027-02-15",
      time: "20:00",
      period: "evening",
      venue: "grand",
      titleZh: "璀璨管弦夜",
      titleEn: "Brilliant Orchestral Night",
      durationZh: "约100分钟（含中场休息）",
      durationEn: "ca. 100 min (incl. intermission)",
      prices: "880 / 680 / 480 / 380 / 280 / 180 / 100（惠民票）",
      tags: ["管弦乐/室内乐团", "小提琴", "钢琴", "声乐/京剧"],
      artists: [
        { roleZh: "演出团体", roleEn: "Orchestra", zh: "韦尔比耶音乐节室内乐团", en: "Verbier Festival Chamber Orchestra" },
        { roleZh: "指挥", roleEn: "Conductor", zh: "加伯尔·塔卡克斯-纳吉", en: "Gábor Takács-Nagy" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "康珠美", en: "Clara-Jumi Kang" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "丹尼尔·洛扎科维奇", en: "Daniel Lozakovich" },
        { roleZh: "女高音", roleEn: "Soprano", zh: "安娜·奥尼亚尼", en: "Ana Oniani" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "邵子瑜", en: "Ziyu Shao" }
      ],
      program: [
        { composerZh: "约翰·塞巴斯蒂安·巴赫", composerEn: "Johann Sebastian Bach", workZh: "d小调双小提琴协奏曲，BWV 1043", workEn: "Concerto for Two Violins in D minor, BWV 1043", noteZh: "小提琴：康珠美、丹尼尔·洛扎科维奇", noteEn: "Violins: Clara-Jumi Kang & Daniel Lozakovich" },
        { composerZh: "阿尔弗雷多·卡塔拉尼", composerEn: "Alfredo Catalani", workZh: "咏叹调“再见，我将要去向远方”，选自《拉·瓦利》", workEn: "“Ebben? Ne andrò lontana” from La Wally", noteZh: "女高音：安娜·奥尼亚尼", noteEn: "Soprano: Ana Oniani" },
        { composerZh: "朱塞佩·威尔第", composerEn: "Giuseppe Verdi", workZh: "咏叹调“永远自由”，选自《茶花女》", workEn: "“Sempre libera” from La traviata", noteZh: "女高音：安娜·奥尼亚尼", noteEn: "Soprano: Ana Oniani" },
        { composerZh: "卡米耶·圣-桑", composerEn: "Camille Saint-Saëns", workZh: "g小调第二钢琴协奏曲，Op. 22", workEn: "Piano Concerto No. 2 in G minor, Op. 22", noteZh: "钢琴：邵子瑜", noteEn: "Piano: Ziyu Shao" },
        { intermission: true },
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "D大调第二交响曲，Op. 36", workEn: "Symphony No. 2 in D major, Op. 36" }
      ]
    },

    // DAY 8: Feb 16
    {
      id: "c21",
      date: "2027-02-16",
      time: "11:00",
      period: "morning",
      venue: "grand",
      titleZh: "肖斯塔科维奇与福雷的室内乐",
      titleEn: "Chamber Music of Shostakovich & Fauré",
      durationZh: "约65分钟（无中场休息）",
      durationEn: "ca. 65 min (no intermission)",
      prices: "480 / 380 / 280 / 180 / 120 / 80（惠民票）",
      tags: ["室内乐重奏", "小提琴", "中提琴", "大提琴", "钢琴"],
      artists: [
        { roleZh: "小提琴", roleEn: "Violin", zh: "马克·布赫科夫", en: "Marc Bouchkov" },
        { roleZh: "中提琴", roleEn: "Viola", zh: "布莱斯·郑·恩斯特伦", en: "Blythe Teh Engstroem" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "基安·索尔塔尼", en: "Kian Soltani" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "赵静", en: "Jing Zhao" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "瓦季姆·鲁登科", en: "Vadim Rudenko" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "卢卡斯·德巴格", en: "Lucas Debargue" }
      ],
      program: [
        { composerZh: "德米特里·肖斯塔科维奇", composerEn: "Dmitri Shostakovich", workZh: "d小调大提琴奏鸣曲，Op. 40", workEn: "Cello Sonata in D minor, Op. 40", noteZh: "大提琴：基安·索尔塔尼，钢琴：瓦季姆·鲁登科", noteEn: "Cello: Kian Soltani, Piano: Vadim Rudenko" },
        { composerZh: "加布里埃尔·福雷", composerEn: "Gabriel Fauré", workZh: "g小调第二钢琴四重奏，Op. 45", workEn: "Piano Quartet No. 2 in G minor, Op. 45", noteZh: "布赫科夫 / 恩斯特伦 / 赵静 / 德巴格", noteEn: "Bouchkov / Engstroem / Zhao / Debargue" }
      ]
    },
    {
      id: "c22",
      date: "2027-02-16",
      time: "14:30",
      period: "afternoon",
      venue: "grand",
      titleZh: "塔梅斯蒂的中提琴对白",
      titleEn: "Antoine Tamestit: Viola Dialogues",
      durationZh: "约70分钟（无中场休息）",
      durationEn: "ca. 70 min (no intermission)",
      prices: "480 / 380 / 280 / 180 / 120 / 80（惠民票）",
      tags: ["中提琴", "钢琴"],
      artists: [
        { roleZh: "中提琴", roleEn: "Viola", zh: "安托万·塔梅斯蒂", en: "Antoine Tamestit" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "朱利安·昆汀", en: "Julien Quentin" }
      ],
      program: [
        { composerZh: "沃尔夫冈·阿马德乌斯·莫扎特", composerEn: "Wolfgang Amadeus Mozart", workZh: "e小调小提琴奏鸣曲，K. 304", workEn: "Violin Sonata in E minor, K. 304" },
        { composerZh: "弗朗茨·舒伯特", composerEn: "Franz Schubert", workZh: "a小调阿佩乔尼奏鸣曲，D. 821", workEn: "Arpeggione Sonata in A minor, D. 821" },
        { composerZh: "罗伯特·舒曼", composerEn: "Robert Schumann", workZh: "童话场景，为钢琴和中提琴而作，Op. 113", workEn: "Märchenbilder, Op. 113" },
        { composerZh: "安托万·塔梅斯蒂", composerEn: "Antoine Tamestit", workZh: "舒曼 / 舒伯特艺术歌曲改编曲", workEn: "Transcriptions of Lieder by Schumann & Schubert" },
        { composerZh: "安托万·塔梅斯蒂", composerEn: "Antoine Tamestit", workZh: "舒曼《为钢琴和圆号而作的柔板与快板》Op. 70 改编曲", workEn: "Schumann: Adagio and Allegro, Op. 70 (arr. for Viola & Piano)" }
      ]
    },
    {
      id: "c23",
      date: "2027-02-16",
      time: "20:00",
      period: "evening",
      venue: "grand",
      titleZh: "青春的回响",
      titleEn: "Echoes of Youth",
      durationZh: "约90分钟（含中场休息）",
      durationEn: "ca. 90 min (incl. intermission)",
      prices: "880 / 680 / 480 / 380 / 280 / 180 / 80（惠民票）",
      tags: ["室内乐重奏", "小提琴", "中提琴", "大提琴", "低音提琴", "钢琴"],
      artists: [
        { roleZh: "小提琴", roleEn: "Violin", zh: "马克·布赫科夫", en: "Marc Bouchkov" },
        { roleZh: "中提琴", roleEn: "Viola", zh: "安托万·塔梅斯蒂", en: "Antoine Tamestit" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "米沙·麦斯基", en: "Mischa Maisky" },
        { roleZh: "大提琴", roleEn: "Cello", zh: "基安·索尔塔尼", en: "Kian Soltani" },
        { roleZh: "低音提琴", roleEn: "Double Bass", zh: "马克·安德烈", en: "Marc André" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "贝佐德·阿布杜瑞莫夫", en: "Behzod Abduraimov" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "谢尔盖·巴巴扬", en: "Sergei Babayan" }
      ],
      program: [
        { composerZh: "费利克斯·门德尔松", composerEn: "Felix Mendelssohn", workZh: "d小调第一钢琴三重奏，Op. 49", workEn: "Piano Trio No. 1 in D minor, Op. 49", noteZh: "布赫科夫 / 麦斯基 / 阿布杜瑞莫夫", noteEn: "Bouchkov / Maisky / Abduraimov" },
        { intermission: true },
        { composerZh: "弗朗茨·舒伯特", composerEn: "Franz Schubert", workZh: "A大调钢琴五重奏“鳟鱼”，D. 667", workEn: "Piano Quintet in A major “Trout”, D. 667", noteZh: "布赫科夫 / 塔梅斯蒂 / 索尔塔尼 / 安德烈 / 巴巴扬", noteEn: "Bouchkov / Tamestit / Soltani / André / Babayan" }
      ]
    },

    // DAY 9: Feb 17
    {
      id: "c24",
      date: "2027-02-17",
      time: "11:00",
      period: "morning",
      venue: "antuoshan",
      titleZh: "麦斯基：如歌的大提琴",
      titleEn: "Mischa Maisky: Singing Cello",
      durationZh: "约60分钟（无中场休息）",
      durationEn: "ca. 60 min (no intermission)",
      prices: "580 / 480 / 280 / 100（惠民票）",
      tags: ["大提琴", "钢琴"],
      artists: [
        { roleZh: "大提琴", roleEn: "Cello", zh: "米沙·麦斯基", en: "Mischa Maisky" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "朱利安·昆汀", en: "Julien Quentin" }
      ],
      program: [
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "《魔笛》“感受到爱情的男人”七段变奏曲，WoO 46", workEn: "7 Variations on “Bei Männern, welche Liebe fühlen”, WoO 46" },
        { composerZh: "弗朗茨·舒伯特", composerEn: "Franz Schubert", workZh: "磨坊少年与小溪 / 野玫瑰 / 致音乐 / 你是安宁", workEn: "Der Müller und der Bach / Heidenröslein / An die Musik / Du bist die Ruh" },
        { composerZh: "罗伯特·舒曼", composerEn: "Robert Schumann", workZh: "《诗人之恋》选段，Op. 48 & 《奉献》Op. 25", workEn: "Excerpts from Dichterliebe, Op. 48 & Widmung, Op. 25" },
        { composerZh: "约翰内斯·勃拉姆斯", composerEn: "Johannes Brahms", workZh: "忠于爱，Op. 3 No. 1 & 我的睡意渐浓，Op. 105 No. 2", workEn: "Liebestreu, Op. 3 No. 1 & Immer leiser wird mein Schlummer, Op. 105 No. 2" },
        { composerZh: "费利克斯·门德尔松", composerEn: "Felix Mendelssohn", workZh: "无词歌，Op. 62 No. 1", workEn: "Songs Without Words, Op. 62 No. 1" },
        { composerZh: "曼努埃尔·德·法雅", composerEn: "Manuel de Falla", workZh: "《七首西班牙民间歌曲》选段", workEn: "Selections from Siete canciones populares españolas" }
      ]
    },
    {
      id: "c25",
      date: "2027-02-17",
      time: "14:30",
      period: "afternoon",
      venue: "chamber",
      titleZh: "心满“艺”足",
      titleEn: "Jing Zhao & Julien Quentin: Heartfelt Artistry",
      durationZh: "约65分钟（无中场休息）",
      durationEn: "ca. 65 min (no intermission)",
      prices: "380 / 280 / 180 / 120 / 80（惠民票）",
      tags: ["大提琴", "钢琴"],
      artists: [
        { roleZh: "大提琴", roleEn: "Cello", zh: "赵静", en: "Jing Zhao" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "朱利安·昆汀", en: "Julien Quentin" }
      ],
      program: [
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "A大调第三大提琴奏鸣曲，Op. 69", workEn: "Cello Sonata No. 3 in A major, Op. 69" },
        { composerZh: "克劳德·德彪西", composerEn: "Claude Debussy", workZh: "d小调大提琴与钢琴奏鸣曲，CD 144", workEn: "Sonata for Cello and Piano in D minor, CD 144" },
        { composerZh: "亚历山大·格拉祖诺夫", composerEn: "Alexander Glazunov", workZh: "游吟诗人之歌，Op. 71", workEn: "Chant du ménestrel, Op. 71" },
        { composerZh: "亚历山大·格拉祖诺夫", composerEn: "Alexander Glazunov", workZh: "小品两首，Op. 20", workEn: "Two Pieces, Op. 20" },
        { composerZh: "博胡斯拉夫·马尔蒂努", composerEn: "Bohuslav Martinů", workZh: "罗西尼主题大提琴与钢琴变奏曲，H. 290", workEn: "Variations on a Theme of Rossini, H. 290" }
      ]
    },
    {
      id: "c26",
      date: "2027-02-17",
      time: "20:00",
      period: "evening",
      venue: "grand",
      titleZh: "王羽佳与布赫科夫",
      titleEn: "Yuja Wang & Marc Bouchkov",
      durationZh: "约90分钟（含中场休息）",
      durationEn: "ca. 90 min (incl. intermission)",
      prices: "1880 / 1580 / 1280 / 1080 / 880 / 680 / 480 / 280",
      tags: ["钢琴", "小提琴"],
      artists: [
        { roleZh: "钢琴", roleEn: "Piano", zh: "王羽佳", en: "Yuja Wang" },
        { roleZh: "小提琴", roleEn: "Violin", zh: "马克·布赫科夫", en: "Marc Bouchkov" }
      ],
      program: [
        { composerZh: "沃尔夫冈·阿马德乌斯·莫扎特", composerEn: "Wolfgang Amadeus Mozart", workZh: "e小调小提琴奏鸣曲，K. 304", workEn: "Violin Sonata in E minor, K. 304" },
        { composerZh: "加布里埃尔·福雷", composerEn: "Gabriel Fauré", workZh: "A大调第一小提琴奏鸣曲，Op. 13", workEn: "Violin Sonata No. 1 in A major, Op. 13" },
        { intermission: true },
        { composerZh: "艾米·比奇", composerEn: "Amy Beach", workZh: "浪漫曲，Op. 23", workEn: "Romance, Op. 23" },
        { composerZh: "谢尔盖·普罗科菲耶夫", composerEn: "Sergei Prokofiev", workZh: "D大调第二小提琴奏鸣曲，Op. 94bis", workEn: "Violin Sonata No. 2 in D major, Op. 94bis" }
      ]
    },

    // DAY 10: Feb 18
    {
      id: "c27",
      date: "2027-02-18",
      time: "11:00",
      period: "morning",
      venue: "grand",
      titleZh: "巴巴扬的哥德堡变奏曲",
      titleEn: "Sergei Babayan: Goldberg Variations",
      durationZh: "约95分钟（无中场休息）",
      durationEn: "ca. 95 min (no intermission)",
      prices: "480 / 380 / 280 / 180 / 120 / 80（惠民票）",
      tags: ["钢琴"],
      artists: [
        { roleZh: "钢琴", roleEn: "Piano", zh: "谢尔盖·巴巴扬", en: "Sergei Babayan" }
      ],
      program: [
        { composerZh: "阿沃·帕特", composerEn: "Arvo Pärt", workZh: "致阿丽娜", workEn: "Für Alina" },
        { composerZh: "弗朗茨·李斯特", composerEn: "Franz Liszt", workZh: "b小调第二叙事曲，S. 171", workEn: "Ballade No. 2 in B minor, S. 171" },
        { composerZh: "约翰·塞巴斯蒂安·巴赫", composerEn: "Johann Sebastian Bach", workZh: "哥德堡变奏曲，BWV 988", workEn: "Goldberg Variations, BWV 988" }
      ]
    },
    {
      id: "c28",
      date: "2027-02-18",
      time: "20:00",
      period: "evening",
      venue: "grand",
      titleZh: "闭幕音乐会—王羽佳与韦尔比耶音乐节室内乐团",
      titleEn: "Closing Gala — Yuja Wang & Verbier Festival Chamber Orchestra",
      durationZh: "约90分钟（含中场休息）",
      durationEn: "ca. 90 min (incl. intermission)",
      prices: "1880 / 1580 / 1280 / 1080 / 880 / 680 / 480 / 280",
      tags: ["管弦乐/室内乐团", "钢琴"],
      artists: [
        { roleZh: "演出团体", roleEn: "Orchestra", zh: "韦尔比耶音乐节室内乐团", en: "Verbier Festival Chamber Orchestra" },
        { roleZh: "指挥", roleEn: "Conductor", zh: "泰迪·艾布拉姆斯", en: "Teddy Abrams" },
        { roleZh: "指挥", roleEn: "Conductor", zh: "加伯尔·塔卡克斯-纳吉", en: "Gábor Takács-Nagy" },
        { roleZh: "钢琴", roleEn: "Piano", zh: "王羽佳", en: "Yuja Wang" }
      ],
      program: [
        { composerZh: "谢尔盖·普罗科菲耶夫", composerEn: "Sergei Prokofiev", workZh: "C大调第三钢琴协奏曲，Op. 26", workEn: "Piano Concerto No. 3 in C major, Op. 26", noteZh: "指挥：泰迪·艾布拉姆斯，钢琴：王羽佳", noteEn: "Conductor: Teddy Abrams, Piano: Yuja Wang" },
        { intermission: true },
        { composerZh: "路德维希·凡·贝多芬", composerEn: "Ludwig van Beethoven", workZh: "A大调第七交响曲，Op. 92", workEn: "Symphony No. 7 in A major, Op. 92", noteZh: "指挥：加伯尔·塔卡克斯-纳吉", noteEn: "Conductor: Gábor Takács-Nagy" }
      ]
    }
  ]
};
