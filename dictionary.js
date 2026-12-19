// Each line contains Chinese, pinyin, English and Arabic. Optional fields contain a usage example or a note in three languages, then extra search terms.
const subjects = {
 daily:['日常用语','Everyday phrases','الجمل اليومية'],
 interview:['面试问答','Job interviews','أسئلة المقابلات'],
 customs:['中国习俗','Chinese customs','العادات الصينية'],
 shared:['中埃文化','China & Egypt','مصر والصين'],
 sayings:['中埃谚语','Egyptian & Chinese proverbs','أمثال مصرية وصينية'],
 idioms:['常用成语','Chinese idioms','التعبيرات الصينية'],
 building:['建筑工程','Construction','البناء والإنشاءات'],
 plastic:['塑料工业','Plastics','صناعة البلاستيك'],
 textiles:['纺织工业','Textiles','الغزل والنسيج'],
 cars:['汽车制造','Automotive','صناعة السيارات'],
 trade:['商务贸易','Commerce','التجارة'],
 travel:['旅游服务','Tourism','السياحة']
};
const raw = {
daily:`
你好！|Nǐ hǎo!|Hello!|أهلًا!|你好，我叫林娜。|Hi, my name is Lin Na.|أهلًا، اسمي لين نا.|مرحبا السلام عليكم hi
您贵姓？|Nín guìxìng?|May I ask your family name?|ما اسم عائلتك؟|我姓王。|My family name is Wang.|اسم عائلتي وانغ.
很高兴认识你。|Hěn gāoxìng rènshi nǐ.|Nice to meet you.|سعيد بمعرفتك.
你最近怎么样？|Nǐ zuìjìn zěnmeyàng?|How have you been lately?|أخبارك إيه اليومين دول؟
早上好！|Zǎoshang hǎo!|Good morning!|صباح الخير!
晚安！|Wǎn'ān!|Good night!|تصبح على خير!
我是埃及人。|Wǒ shì Āijí rén.|I’m Egyptian.|أنا مصري.
我住在开罗。|Wǒ zhù zài Kāiluó.|I live in Cairo.|أنا ساكن في القاهرة.
我在学中文。|Wǒ zài xué Zhōngwén.|I’m learning Chinese.|أنا بتعلم صيني.
这用中文怎么说？|Zhè yòng Zhōngwén zěnme shuō?|How do you say this in Chinese?|بنقول ده إزاي بالصيني؟
请说慢一点。|Qǐng shuō màn yìdiǎn.|Please speak a bit more slowly.|ممكن تتكلم بالراحة شوية؟
请再说一遍。|Qǐng zài shuō yí biàn.|Please say that again.|ممكن تقولها تاني؟
我没听懂。|Wǒ méi tīng dǒng.|I didn’t understand what I heard.|مفهمتش اللي اتقال.
这个字怎么读？|Zhège zì zěnme dú?|How do you pronounce this character?|الحرف ده بيتنطق إزاي؟
谢谢你的帮助。|Xièxie nǐ de bāngzhù.|Thank you for your help.|شكرًا لمساعدتك.
不客气。|Bú kèqi.|You’re welcome.|العفو.
对不起。|Duìbuqǐ.|I’m sorry.|أنا آسف.
没关系。|Méi guānxi.|It’s all right.|ولا يهمك.
麻烦你了。|Máfan nǐ le.|Thanks for going to the trouble.|تعبتك معايا.
没问题。|Méi wèntí.|No problem.|مفيش مشكلة.
请问，地铁站在哪儿？|Qǐngwèn, dìtiězhàn zài nǎr?|Excuse me, where is the subway station?|لو سمحت، محطة المترو فين؟
去机场怎么走？|Qù jīchǎng zěnme zǒu?|How do I get to the airport?|أروح المطار إزاي؟
到那儿要多久？|Dào nàr yào duōjiǔ?|How long does it take to get there?|المشوار بياخد قد إيه؟
请在这里停车。|Qǐng zài zhèlǐ tíngchē.|Please stop here.|وقّف هنا لو سمحت.
洗手间在哪里？|Xǐshǒujiān zài nǎlǐ?|Where’s the restroom?|الحمّام فين؟
这个多少钱？|Zhège duōshao qián?|How much is this?|ده بكام؟|这件衬衫多少钱？|How much is this shirt?|القميص ده بكام؟|price سعر
能便宜一点吗？|Néng piányi yìdiǎn ma?|Could you lower the price a little?|ممكن تخفّض السعر شوية؟
可以刷卡吗？|Kěyǐ shuākǎ ma?|Can I pay by card?|ينفع أدفع بالكارت؟
我可以试试吗？|Wǒ kěyǐ shìshi ma?|Can I try it?|ممكن أجرّبه؟
请给我看一下菜单。|Qǐng gěi wǒ kàn yíxià càidān.|May I see the menu, please?|ممكن أشوف المنيو؟
我想点菜。|Wǒ xiǎng diǎn cài.|I’d like to order.|عايز أطلب أكل.
请不要放辣椒。|Qǐng bú yào fàng làjiāo.|No chili, please.|من غير شطة لو سمحت.
有清真餐厅吗？|Yǒu qīngzhēn cāntīng ma?|Is there a halal restaurant?|فيه مطعم حلال؟
我不吃猪肉。|Wǒ bù chī zhūròu.|I don’t eat pork.|أنا مش باكل لحم خنزير.
来一杯茶。|Lái yì bēi chá.|One cup of tea, please.|كوباية شاي لو سمحت.
买单，谢谢。|Mǎidān, xièxie.|The bill, please.|الحساب لو سمحت.
现在几点了？|Xiànzài jǐ diǎn le?|What time is it now?|الساعة كام دلوقتي؟
你明天有空吗？|Nǐ míngtiān yǒu kòng ma?|Are you free tomorrow?|فاضي بكرة؟
我们几点见？|Wǒmen jǐ diǎn jiàn?|What time shall we meet?|نتقابل الساعة كام؟
我马上到。|Wǒ mǎshàng dào.|I’ll be there shortly.|أنا على وصول.
能加一下微信吗？|Néng jiā yíxià Wēixìn ma?|Can we connect on WeChat?|ممكن نضيف بعض على وي تشات؟
无线网密码是多少？|Wúxiànwǎng mìmǎ shì duōshao?|What’s the Wi-Fi password?|إيه باسورد الواي فاي؟
请等一下。|Qǐng děng yíxià.|One moment, please.|ثانية واحدة لو سمحت.
我迷路了。|Wǒ mílù le.|I’m lost.|أنا تهت.
能帮我一下吗？|Néng bāng wǒ yíxià ma?|Could you give me a hand?|ممكن تساعدني؟
一路平安！|Yílù píng'ān!|Have a safe trip!|توصل بالسلامة!
再见！|Zàijiàn!|Goodbye!|مع السلامة!
明天见！|Míngtiān jiàn!|See you tomorrow!|أشوفك بكرة!
`,
interview:`
请做一下自我介绍。|Qǐng zuò yíxià zìwǒ jièshào.|Please introduce yourself.|عرّفنا بنفسك.|我叫萨拉，毕业于开罗大学中文系，做过口译实习生。|I’m Sara. I graduated from Cairo University’s Chinese department and interned as an interpreter.|أنا سارة، خريجة قسم اللغة الصينية بجامعة القاهرة، وتدربت في الترجمة الشفوية.|عرف نفسك انترفيو
你为什么申请这个职位？|Nǐ wèishénme shēnqǐng zhège zhíwèi?|Why did you apply for this position?|ليه قدّمت على الوظيفة دي؟|我想把中文和我在工厂的实习经验结合起来。|I’d like to combine my Chinese skills with my factory internship experience.|عايز أستفيد من لغتي الصينية وخبرة التدريب في المصنع مع بعض.
你对我们公司有什么了解？|Nǐ duì wǒmen gōngsī yǒu shénme liǎojiě?|What do you know about our company?|تعرف إيه عن شركتنا؟|我看过贵公司的产品目录，尤其关注汽车零部件。|I’ve read your catalog and was particularly interested in the auto parts.|اطّلعت على كتالوج منتجاتكم ولفتت نظري قطع غيار السيارات.
你学了几年中文？|Nǐ xué le jǐ nián Zhōngwén?|How many years have you studied Chinese?|درست الصيني كام سنة؟|我学了四年中文，每周都练习口语。|I studied Chinese for four years and practice speaking every week.|درست الصيني أربع سنين وبتمرّن على المحادثة كل أسبوع.
你的中文水平怎么样？|Nǐ de Zhōngwén shuǐpíng zěnmeyàng?|How proficient are you in Chinese?|إيه مستواك في الصيني؟|我通过了汉语水平考试五级，能用中文写工作邮件。|I passed HSK 5 and can write work emails in Chinese.|نجحت في المستوى الخامس من اختبار HSK وأقدر أكتب إيميلات الشغل بالصيني.
你有工作经验吗？|Nǐ yǒu gōngzuò jīngyàn ma?|Do you have any work experience?|عندك خبرة عملية؟|我在一家纺织厂实习了三个月，负责翻译生产记录。|I interned at a textile mill for three months, translating production records.|اتدربت تلات شهور في مصنع نسيج وكنت بترجم سجلات الإنتاج.
你最大的优点是什么？|Nǐ zuì dà de yōudiǎn shì shénme?|What’s your greatest strength?|إيه أهم نقطة قوة عندك؟|我很细心，交稿前会核对所有数字和单位。|I’m detail-oriented. I check every number and unit before delivery.|بركز في التفاصيل وبراجع كل الأرقام ووحدات القياس قبل التسليم.
你有什么需要改进的地方？|Nǐ yǒu shénme xūyào gǎijìn de dìfang?|What would you like to improve?|إيه اللي محتاج تطوّره في نفسك؟|我的速记还不够快，所以每天都做听写练习。|My note-taking is a little slow, so I practice dictation every day.|لسه محتاج أسرّع تدوين الملاحظات، فعشان كده بتدرّب على الإملاء كل يوم.
遇到不懂的术语怎么办？|Yùdào bù dǒng de shùyǔ zěnme bàn?|How do you handle unfamiliar terms?|بتعمل إيه لو قابلت مصطلح مش فاهمه؟|我会先确认上下文，再向技术人员请教。|I check the context first, then ask a technician.|براجع السياق الأول وبعدين بسأل مختص فني.
你如何处理工作压力？|Nǐ rúhé chǔlǐ gōngzuò yālì?|How do you handle pressure at work?|بتتعامل إزاي مع ضغط الشغل؟|我按紧急程度安排任务，提前沟通交付时间。|I prioritize tasks by urgency and agree on deadlines early.|برتب المهام حسب الأولوية وبتفق على مواعيد التسليم من بدري.
你能接受出差吗？|Nǐ néng jiēshòu chūchāi ma?|Are you willing to travel for work?|تقدر تسافر للشغل؟|可以，如果提前通知，我可以安排好行程。|Yes. With advance notice I can arrange my schedule.|أيوه، لو عرفت قبلها بوقت كفاية أقدر أرتّب مواعيدي.
你能上夜班吗？|Nǐ néng shàng yèbān ma?|Can you work night shifts?|تقدر تشتغل ورديات ليلية؟|可以，请问每个月有几个夜班？|Yes. How many night shifts are there per month?|أيوه، ممكن أعرف كام وردية ليلية في الشهر؟
你期望的薪资是多少？|Nǐ qīwàng de xīnzī shì duōshao?|What are your salary expectations?|متوقع مرتب كام؟|我想先了解岗位职责和福利，再讨论具体的薪资。|I’d like to learn about the duties and benefits before discussing a figure.|حابة أعرف المسؤوليات والمزايا الأول وبعدين نتكلم في رقم محدد.|راتب مرتب
你什么时候能入职？|Nǐ shénme shíhou néng rùzhí?|When can you start?|تقدر تبدأ إمتى؟|收到录用通知两周后，我就可以入职。|I can start two weeks after receiving an offer.|أقدر أبدأ بعد أسبوعين من استلام عرض العمل.
你有什么职业规划？|Nǐ yǒu shénme zhíyè guīhuà?|What are your career plans?|إيه خطتك المهنية؟|我想先熟悉生产流程，以后做技术口译。|I’d like to learn the production process first and later work as a technical interpreter.|عايز أفهم مراحل الإنتاج الأول وبعد كده أشتغل مترجم شفوي تقني.
你还有什么问题吗？|Nǐ hái yǒu shénme wèntí ma?|Do you have any questions for us?|عندك أي أسئلة لينا؟|请问新员工入职后会接受哪些培训？|What training do new hires receive?|إيه التدريب اللي بتقدموه للموظفين الجدد؟
`,
customs:`
春节|Chūnjié|Spring Festival|عيد الربيع الصيني|农历新年到来时，许多家庭会团聚、拜年。见面可以说“新年快乐！”|Many families reunite and exchange greetings for the lunar new year. Say “Happy New Year!”|بتجتمع أسر كتير في رأس السنة القمرية وبيتبادلوا التهاني. ممكن تقول «سنة سعيدة».|العيد الصيني chinese new year
年夜饭|Niányèfàn|New Year’s Eve dinner|عشاء ليلة رأس السنة الصينية|除夕的团圆饭叫年夜饭。各地菜式不同，有些家庭吃鱼，取“年年有余”的好意头。|This reunion meal varies by region. Fish is popular because its name sounds like “surplus.”|الأكلات بتختلف من منطقة للتانية. بعض العائلات بتقدّم السمك لأن نطق اسمه يشبه كلمة «فائض» كأمنية بالوفرة.
红包|Hóngbāo|Red envelope|الظرف الأحمر|春节时，长辈常把压岁钱装进红包送给孩子。现在也有人用手机发红包。|Elders often give children money in red envelopes for the new year. Digital envelopes are common too.|الكبار أحيانًا بيدّوا الأطفال نقود في ظرف أحمر في رأس السنة. وفيه كمان ظروف إلكترونية على الموبايل.|عيدية
春联|Chūnlián|Spring Festival couplets|عبارتان متوازيتان لعيد الربيع|春节前，人们常把写有祝福的红纸对联贴在门的两边。|Pairs of good wishes on red paper are often placed on either side of a doorway.|قبل العيد بتتعلّق على جانبي الباب عبارتان متناظرتان بتمنيات طيبة مكتوبة على ورق أحمر.
元宵节|Yuánxiāojié|Lantern Festival|عيد الفوانيس|农历正月十五，人们赏花灯、猜灯谜，有些地方还吃汤圆。|On the fifteenth day of the first lunar month, people admire lanterns, solve riddles and in some regions eat rice balls.|في اليوم الـ١٥ من الشهر القمري الأول، الناس بتتفرج على الفوانيس وبتحل ألغاز، وفي مناطق بياكلوا كرات الأرز.
清明节|Qīngmíngjié|Qingming Festival|عيد تشينغمينغ|清明时节，许多家庭扫墓、缅怀先人，也有人踏青。|Many families visit graves to remember their ancestors. Spring outings are also common.|أسر كتير بتزور المقابر لذكرى الأجداد، وناس كمان بتخرج تتنزه في الربيع.
端午节|Duānwǔjié|Dragon Boat Festival|عيد قوارب التنين|农历五月初五，不少地方会举行龙舟赛。粽子是用叶子包糯米做的节日食品。|On the fifth day of the fifth lunar month, some places hold dragon boat races. Zongzi are leaf-wrapped sticky rice parcels.|في خامس يوم من الشهر القمري الخامس بتقام سباقات في مناطق مختلفة. ومن أكلات العيد «تسونغ تسي» المصنوعة من الأرز اللزج الملفوف في أوراق.
中秋节|Zhōngqiūjié|Mid-Autumn Festival|عيد منتصف الخريف|农历八月十五，赏月、吃月饼是常见习俗。圆月让人想到团圆。|On the fifteenth day of the eighth lunar month, families often share mooncakes. The full moon evokes reunion.|العائلات بتشارك كعك القمر في اليوم الـ١٥ من الشهر القمري الثامن، والبدر بيرمز للمّة.
茶文化|Chá wénhuà|Tea culture|ثقافة الشاي|到朋友家做客，主人可能说“请喝茶”。可以回答“谢谢，真香！”|A host might offer tea. You can thank them and say it smells wonderful.|لو صاحب البيت قال «اتفضل اشرب شاي»، تقدر تشكره وتقول إن ريحته جميلة.
筷子|Kuàizi|Chopsticks|عيدان الطعام|在餐桌上，一般避免把筷子直插在饭里。暂时不用时可以把筷子放在筷架上。|Avoid standing chopsticks upright in rice. A chopstick rest is a good place to put them down.|من آداب الأكل تجنّب غرس العيدان بشكل رأسي في الأرز. ممكن تحطّها على حامل العيدان.
称呼|Chēnghu|Forms of address|ألقاب المخاطبة|在工作场合，可以用姓加职务称呼对方。比如姓李的经理，可以称为“李经理”。|At work, a family name often comes before the title. A manager named Li can be addressed as “Manager Li.”|في الشغل ممكن تذكر اسم العيلة قبل المنصب. مثلًا «لي جينغلي» معناها المدير لي.
送礼|Sònglǐ|Giving gifts|تقديم الهدايا|送小礼物时可以说“一点心意，请收下”。这是一种谦虚的说法。|When offering a small gift, you can modestly say “Please accept this little token.”|جملة مهذبة عند تقديم هدية معناها «دي حاجة بسيطة، اتفضّل اقبلها».
书法|Shūfǎ|Chinese calligraphy|فن الخط الصيني|用毛笔写字时，笔画的轻重和节奏会影响字的形态。|With a writing brush, pressure and rhythm affect the shape of each character.|في الكتابة بالفرشاة، الضغط وسرعة حركة اليد بيأثروا على شكل الحرف.
客气|Kèqi|Politeness and reserve|المجاملة في التعامل|朋友说“别客气”，可能是请你放松、不用拘礼，也可以用来回应感谢。|A friend saying “bié kèqi” may be inviting you to feel at home or responding to thanks.|ممكن تتقال بمعنى «خد راحتك» أو «العفو» حسب الموقف.
`,
shared:`
以茶待客|Yǐ chá dài kè|Welcoming guests with tea|الترحيب بالضيف بالشاي|在中国和埃及，主人都可能用茶欢迎客人。在埃及常喝红茶，有时还加薄荷。|Tea can welcome a visitor in both countries. Black tea, sometimes with mint, is popular in Egypt.|الشاي من طرق الترحيب بالضيف في البلدين. في مصر بنقدّم الشاي الأسود وأحيانًا معاه نعناع.
节日团聚|Jiérì tuánjù|Family gatherings on holidays|لمّة العيلة في الأعياد|中国的年夜饭和埃及开斋节的家庭聚餐都给亲人相聚的机会，节日背景各有不同。|A Chinese reunion dinner and an Egyptian Eid al-Fitr meal bring families together on different occasions.|عشاء رأس السنة الصينية وعزومة عيد الفطر في مصر مناسبتان مختلفتان بيجمعوا العيلة.
压岁钱和节日礼金|Yāsuìqián hé jiérì lǐjīn|Lucky money and Eidiya|العيدية والظرف الأحمر|中国孩子过年可能收到红包，埃及孩子过节也常收到长辈给的礼金，叫“عيدية”。|Chinese children may get red envelopes at New Year. In Egypt children often receive Eidiya during Eid.|في الصين بعض الأطفال بياخدوا فلوس في ظرف أحمر في رأس السنة، وفي مصر بياخدوا العيدية من الكبار.
节日糕点|Jiérì gāodiǎn|Holiday pastries|كحك العيد وكعك القمر|中国中秋节常吃月饼，埃及开斋节常吃卡赫克饼干。两种点心都可以和亲友分享。|Mooncakes at Mid-Autumn and kahk at Eid al-Fitr are both shared with relatives and friends.|كحك عيد الفطر في مصر وكعك القمر في الصين من الحلويات اللي بنشاركها مع الأقارب والأصحاب.
灯笼与斋月灯|Dēnglong yǔ zhāiyuèdēng|Festive lanterns|الفوانيس الصينية وفانوس رمضان|元宵节的花灯和埃及的斋月灯都能点亮街道，但它们的来历和使用时间不同。|Chinese festival lanterns and Egyptian Ramadan lanterns light up streets, each with its own history and season.|فوانيس رمضان في مصر وفوانيس عيد يوانشياو في الصين بتنور الشوارع، ولكل واحدة تاريخ ومناسبة مختلفة.
书法艺术|Shūfǎ yìshù|Calligraphy in two scripts|الخط العربي والصيني|汉字书法常用毛笔，阿拉伯书法常用削好的芦苇笔。两者都讲究线条和布局。|Chinese calligraphers often use a brush and Arabic calligraphers a cut reed pen. Both pay attention to line and composition.|الخط الصيني مشهور بالفرشاة والخط العربي بقلم القصب. الاتنين بيهتموا بتكوين الخطوط وتوزيعها.
河流与文明|Héliú yǔ wénmíng|Rivers and civilizations|الأنهار والحضارات|谈到埃及的农业，可以从尼罗河说起。谈到中国早期文明，黄河和长江流域都很重要。|The Nile is central to Egyptian farming. The Yellow and Yangtze River basins both matter in early Chinese history.|النيل له دور محوري في الزراعة المصرية، وحوضا النهر الأصفر واليانغتسي مهمان في تاريخ الحضارة الصينية المبكرة.
家庭聚餐|Jiātíng jùcān|Sharing a family meal|الأكل مع العيلة|在两国的家庭聚餐中，都可能看到大家分享几道菜。做客时可以问：“我能帮忙吗？”|Families in both countries may share several dishes. As a guest you can ask, “Can I help?”|في البلدين ممكن الأطباق تكون مشتركة بين أفراد العيلة. لو ضيف تقدر تقول «ممكن أساعد؟».
`,
sayings:`
活到老，学到老|Huó dào lǎo, xué dào lǎo|Keep learning all your life.|الواحد بيعيش ويتعلّم.|两句话都提醒我们，学习没有年龄限制。|Both sayings value lifelong learning.|الاتنين بيفكّرونا إن التعلّم مالوش سن.
入乡随俗|Rù xiāng suí sú|Follow local customs.|إن دخلت بلد تعبد العجل، حِشّ وادّيله.|到新地方，先了解当地习惯。|Adapt to the customs of a new place.|لما تروح مكان جديد، اتعرّف على عادات أهله.
一分耕耘，一分收获|Yì fēn gēngyún, yì fēn shōuhuò|You reap what you sow.|اللي يزرع يحصد.|中文常强调努力带来收获，埃及谚语也可以指行为的后果。|The Chinese phrase stresses effort. The Egyptian one can also refer to consequences.|الصيني بيركّز على ثمرة التعب، والمصري ممكن يتقال كمان عن عواقب التصرفات.
眼见为实|Yǎn jiàn wéi shí|Seeing is believing.|اللي شاف غير اللي سمع.|亲眼看到比听别人转述更可靠。|Firsthand experience carries more weight than hearsay.|اللي تشوفه بنفسك أقوى من اللي تسمعه من غيرك.
患难见真情|Huànnàn jiàn zhēnqíng|Hard times reveal true friendship.|الصديق وقت الضيق.|遇到困难时，才能看出谁真心帮助你。|Trouble reveals who really cares.|وقت الشدة بيبان مين واقف جنبك بجد.
一个巴掌拍不响|Yí ge bāzhang pāi bù xiǎng|It takes two to clap.|إيد لوحدها ما تسقّفش.|中文也常指争执双方都有责任，埃及谚语更常强调合作。|In Chinese it can mean both sides share blame. The Egyptian saying often stresses cooperation.|المصري غالبًا عن التعاون، والصيني ممكن يُقال عن مسؤولية طرفين في خلاف.
欲速则不达|Yù sù zé bù dá|Haste can keep you from your goal.|في التأني السلامة وفي العجلة الندامة.|越急着做完，越容易出错。|Rushing can lead to mistakes.|الاستعجال ممكن يضيّع النتيجة.
远亲不如近邻|Yuǎn qīn bù rú jìn lín|A close neighbor may help more than a distant relative.|الجار قبل الدار.|中文强调邻居能及时帮忙，埃及谚语提醒人们选房也要看邻居。|Chinese highlights a neighbor’s availability. Egyptian advice stresses choosing neighbors carefully.|الصيني عن مساعدة الجار القريب، والمصري عن أهمية اختيار الجار قبل السكن.
人多力量大|Rén duō lìliang dà|There is strength in numbers.|الكترة تغلب الشجاعة.|中文强调人多能合作，埃及谚语也可指人数上的优势。|The Chinese saying emphasizes collective strength. The Egyptian one also describes a numerical advantage.|الاتنين عن قوة العدد، والمصري ممكن يتقال لما الكثرة تغلب شخص شجاع.
百闻不如一见|Bǎi wén bù rú yí jiàn|One look is worth a hundred reports.|اللي يشوف بعينه مش زي اللي يسمع بودنه.|介绍景点时，可以用这句话邀请别人亲自去看看。|A way to encourage someone to see a place for themselves.|ممكن تستخدمه في دعوة حد إنه يزور مكان ويشوفه بنفسه.
物以类聚，人以群分|Wù yǐ lèi jù, rén yǐ qún fēn|Birds of a feather flock together.|الطيور على أشكالها تقع.|兴趣或性格相似的人容易走到一起。|People with similar traits often get together.|الناس اللي شبه بعض بيتصاحبوا بسهولة.
天下没有不散的筵席|Tiānxià méiyǒu bú sàn de yánxí|Every gathering must end.|كل لَمّة وليها آخر.|告别时用，表示相聚虽好，终有分别的时候。|Said at parting, even a happy gathering comes to an end.|بيتقال وقت الوداع، حتى اللمّة الحلوة ليها نهاية.
`,
idioms:`
一举两得|Yì jǔ liǎng dé|Achieve two goals at once|يضرب عصفورين بحجر واحد|看中文电影既能放松，又能学汉语，真是一举两得。|Watching Chinese films is relaxing and improves my Chinese at the same time.|بتفرّج على أفلام صيني فبستمتع وباتعلم لغة في نفس الوقت.
画蛇添足|Huà shé tiān zú|Spoil something by adding too much|يفسد الشيء بإضافة مالهاش لازمة|这张海报已经很好了，再加图案就画蛇添足了。|The poster is already good. Another graphic would spoil it.|البوستر حلو كده، رسمة زيادة هتبوّظه.
亡羊补牢|Wáng yáng bǔ láo|Fix a problem before more harm is done|يتدارك الخطأ بعد وقوعه|这次出了错，现在改流程也算亡羊补牢。|We made a mistake. Changing the process now will prevent a repeat.|غلطنا المرة دي وتعديل الخطوات دلوقتي يمنع تكرار الغلط.
守株待兔|Shǒu zhū dài tù|Wait passively for good luck|يستنى الحظ من غير ما يسعى|找工作不能守株待兔，要主动投简历。|Don’t wait for a job to find you. Send out applications.|متستناش الشغل يجيلك، ابعت سيرتك الذاتية بنفسك.
井底之蛙|Jǐng dǐ zhī wā|A person with a narrow outlook|شخص محدود الأفق|多出去看看，别做井底之蛙。|Get out and see more of the world to broaden your horizons.|اخرج وشوف الدنيا عشان توسّع أفقك.
半途而废|Bàn tú ér fèi|Give up halfway|يسيب الحاجة في نص الطريق|学外语不能半途而废。|Stick with a language once you start learning it.|لما تبدأ تتعلم لغة، كمّل للآخر.
熟能生巧|Shú néng shēng qiǎo|Practice makes perfect|المهارة بتيجي بالممارسة|多练几次就好了，熟能生巧。|A few more tries will help. Practice builds skill.|جرّب كذا مرة، هتتحسن بالتمرين.
恍然大悟|Huǎng rán dà wù|Suddenly see the point|يفهم فجأة|听了老师的解释，我才恍然大悟。|The teacher’s explanation made it all click.|أول ما المدرس شرحها، فهمت الموضوع فجأة.
马马虎虎|Mǎmǎhūhū|So-so, or careless|نص نص، أو من غير دقة|我的口语还马马虎虎。|My spoken Chinese is just so-so.|مستوايا في المحادثة نص نص.
乱七八糟|Luàn qī bā zāo|In a complete mess|ملخبط خالص|桌上的文件乱七八糟。|The papers on the desk are a mess.|الورق على المكتب متلخبط خالص.
事半功倍|Shì bàn gōng bèi|Get better results with less effort|يحقق نتيجة أكبر بمجهود أقل|方法对了，复习就能事半功倍。|A good method makes revision more efficient.|طريقة المذاكرة الصح بتوفر وقت ومجهود.
不约而同|Bù yuē ér tóng|Do the same thing without planning it|من غير اتفاق مسبق|我们不约而同地笑了。|We both laughed at the same time.|ضحكنا إحنا الاتنين في نفس اللحظة من غير ما نتفق.
胸有成竹|Xiōng yǒu chéng zhú|Have a clear plan in mind|عنده خطة وواثق منها|面试前，她已经胸有成竹。|She went into the interview with a clear plan.|كانت داخلة المقابلة وهي عارفة كويس هتعمل إيه.
实事求是|Shí shì qiú shì|Seek truth from facts|يلتزم بالحقائق|写报告要实事求是。|A report should stick to the facts.|لازم تلتزم بالحقائق وإنت بتكتب التقرير.
全力以赴|Quán lì yǐ fù|Give it everything|يبذل كل جهده|为了这次比赛，我们会全力以赴。|We’ll give this competition everything we have.|هنبذل كل جهدنا في المسابقة دي.
雪中送炭|Xuě zhōng sòng tàn|Give timely help in a crisis|يقدّم العون وقت الشدة|你借给我的电脑真是雪中送炭。|The computer you lent me came just when I needed it most.|الكمبيوتر اللي سلّفتهولي جه في وقته بالضبط.
`,
building:`
施工现场|Shīgōng xiànchǎng|Construction site|موقع البناء|工程师正在施工现场检查进度。|The engineer is checking progress on site.|المهندس بيتابع تقدّم الشغل في الموقع.|工地 موقع العمل مقاولات
建筑工程|Jiànzhù gōngchéng|Building construction|أعمال البناء
承包商|Chéngbāoshāng|Contractor|مقاول
工程师|Gōngchéngshī|Engineer|مهندس
建筑师|Jiànzhùshī|Architect|مهندس معماري
工人|Gōngrén|Worker|عامل
施工图|Shīgōngtú|Construction drawing|رسم تنفيذي|请把最新的施工图发给我。|Please send me the latest construction drawing.|ابعتلي آخر نسخة من الرسم التنفيذي لو سمحت.
地基|Dìjī|Foundation soil|تربة التأسيس
基础|Jīchǔ|Foundation|الأساس
钢筋|Gāngjīn|Reinforcing bar|حديد تسليح||||rebar
水泥|Shuǐní|Cement|أسمنت|这批水泥什么时候到？|When will this shipment of cement arrive?|شحنة الأسمنت دي هتوصل إمتى؟|اسمنت
混凝土|Hùnníngtǔ|Concrete|خرسانة|今天要浇筑混凝土。|Concrete will be poured today.|النهارده هيتم صب الخرسانة.
钢筋混凝土|Gāngjīn hùnníngtǔ|Reinforced concrete|خرسانة مسلحة
砖|Zhuān|Brick|طوبة
砂浆|Shājiāng|Mortar|مونة البناء
沙子|Shāzi|Sand|رمل
碎石|Suìshí|Crushed stone|سنّ أو حصى مجروش
横梁|Héngliáng|Beam|كمرة أفقية
柱子|Zhùzi|Column|عمود
楼板|Lóubǎn|Floor slab|بلاطة السقف
墙体|Qiángtǐ|Wall structure|جسم الحائط
脚手架|Jiǎoshǒujià|Scaffolding|سقالات
模板|Múbǎn|Formwork|شَدّة صب الخرسانة
塔吊|Tǎdiào|Tower crane|ونش برجي
挖掘机|Wājuéjī|Excavator|حفّار
推土机|Tuītǔjī|Bulldozer|بلدوزر
安全帽|Ānquánmào|Safety helmet|خوذة أمان
测量|Cèliáng|Surveying and measurement|القياس والرفع المساحي
防水|Fángshuǐ|Waterproofing|عزل مائي
平方米|Píngfāngmǐ|Square meter|متر مربع
立方米|Lìfāngmǐ|Cubic meter|متر مكعب
工期|Gōngqī|Construction period|مدة التنفيذ|这个项目的工期是六个月。|The construction period is six months.|مدة تنفيذ المشروع ستة شهور.
竣工|Jùngōng|Completion of construction|اكتمال أعمال البناء
验收|Yànshōu|Acceptance inspection|فحص الاستلام
`,
plastic:`
塑料|Sùliào|Plastic|بلاستيك|这些零件是用什么塑料做的？|What plastic are these parts made from?|القطع دي مصنوعة من أي نوع بلاستيك؟
塑料厂|Sùliàochǎng|Plastics factory|مصنع بلاستيك
原料|Yuánliào|Raw materials|خامات|仓库里还有多少原料？|How much raw material is left in the warehouse?|باقي كام من الخامات في المخزن؟|مواد خام
树脂|Shùzhī|Resin|راتنج
聚乙烯|Jùyǐxī|Polyethylene (PE)|بولي إيثيلين
聚丙烯|Jùbǐngxī|Polypropylene (PP)|بولي بروبيلين
聚氯乙烯|Jùlǜyǐxī|Polyvinyl chloride (PVC)|بولي كلوريد الفينيل
聚苯乙烯|Jùběnyǐxī|Polystyrene (PS)|بولي ستايرين
聚碳酸酯|Jùtànsuānzhǐ|Polycarbonate (PC)|بولي كربونات
颗粒|Kēlì|Pellets|حبيبات
色母粒|Sèmǔlì|Color masterbatch|حبيبات تلوين مركزة||||ماستر باتش
添加剂|Tiānjiājì|Additive|مادة مضافة
模具|Mújù|Mold|قالب تشكيل|这套模具需要维修。|This mold needs repair.|القالب ده محتاج صيانة.|اسطمبة إسطمبة mould
注塑|Zhùsù|Injection molding|قولبة بالحقن
注塑机|Zhùsùjī|Injection molding machine|ماكينة حقن البلاستيك|这台注塑机生产瓶盖。|This injection molding machine makes bottle caps.|الماكينة دي بتنتج أغطية الزجاجات.
吹塑|Chuīsù|Blow molding|قولبة بالنفخ
挤出机|Jǐchūjī|Extruder|ماكينة بثق
料斗|Liàodǒu|Hopper|قادوس التغذية
螺杆|Luógǎn|Screw|لولب الماكينة
料筒|Liàotǒng|Barrel|أسطوانة الماكينة
温度|Wēndù|Temperature|درجة الحرارة
压力|Yālì|Pressure|الضغط
冷却|Lěngquè|Cooling|تبريد
脱模|Tuōmú|Demolding|إخراج القطعة من القالب
薄膜|Báomó|Film|غشاء بلاستيكي
厚度|Hòudù|Thickness|السُّمك|请检查薄膜的厚度。|Please check the film thickness.|راجع سُمك الغشاء لو سمحت.
气泡|Qìpào|Air bubbles|فقاعات هواء
收缩率|Shōusuōlǜ|Shrinkage rate|نسبة الانكماش
毛边|Máobiān|Flash or excess material|زوائد على الحواف
再生塑料|Zàishēng sùliào|Recycled plastic|بلاستيك معاد تدويره
废料|Fèiliào|Scrap|هالك الإنتاج
次品|Cìpǐn|Defective item|منتج معيب
生产线|Shēngchǎnxiàn|Production line|خط إنتاج
质量检验|Zhìliàng jiǎnyàn|Quality inspection|فحص الجودة
`,
textiles:`
纺织厂|Fǎngzhīchǎng|Textile mill|مصنع غزل ونسيج|这家纺织厂生产棉布。|This mill produces cotton fabric.|المصنع ده بينتج قماش قطني.
棉花|Miánhua|Raw cotton|قطن خام
埃及棉|Āijí mián|Egyptian cotton|القطن المصري|这件衬衫是用埃及棉做的。|This shirt is made of Egyptian cotton.|القميص ده مصنوع من القطن المصري.
长绒棉|Chángróngmián|Long-staple cotton|قطن طويل التيلة
羊毛|Yángmáo|Wool|صوف
丝绸|Sīchóu|Silk fabric|قماش حرير
亚麻|Yàmá|Flax or linen|كتان
纤维|Xiānwéi|Fiber|ألياف
涤纶|Dílún|Polyester|بوليستر
锦纶|Jǐnlún|Nylon|نايلون
氨纶|Ānlún|Spandex|إيلاستين
混纺|Hùnfǎng|Fiber blending|خلط الألياف
纺纱|Fǎngshā|Spinning|غزل الخيوط
纱线|Shāxiàn|Yarn|خيوط الغزل
粗纱|Cūshā|Roving|برم أولي
细纱|Xìshā|Spun yarn|غزل نهائي
纱支|Shāzhī|Yarn count|نمرة الخيط
捻度|Niǎndù|Yarn twist|عدد البرمات لوحدة الطول
经纱|Jīngshā|Warp yarn|خيوط السَّدى|经纱沿布的长度方向排列。|Warp threads run along the length of the fabric.|خيوط السدى بتمتد بطول القماش.
纬纱|Wěishā|Weft yarn|خيوط اللُّحمة|纬纱沿布的宽度方向排列。|Weft threads run across the width of the fabric.|خيوط اللحمة بتمتد بعرض القماش.
织布机|Zhībùjī|Loom|نول النسيج
针织|Zhēnzhī|Knitting|تريكو
机织|Jīzhī|Weaving|نسج على النول
坯布|Pībù|Greige fabric|قماش خام قبل التجهيز
面料|Miànliào|Fabric|قماش
染色|Rǎnsè|Dyeing|صباغة
印花|Yìnhuā|Textile printing|طباعة الأقمشة
色差|Sèchā|Color difference|اختلاف درجة اللون|这两批布有色差。|The two fabric batches differ in shade.|فيه فرق في درجة اللون بين دفعتي القماش.
色牢度|Sèláodù|Colorfastness|ثبات اللون
幅宽|Fúkuān|Fabric width|عرض القماش
克重|Kèzhòng|Fabric weight per square meter|وزن المتر المربع بالجرام||||gsm
裁剪|Cáijiǎn|Cutting fabric|قص القماش
缝纫机|Féngrènjī|Sewing machine|ماكينة خياطة
缩水率|Suōshuǐlǜ|Shrinkage after washing|نسبة الانكماش بعد الغسيل
`,
cars:`
汽车制造厂|Qìchē zhìzàochǎng|Car manufacturing plant|مصنع سيارات|这家汽车制造厂有两条生产线。|This car plant has two production lines.|مصنع السيارات ده فيه خطّين إنتاج.|مصانع السيارات 汽车厂
发动机|Fādòngjī|Engine|محرّك|这台发动机的型号是什么？|What model is this engine?|إيه موديل المحرّك ده؟|موتور
变速箱|Biànsùxiāng|Gearbox|ناقل الحركة||||فتيس transmission
离合器|Líhéqì|Clutch|قابض الحركة||||دبرياج
底盘|Dǐpán|Chassis|الشاسيه
车身|Chēshēn|Vehicle body|هيكل السيارة
车架|Chējià|Vehicle frame|إطار الهيكل
方向盘|Fāngxiàngpán|Steering wheel|عجلة القيادة||||دركسيون
刹车|Shāchē|Brakes|فرامل
刹车片|Shāchēpiàn|Brake pads|تيل الفرامل
轮胎|Lúntāi|Tire|إطار السيارة||||كاوتش tyre
轮毂|Lúngǔ|Wheel hub|صرة العجلة
悬架|Xuánjià|Suspension|نظام التعليق||||عفشة
安全带|Ānquándài|Seat belt|حزام الأمان
安全气囊|Ānquán qìnáng|Airbag|وسادة هوائية
挡风玻璃|Dǎngfēng bōli|Windshield|الزجاج الأمامي
后视镜|Hòushìjìng|Rearview mirror|مرآة الرؤية الخلفية
蓄电池|Xùdiànchí|Storage battery|بطارية تخزين
电动汽车|Diàndòng qìchē|Electric car|سيارة كهربائية
充电桩|Chōngdiànzhuāng|EV charging unit|شاحن السيارات الكهربائية
零部件|Língbùjiàn|Parts and components|الأجزاء والمكونات||||قطع غيار spare parts
装配线|Zhuāngpèixiàn|Assembly line|خط تجميع|零部件已经送到装配线了。|The parts have arrived at the assembly line.|القطع وصلت لخط التجميع.
冲压|Chòngyā|Stamping|تشكيل الصاج بالكبس
焊接|Hànjiē|Welding|لحام
喷漆|Pēnqī|Spray painting|الدهان بالرش
车间|Chējiān|Workshop|عنبر الإنتاج|焊接车间在二号楼。|The welding shop is in building two.|ورشة اللحام في المبنى رقم اتنين.
螺栓|Luóshuān|Bolt|مسمار ربط
螺母|Luómǔ|Nut|صامولة
扭矩|Niǔjǔ|Torque|عزم الدوران
传感器|Chuángǎnqì|Sensor|حسّاس
故障|Gùzhàng|Malfunction|عطل
维修|Wéixiū|Maintenance and repair|صيانة وإصلاح
试车|Shìchē|Vehicle testing|تجربة السيارة
出厂检验|Chūchǎng jiǎnyàn|Pre-delivery factory inspection|فحص قبل مغادرة المصنع
`,
trade:`
贸易|Màoyì|Trade|التجارة|这家公司从事中埃贸易。|The company trades between China and Egypt.|الشركة بتشتغل في التجارة بين الصين ومصر.
进口|Jìnkǒu|Import|استيراد
出口|Chūkǒu|Export|تصدير
供应商|Gōngyìngshāng|Supplier|مورّد
客户|Kèhù|Client|عميل
采购|Cǎigòu|Procurement|مشتريات
销售|Xiāoshòu|Sales|مبيعات
批发|Pīfā|Wholesale|بيع بالجملة
零售|Língshòu|Retail|بيع بالتجزئة
询价|Xúnjià|Price inquiry|استعلام عن السعر
报价单|Bàojiàdān|Quotation|عرض سعر|请发一份最新的报价单。|Please send an updated quotation.|من فضلك ابعت عرض سعر محدّث.
单价|Dānjià|Unit price|سعر الوحدة
折扣|Zhékòu|Discount|خصم
样品|Yàngpǐn|Sample|عيّنة|下单前可以先寄样品吗？|Could you send a sample before I order?|ممكن تبعتوا عيّنة قبل ما أطلب؟
起订量|Qǐdìngliàng|Minimum order quantity|الحد الأدنى للطلب||||MOQ
订单|Dìngdān|Order|طلبية|我们已经确认了订单。|We’ve confirmed the order.|أكّدنا الطلبية بالفعل.
合同|Hétong|Contract|عقد
付款方式|Fùkuǎn fāngshì|Payment method|طريقة الدفع
预付款|Yùfùkuǎn|Advance payment|دفعة مقدّمة
尾款|Wěikuǎn|Outstanding balance|المبلغ المتبقي
发票|Fāpiào|Invoice|فاتورة|请把发票发到我的邮箱。|Please email me the invoice.|ابعت الفاتورة على الإيميل لو سمحت.
汇率|Huìlǜ|Exchange rate|سعر الصرف
成本|Chéngběn|Cost|تكلفة
利润|Lìrùn|Profit|ربح
交货期|Jiāohuòqī|Delivery period|مدة التوريد
库存|Kùcún|Stock on hand|المخزون
仓库|Cāngkù|Warehouse|مخزن
包装|Bāozhuāng|Packaging|تغليف
集装箱|Jízhuāngxiāng|Shipping container|حاوية شحن
海运|Hǎiyùn|Sea freight|شحن بحري
运费|Yùnfèi|Freight charge|تكلفة الشحن|报价包括运费吗？|Does the quote include freight?|عرض السعر شامل الشحن؟
提单|Tídān|Bill of lading|بوليصة شحن
海关|Hǎiguān|Customs|الجمارك
清关|Qīngguān|Customs clearance|تخليص جمركي
`,
travel:`
导游|Dǎoyóu|Tour guide|مرشد سياحي|我是今天的中文导游。|I’m your Chinese-speaking guide today.|أنا مرشدكم السياحي الناطق بالصينية النهارده.
旅行社|Lǚxíngshè|Travel agency|شركة سياحة
旅游团|Lǚyóutuán|Tour group|فوج سياحي
游客|Yóukè|Tourist|سائح
行程|Xíngchéng|Itinerary|برنامج الرحلة|今天的行程包括参观金字塔。|Today’s itinerary includes a visit to the pyramids.|برنامج النهارده فيه زيارة للأهرامات.
景点|Jǐngdiǎn|Tourist attraction|مَعلم سياحي
门票|Ménpiào|Admission ticket|تذكرة دخول
博物馆|Bówùguǎn|Museum|متحف
金字塔|Jīnzìtǎ|Pyramid|هرم|吉萨金字塔群位于开罗附近。|The Giza pyramids are near Cairo.|أهرامات الجيزة قريبة من القاهرة.|الاهرامات pyramids 埃及
狮身人面像|Shīshēn rénmiànxiàng|Sphinx|أبو الهول
尼罗河|Níluó Hé|Nile River|نهر النيل
长城|Chángchéng|Great Wall of China|سور الصين العظيم
故宫|Gùgōng|Forbidden City|المدينة المحرّمة
纪念品|Jìniànpǐn|Souvenir|تذكار
护照|Hùzhào|Passport|جواز سفر
签证|Qiānzhèng|Visa|تأشيرة
机场|Jīchǎng|Airport|مطار
航班|Hángbān|Flight|رحلة طيران
登机牌|Dēngjīpái|Boarding pass|بطاقة صعود الطائرة
行李|Xíngli|Luggage|أمتعة
接机|Jiējī|Airport pickup|استقبال في المطار
酒店|Jiǔdiàn|Hotel|فندق
预订|Yùdìng|Reservation|حجز|我想确认一下酒店预订。|I’d like to confirm my hotel reservation.|عايز أأكّد حجز الفندق.
前台|Qiántái|Reception desk|مكتب الاستقبال
单人间|Dānrénjiān|Single room|غرفة فردية
双床间|Shuāngchuángjiān|Twin room|غرفة بسريرين منفصلين
大床房|Dàchuángfáng|Room with one large bed|غرفة بسرير كبير
办理入住|Bànlǐ rùzhù|Check in|تسجيل الوصول
退房|Tuìfáng|Check out|تسجيل المغادرة|最晚几点退房？|What’s the latest checkout time?|آخر ميعاد لتسليم الغرفة الساعة كام؟
自助早餐|Zìzhù zǎocān|Breakfast buffet|بوفيه فطار مفتوح
集合地点|Jíhé dìdiǎn|Meeting point|نقطة التجمّع|集合地点在博物馆门口。|We’ll meet at the museum entrance.|هنتقابل عند مدخل المتحف.
旅游大巴|Lǚyóu dàbā|Tour coach|أتوبيس سياحي
自由活动|Zìyóu huódòng|Free time|وقت حر
往返机票|Wǎngfǎn jīpiào|Round-trip air ticket|تذكرة طيران ذهاب وعودة
`
};
