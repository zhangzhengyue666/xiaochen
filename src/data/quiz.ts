/**
 * 周星驰电影台词问答题库。
 *
 * 加题只需在 quizQuestions 数组里追加一条：quote 用 ___ 标出要挖掉的词，
 * answer 是正确答案，distractors 是另外三个干扰项。
 * 页面构建时会调用 validateQuizBank() 检查格式，写错了会直接构建失败。
 */

/** 台词里表示挖空的标记 */
export const BLANK = '___';

/** 每轮抽取的题目数量 */
export const QUIZ_ROUND_SIZE = 10;

export interface QuizQuestion {
  /** 稳定 id，便于排查题目问题 */
  id: string;
  /** 挖空后的台词，必须恰好包含一个 ___ */
  quote: string;
  /** 正确答案 */
  answer: string;
  /** 三个干扰项，不能包含答案，也不能互相重复 */
  distractors: readonly [string, string, string];
  /** 电影名，不含书名号 */
  film: string;
  year: number;
  /** 说这句台词的角色；部分台词是旁白或主题句，可以省略 */
  character?: string;
  /** 答完后展示的一句背景补充 */
  note?: string;
}

export const quizQuestions: readonly QuizQuestion[] = [
  /* ---------------------------------------------------------
     《大话西游》
     --------------------------------------------------------- */
  {
    id: 'datang-ten-thousand-years',
    quote:
      '曾经有一份真诚的爱情放在我面前，我没有珍惜。如果非要在这份爱上加一个期限，我希望是___！',
    answer: '一万年',
    distractors: ['一辈子', '三千年', '五百年'],
    film: '大话西游之大圣娶亲',
    year: 1995,
    character: '至尊宝',
    note: '至尊宝戴上金箍前的那段独白，后来成了被模仿最多的电影台词之一。',
  },
  {
    id: 'datang-seven-color-cloud',
    quote:
      '我的意中人是个盖世英雄，有一天他会踩着___的云彩来娶我。',
    answer: '七色',
    distractors: ['五彩', '金色', '紫色'],
    film: '大话西游之大圣娶亲',
    year: 1995,
    character: '紫霞仙子',
    note: '紫霞仙子对意中人的想象，也是电影里最出圈的一句。',
  },
  {
    id: 'datang-like-a-dog',
    quote: '你看那个人，好奇怪哟，好像___。',
    answer: '一条狗',
    distractors: ['一只猫', '一只猴', '一头牛'],
    film: '大话西游之大圣娶亲',
    year: 1995,
    character: '夕阳武士',
    note: '结尾城墙上，夕阳武士望着远去的孙悟空说的。',
  },
  {
    id: 'datang-xiao-tian-tian',
    quote: '以前叫人家___，现在叫人家牛夫人！',
    answer: '小甜甜',
    distractors: ['小宝贝', '小姑娘', '小仙女'],
    film: '大话西游之大圣娶亲',
    year: 1995,
    character: '铁扇公主',
    note: '铁扇公主对至尊宝的埋怨，短视频里常被拿来调侃“变心”。',
  },
  {
    id: 'datang-need-a-reason',
    quote: '喜欢一个人需要___吗？需要吗？不需要吗？',
    answer: '理由',
    distractors: ['借口', '原因', '资格'],
    film: '大话西游之大圣娶亲',
    year: 1995,
    character: '菩提老祖与至尊宝',
    note: '菩提老祖和至尊宝关于“爱一个人”的抬杠，来回问了好几轮。',
  },
  {
    id: 'datang-jingjing-night',
    quote:
      '长夜漫漫无心睡眠，我以为只有我睡不着觉，原来___姑娘你也睡不着啊。',
    answer: '晶晶',
    distractors: ['紫霞', '青霞', '春三十娘'],
    film: '大话西游之月光宝盒',
    year: 1995,
    character: '至尊宝',
    note: '至尊宝半夜找白晶晶搭话的开场白。',
  },
  {
    id: 'datang-guessed-the-ending',
    quote: '我猜中了前头，可是我猜不着这___。',
    answer: '结局',
    distractors: ['开头', '过程', '谜底'],
    film: '大话西游之大圣娶亲',
    year: 1995,
    character: '紫霞仙子',
    note: '紫霞仙子临终前说的话。',
  },
  {
    id: 'datang-take-in-laundry',
    quote: '打雷啦，下雨___啊！',
    answer: '收衣服',
    distractors: ['收被子', '快回家', '收摊子'],
    film: '大话西游之月光宝盒',
    year: 1995,
    character: '唐僧',
    note: '唐僧在牛魔王那里喊的一句，后来成了下雨天必备表情包。',
  },
  {
    id: 'datang-how-would-i-know',
    quote: '你想要啊？你想要的话你就说嘛，你不说我怎么___呢？',
    answer: '知道',
    distractors: ['明白', '理解', '清楚'],
    film: '大话西游之月光宝盒',
    year: 1995,
    character: '唐僧',
    note: '唐僧啰嗦到让人崩溃的名场面。',
  },

  /* ---------------------------------------------------------
     《喜剧之王》
     --------------------------------------------------------- */
  {
    id: 'king-of-comedy-i-support-you',
    quote: '不上班行不行？——不上班你养我啊？——___！',
    answer: '我养你呀',
    distractors: ['我娶你呀', '我陪你呀', '我等你呀'],
    film: '喜剧之王',
    year: 1999,
    character: '尹天仇',
    note: '柳飘飘问“不上班你养我啊”，尹天仇的回答。',
  },
  {
    id: 'king-of-comedy-actor',
    quote: '其实，我是一个___。',
    answer: '演员',
    distractors: ['跑龙套', '导演', '编剧'],
    film: '喜剧之王',
    year: 1999,
    character: '尹天仇',
    note: '尹天仇反复强调的身份，哪怕只是在片场跑龙套。',
  },
  {
    id: 'king-of-comedy-strive',
    quote: '努力！___！',
    answer: '奋斗',
    distractors: ['拼搏', '加油', '上进'],
    film: '喜剧之王',
    year: 1999,
    character: '尹天仇',
    note: '尹天仇对着大海喊出的口号。',
  },
  {
    id: 'king-of-comedy-extra',
    quote:
      '你可以说我是跑龙套的，但是你不可以说我是___的！',
    answer: '臭跑龙套',
    distractors: ['死跑龙套', '烂跑龙套', '假跑龙套'],
    film: '喜剧之王',
    year: 1999,
    character: '尹天仇',
    note: '尹天仇最在意的一句评价，跑龙套也有跑龙套的尊严。',
  },
  {
    id: 'king-of-comedy-lunch-box',
    quote: '因为你没资格吃___！',
    answer: '盒饭',
    distractors: ['鲍鱼', '鱼翅', '大餐'],
    film: '喜剧之王',
    year: 1999,
    character: '场务（吴孟达）',
    note: '场务对跑龙套的尹天仇说的话。',
  },
  {
    id: 'king-of-comedy-dawn',
    quote:
      '前面漆黑一片，什么也看不到。——也不是，___便会很美的。',
    answer: '天亮后',
    distractors: ['雨停后', '日出后', '天黑后'],
    film: '喜剧之王',
    year: 1999,
    character: '尹天仇',
    note: '柳飘飘说前面什么都看不到，尹天仇这样回答。',
  },

  /* ---------------------------------------------------------
     《少林足球》
     --------------------------------------------------------- */
  {
    id: 'shaolin-soccer-salted-fish',
    quote: '做人如果没梦想，那跟___有什么分别？',
    answer: '咸鱼',
    distractors: ['鲍鱼', '鱿鱼', '鲤鱼'],
    film: '少林足球',
    year: 2001,
    character: '阿星',
    note: '阿星劝大师兄重拾梦想时的反问。',
  },
  {
    id: 'shaolin-soccer-mars',
    quote: '你快点回___吧，地球是很危险的。',
    answer: '火星',
    distractors: ['月球', '金星', '水星'],
    film: '少林足球',
    year: 2001,
    character: '阿星',
    note: '阿星对酱爆说的，后来成了网络热梗。',
  },
  {
    id: 'shaolin-soccer-fire',
    quote: '我心中的一团___是不会熄的！',
    answer: '火',
    distractors: ['气', '热血', '希望'],
    film: '少林足球',
    year: 2001,
    character: '阿星',
    note: '阿星说自己心里的那团火不会熄灭。',
  },
  {
    id: 'shaolin-soccer-singing',
    quote: '少林功夫加唱歌跳舞，你说有没有___？',
    answer: '搞头',
    distractors: ['看头', '噱头', '甜头'],
    film: '少林足球',
    year: 2001,
    character: '阿星',
    note: '阿星推销“少林功夫加唱歌跳舞”时的口头禅。',
  },
  {
    id: 'shaolin-soccer-education',
    quote: '打打杀杀你找别人吧，我受过___的。',
    answer: '高等教育',
    distractors: ['严格训练', '专业培训', '特殊教育'],
    film: '少林足球',
    year: 2001,
    character: '明锋（吴孟达）',
    note: '明锋拒绝打打杀杀时的理由。',
  },

  /* ---------------------------------------------------------
     《功夫》
     --------------------------------------------------------- */
  {
    id: 'kungfu-cloud-arrow',
    quote: '一支___，千军万马来相见。',
    answer: '穿云箭',
    distractors: ['响尾蛇', '冲天炮', '信号弹'],
    film: '功夫',
    year: 2004,
    character: '阿星',
    note: '阿星放信号弹时喊的话，也是短视频里的经典 BGM。',
  },
  {
    id: 'kungfu-who-else',
    quote: '还——有——___？！',
    answer: '谁',
    distractors: ['天理', '公道', '人性'],
    film: '功夫',
    year: 2004,
    character: '鳄鱼帮老大（冯小刚）',
    note: '鳄鱼帮老大在警察局里的名场面，一个字喊出了整段气势。',
  },
  {
    id: 'kungfu-buddha-palm',
    quote: '难道我学过___，也要说给你听吗？',
    answer: '如来神掌',
    distractors: ['降龙十八掌', '九阴真经', '独孤九剑'],
    film: '功夫',
    year: 2004,
    character: '阿星',
    note: '阿星被问到武功来路时的回答。',
  },
  {
    id: 'kungfu-handsome',
    quote: '别以为你长得___，我就不打你。',
    answer: '帅',
    distractors: ['高', '白', '可爱'],
    film: '功夫',
    year: 2004,
    character: '包租婆（元秋）',
    note: '包租婆动手前的经典开场。',
  },
  {
    id: 'kungfu-no-water',
    quote: '包租婆！怎么突然之间没___了呢？',
    answer: '水',
    distractors: ['电', '煤气', '信号'],
    film: '功夫',
    year: 2004,
    character: '酱爆',
    note: '酱爆发现停水后去找包租婆。',
  },
  {
    id: 'kungfu-fastest',
    quote: '天下武功，无坚不破，唯___不破。',
    answer: '快',
    distractors: ['坚', '刚', '柔'],
    film: '功夫',
    year: 2004,
    character: '火云邪神',
    note: '火云邪神对武功的总结。',
  },
  {
    id: 'kungfu-bones',
    quote: '靓崽，看你的___精奇，是万中无一的武学奇才。',
    answer: '骨骼',
    distractors: ['气质', '面相', '掌纹'],
    film: '功夫',
    year: 2004,
    character: '老乞丐（袁祥仁）',
    note: '老乞丐在街头卖秘籍时的开场白。',
  },
  {
    id: 'kungfu-teach-you',
    quote: '想学啊？我___你啊。',
    answer: '教',
    distractors: ['带', '收', '帮'],
    film: '功夫',
    year: 2004,
    character: '阿星',
    note: '结尾阿星对想学功夫的小孩说的话。',
  },
  {
    id: 'kungfu-rule-of-law',
    quote: '还有___吗？还有法律吗？',
    answer: '王法',
    distractors: ['天理', '公道', '规矩'],
    film: '功夫',
    year: 2004,
    character: '鳄鱼帮老大（冯小刚）',
    note: '鳄鱼帮老大在警察局发飙。',
  },
  {
    id: 'kungfu-broken-heart',
    quote: '一曲___，天涯何处觅知音。',
    answer: '肝肠断',
    distractors: ['断肠曲', '相思引', '离歌'],
    film: '功夫',
    year: 2004,
    character: '天残地缺',
    note: '两位琴师杀手出场时的台词。',
  },
  {
    id: 'kungfu-source-of-pain',
    quote: '记忆是痛苦的___。',
    answer: '根源',
    distractors: ['开始', '终点', '代价'],
    film: '功夫',
    year: 2004,
    character: '肥仔聪（林子聪）',
    note: '肥仔聪劝阿星放下过去。',
  },

  /* ---------------------------------------------------------
     《唐伯虎点秋香》
     --------------------------------------------------------- */
  {
    id: 'tangbohu-xiaoqiang',
    quote:
      '小强！小强你怎么了小强？我跟你___、同甘共苦了这么多年……',
    answer: '相依为命',
    distractors: ['朝夕相处', '形影不离', '患难与共'],
    film: '唐伯虎点秋香',
    year: 1993,
    character: '华安（唐伯虎）',
    note: '唐伯虎为死去的蟑螂“小强”痛哭，“小强”从此成了蟑螂的代称。',
  },
  {
    id: 'tangbohu-suzhou',
    quote:
      '禀夫人，小人本住在___的城边，家中有屋又有田，生活乐无边。',
    answer: '苏州',
    distractors: ['杭州', '扬州', '常州'],
    film: '唐伯虎点秋香',
    year: 1993,
    character: '华安（唐伯虎）',
    note: '华安在夫人面前编身世，说着说着就唱了起来。',
  },
  {
    id: 'tangbohu-crazy',
    quote: '别人笑我太___，我笑他人看不穿。',
    answer: '疯癫',
    distractors: ['痴狂', '荒唐', '轻狂'],
    film: '唐伯虎点秋香',
    year: 1993,
    character: '唐伯虎',
    note: '出自唐寅《桃花庵歌》，也是唐伯虎的自况。',
  },
  {
    id: 'tangbohu-delicate-flower',
    quote: '不要因为我是___而怜惜我，用力呀！',
    answer: '娇花',
    distractors: ['弱柳', '鲜花', '美人'],
    film: '唐伯虎点秋香',
    year: 1993,
    character: '石榴姐（苑琼丹）',
    note: '石榴姐的经典台词，反差感拉满。',
  },
  {
    id: 'tangbohu-white-tiger',
    quote: '我左青龙，___，老牛在腰间，龙头在胸口。',
    answer: '右白虎',
    distractors: ['右朱雀', '后玄武', '前麒麟'],
    film: '唐伯虎点秋香',
    year: 1993,
    character: '华安（唐伯虎）',
    note: '华安教两位少爷摆威风的顺口溜。',
  },

  /* ---------------------------------------------------------
     《九品芝麻官》
     --------------------------------------------------------- */
  {
    id: 'nine-rank-kungfu',
    quote: '常威，你还说你不会___？',
    answer: '武功',
    distractors: ['内功', '轻功', '点穴'],
    film: '九品芝麻官',
    year: 1994,
    character: '包龙星',
    note: '包龙星在公堂上逼问常威，这句也是短视频里的高频梗。',
  },
  {
    id: 'nine-rank-want-all',
    quote:
      '干脆刮得多少都分两份，最多我拿大份，你拿小份。——___！',
    answer: '我全都要',
    distractors: ['一人一半', '平分就好', '你说了算'],
    film: '九品芝麻官',
    year: 1994,
    character: '豹头（徐锦江）',
    note: '豹头分银子时最出名的一句，配图常年出现在各种“全都要”场景。',
  },
  {
    id: 'nine-rank-empty',
    quote: '我___，我寂寞，我冻啊！',
    answer: '空虚',
    distractors: ['无聊', '害怕', '伤心'],
    film: '九品芝麻官',
    year: 1994,
    character: '如烟（蔡少芬）',
    note: '如烟在牢里对包龙星说的话。',
  },
  {
    id: 'nine-rank-laifu',
    quote: '大人，我当时看见常威在打___。',
    answer: '来福',
    distractors: ['包龙星', '豹头', '有为'],
    film: '九品芝麻官',
    year: 1994,
    character: '证人',
    note: '证人在公堂上的证词，常威的暴行由此被揭开。',
  },
  {
    id: 'nine-rank-beat-me',
    quote: '我又跳出来了，我又跳回去了，___！',
    answer: '打我啊笨蛋',
    distractors: ['你奈我何', '来抓我呀', '气不气呀'],
    film: '九品芝麻官',
    year: 1994,
    character: '方唐镜（吴启华）',
    note: '方唐镜在公堂门口跳进跳出，把“要求挨打”演成了名场面。',
  },
  {
    id: 'nine-rank-never-seen',
    quote: '像这种要求，我这辈子都没___。',
    answer: '见过',
    distractors: ['听过', '想过', '做过'],
    film: '九品芝麻官',
    year: 1994,
    character: '包龙星',
    note: '有人主动要求挨打，包龙星的反应。',
  },

  /* ---------------------------------------------------------
     《国产凌凌漆》
     --------------------------------------------------------- */
  {
    id: 'linglingqi-toilet-paper',
    quote: '就算是一条内裤，一张___，都有它的用处。',
    answer: '卫生纸',
    distractors: ['报纸', '砂纸', '海报'],
    film: '国产凌凌漆',
    year: 1994,
    character: '司令（黄锦江）',
    note: '司令教育凌凌漆时说的，后来成了“万物皆有用”的热梗。',
  },
  {
    id: 'linglingqi-firefly',
    quote:
      '像你这样出色的男人，无论在什么地方，都像漆黑中的___一样，那样鲜明，那样出众。',
    answer: '萤火虫',
    distractors: ['星星', '灯塔', '月光'],
    film: '国产凌凌漆',
    year: 1994,
    character: '凌凌漆',
    note: '凌凌漆形容自己出场时的样子。',
  },
  {
    id: 'linglingqi-hero',
    quote: '力拔山兮___！',
    answer: '气盖世',
    distractors: ['气吞山', '势如虹', '山河壮'],
    film: '国产凌凌漆',
    year: 1994,
    character: '达闻西（罗家英）',
    note: '达闻西的口头禅，出自项羽《垓下歌》。',
  },
  {
    id: 'linglingqi-butcher',
    quote: '我普普通通，我___的。',
    answer: '杀猪',
    distractors: ['卖菜', '打铁', '捕鱼'],
    film: '国产凌凌漆',
    year: 1994,
    character: '凌凌漆',
    note: '凌凌漆的明面身份是个猪肉佬。',
  },

  /* ---------------------------------------------------------
     《食神》
     --------------------------------------------------------- */
  {
    id: 'god-of-cookery-heart',
    quote: '只要___，人人都是食神。',
    answer: '用心',
    distractors: ['努力', '坚持', '有梦'],
    film: '食神',
    year: 1996,
    character: '史蒂芬·周',
    note: '电影结尾点题的一句。',
  },
  {
    id: 'god-of-cookery-bbq-rice',
    quote: '为什么让我吃到这么好吃的___，如果我以后吃不到怎么办啊？',
    answer: '叉烧饭',
    distractors: ['蛋炒饭', '煲仔饭', '扬州炒饭'],
    film: '食神',
    year: 1996,
    character: '评委（薛家燕）',
    note: '评委吃到叉烧饭时的反应，夸张到成了名场面。',
  },
  {
    id: 'god-of-cookery-narrator',
    quote: '他高傲，但是___；他低调，但是受万人敬仰。',
    answer: '宅心仁厚',
    distractors: ['平易近人', '和蔼可亲', '虚怀若谷'],
    film: '食神',
    year: 1996,
    note: '旁白介绍史蒂芬·周时的描述。',
  },

  /* ---------------------------------------------------------
     《破坏之王》
     --------------------------------------------------------- */
  {
    id: 'destroyer-trash',
    quote: '我不是针对你，我是说在座的各位都是___。',
    answer: '垃圾',
    distractors: ['菜鸟', '杂鱼', '渣渣'],
    film: '破坏之王',
    year: 1994,
    character: '断水流大师兄（林国斌）',
    note: '断水流大师兄在擂台上的名言，也是网络名场面。',
  },
  {
    id: 'destroyer-girl',
    quote: '住手！放开那个___！',
    answer: '女孩',
    distractors: ['老人', '孩子', '女人'],
    film: '破坏之王',
    year: 1994,
    character: '何金银',
    note: '何金银英雄救美时喊的话。',
  },
  {
    id: 'destroyer-leon',
    quote: '我爱___！',
    answer: '黎明',
    distractors: ['张学友', '刘德华', '郭富城'],
    film: '破坏之王',
    year: 1994,
    character: '围巾老汉（黎明粉丝）',
    note: '演唱会门口，黎明粉丝的疯狂表白。',
  },

  /* ---------------------------------------------------------
     《鹿鼎记》
     --------------------------------------------------------- */
  {
    id: 'lu-ding-ji-river',
    quote:
      '我对你的敬仰之情有如___，连绵不绝，又如黄河泛滥，一发不可收拾。',
    answer: '滔滔江水',
    distractors: ['滚滚长江', '黄河之水', '连绵青山'],
    film: '鹿鼎记',
    year: 1992,
    character: '多隆（陈百祥）',
    note: '多隆拍韦小宝马屁的固定句式。',
  },
  {
    id: 'lu-ding-ji-chen-jinnan',
    quote: '平生不见___，便称英雄也枉然。',
    answer: '陈近南',
    distractors: ['韦小宝', '鳌拜', '洪安通'],
    film: '鹿鼎记',
    year: 1992,
    character: '韦小宝',
    note: '天地会总舵主陈近南，是韦小宝最敬佩的人。',
  },

  /* ---------------------------------------------------------
     《武状元苏乞儿》
     --------------------------------------------------------- */
  {
    id: 'beggar-sovereign',
    quote: '你会是乞丐中的___。',
    answer: '霸主',
    distractors: ['王者', '霸王', '状元'],
    film: '武状元苏乞儿',
    year: 1992,
    character: '洪日庆（袁祥仁）',
    note: '洪日庆给苏灿画的饼，下一句是“那还是乞丐啊”。',
  },

  /* ---------------------------------------------------------
     《大内密探零零发》
     --------------------------------------------------------- */
  {
    id: 'zero-fa-noodles',
    quote: '老公，你饿不饿？我煮碗___给你吃。',
    answer: '面',
    distractors: ['粥', '汤', '蛋'],
    film: '大内密探零零发',
    year: 1996,
    character: '零零发妻子（刘嘉玲）',
    note: '零零发妻子每次安慰老公的固定台词。',
  },

  /* ---------------------------------------------------------
     《赌侠Ⅱ之上海滩赌圣》
     --------------------------------------------------------- */
  {
    id: 'gambler-verify-card',
    quote: '我要___！',
    answer: '验牌',
    distractors: ['洗牌', '发牌', '换牌'],
    film: '赌侠Ⅱ之上海滩赌圣',
    year: 1991,
    character: '法国赌神',
    note: '法国赌神最出圈的一句，短视频里常被配在各种“我不信”的场景。',
  },
  {
    id: 'gambler-shoe-shine',
    quote: '给我___！',
    answer: '擦皮鞋',
    distractors: ['倒杯水', '点根烟', '捏捏肩'],
    film: '赌侠Ⅱ之上海滩赌圣',
    year: 1991,
    character: '法国赌神',
    note: '法国赌神让对手擦皮鞋的名场面。',
  },

  /* ---------------------------------------------------------
     《美人鱼》
     --------------------------------------------------------- */
  {
    id: 'mermaid-queue-to-france',
    quote: '我有钱有身材，追我的人从这里排到了___！',
    answer: '法国',
    distractors: ['香港', '美国', '上海'],
    film: '美人鱼',
    year: 2016,
    character: '李若兰（张雨绮）',
    note: '李若兰炫耀追求者时的台词。',
  },
  {
    id: 'mermaid-air',
    quote: '我拿三百亿出来跟你玩，你当我是___啊？',
    answer: '空气',
    distractors: ['傻子', '冤大头', '提款机'],
    film: '美人鱼',
    year: 2016,
    character: '李若兰（张雨绮）',
    note: '李若兰在警局发火。',
  },
  {
    id: 'mermaid-dead-end',
    quote:
      '如果世界上连一滴干净的水，一口干净的空气都没有，挣再多的钱也是___。',
    answer: '死路一条',
    distractors: ['一场空', '白费力气', '没有意义'],
    film: '美人鱼',
    year: 2016,
    character: '刘轩（邓超）',
    note: '刘轩在结尾谈环保时说的话。',
  },

  /* ---------------------------------------------------------
     《长江七号》
     --------------------------------------------------------- */
  {
    id: 'cj7-honest',
    quote:
      '我们虽然穷，但是我们___，也不打架，不属于我们的东西我们不会拿。',
    answer: '不说谎',
    distractors: ['不偷懒', '不认输', '不抱怨'],
    film: '长江七号',
    year: 2008,
    character: '周铁',
    note: '周铁教育儿子时说的，朴实又戳心。',
  },

  /* ---------------------------------------------------------
     《西游·降魔篇》
     --------------------------------------------------------- */
  {
    id: 'journey-west-seize-the-day',
    quote: '一万年太久，___。',
    answer: '只争朝夕',
    distractors: ['只争一分', '只争此刻', '何必当初'],
    film: '西游·降魔篇',
    year: 2013,
    note: '电影的主题句，呼应《大话西游》里的“一万年”。',
  },
  {
    id: 'journey-west-close-eyes',
    quote: '女孩子闭上眼睛，就是等你___。',
    answer: '亲她',
    distractors: ['抱她', '夸她', '牵她'],
    film: '西游·降魔篇',
    year: 2013,
    character: '段小姐（舒淇）',
    note: '段小姐教陈玄奘谈恋爱。',
  },
  {
    id: 'journey-west-blink',
    quote: '我说我杀人___，你问我眼睛干不干？',
    answer: '不眨眼',
    distractors: ['不手软', '不回头', '不后悔'],
    film: '西游·降魔篇',
    year: 2013,
    character: '孙悟空（黄渤）',
    note: '孙悟空被问“眼睛干不干”时的回答。',
  },
];

/** 把挖空处填回答案，得到完整台词 */
export function fullQuote(question: QuizQuestion): string {
  return question.quote.replace(BLANK, question.answer);
}

/**
 * 构建时校验题库：格式错误、答案泄题、选项重复都会直接让构建失败。
 * 在页面 frontmatter 里调用一次即可。
 */
export function validateQuizBank(questions: readonly QuizQuestion[]): void {
  if (questions.length < QUIZ_ROUND_SIZE) {
    throw new Error(
      `[quiz] 题库至少需要 ${QUIZ_ROUND_SIZE} 题，当前只有 ${questions.length} 题`
    );
  }

  const ids = new Set<string>();

  for (const question of questions) {
    const label = `[quiz] ${question.id}`;

    if (ids.has(question.id)) {
      throw new Error(`${label}: id 重复`);
    }
    ids.add(question.id);

    const blanks = question.quote.split(BLANK).length - 1;
    if (blanks !== 1) {
      throw new Error(`${label}: 台词必须恰好包含一个 ${BLANK}`);
    }

    const options = [question.answer, ...question.distractors];
    if (options.some((option) => !option.trim())) {
      throw new Error(`${label}: 选项不能为空`);
    }
    if (new Set(options).size !== options.length) {
      throw new Error(`${label}: 选项有重复`);
    }

    if (question.quote.replace(BLANK, '').includes(question.answer)) {
      throw new Error(`${label}: 答案在台词的其他位置出现了，等于泄题`);
    }
  }
}
