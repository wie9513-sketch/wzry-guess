// 全局变量记录当前语言，默认 'zh' (中文)
let currentLang = 'zh';
let currentQuestionIndex = 0;
let scores = {};

// ================= 语言字典 =================
const i18n = {
    zh: {
        coverTitle: "王者本命英雄测试",
        coverDesc: "通过 10 道有趣的灵魂拷问，<br>测测你最契合哪位王者英雄？",
        startBtn: "进入测试",
        resultTitle: "你的本命英雄是",
        restartBtn: "再测一次",
        langBtn: "EN"
    },
    en: {
        coverTitle: "King of Glory Hero Quiz",
        coverDesc: "Answer 10 interesting questions,<br>find out which hero matches your soul!",
        startBtn: "Start Quiz",
        resultTitle: "Your Main Hero Is",
        restartBtn: "Try Again",
        langBtn: "中文"
    }
};

// ================= 题库与英雄数据 =================
const questions = [
    {
        zh: { text: "1. 在游戏里，你最喜欢站哪个位置？", options: ["中路，掌控全局的法王", "发育路，团队的物理核心", "对抗路，男人的浪漫单挑", "游走，全图到处跑的保镖"] },
        en: { text: "1. Which position do you prefer in the game?", options: ["Mid Lane, the Mage King", "Farm Lane, the physical core", "Solo Lane, the 1v1 romantic", "Roaming, the team's bodyguard"] },
        scores: [ { "王昭君": 2, "小乔": 2, "不知火舞": 2, "张良": 2 }, { "公孙离": 2 }, { "老夫子": 2, "夏侯惇": 2, "曜": 2 }, { "大乔": 2, "孙膑": 2 } ]
    },
    {
        zh: { text: "2. 你更偏爱哪种身材和长相的英雄？", options: ["高颜值美女/萝莉，看着就赏心悦目", "身强体壮，有安全感的前排", "正太/帅哥，身法飘逸最重要"] },
        en: { text: "2. Which type of hero appearance do you prefer?", options: ["Beautiful girls/Lolis, pleasing to the eye", "Strong and muscular, a safe frontline", "Handsome boys, mobility is the key"] },
        scores: [ { "王昭君": 2, "小乔": 2, "不知火舞": 2, "大乔": 2, "公孙离": 2 }, { "夏侯惇": 2, "老夫子": 2 }, { "张良": 2, "孙膑": 2, "曜": 2 } ]
    },
    {
        zh: { text: "3. 遇到敌人抓你，你的第一反应是？", options: ["交位移技能赶紧跑，拉扯风筝", "反手放个控制，谁来谁死", "站撸到底，谁怂谁是狗", "开技能掩护队友撤退"] },
        en: { text: "3. What is your first reaction when ganked?", options: ["Use dash to escape and kite", "Counter with crowd control and fight back", "Stand and fight, no retreat", "Use skills to cover teammates' escape"] },
        scores: [ { "公孙离": 2, "不知火舞": 2, "曜": 2, "孙膑": 2 }, { "王昭君": 2, "小乔": 2, "张良": 2, "夏侯惇": 2 }, { "老夫子": 2, "夏侯惇": 1 }, { "大乔": 2, "孙膑": 2 } ]
    },
    {
        zh: { text: "4. 你最喜欢的“控制”敌人的方式？", options: ["硬控！冻住/击飞/眩晕，控到死", "压制/沉默，让他放不出技能", "绑在原地，看着他绝望", "不需要控制，靠位移操作秀死他"] },
        en: { text: "4. What's your favorite way to control enemies?", options: ["Hard CC! Freeze/Knock up, lock them down", "Suppress/Silence, make them skill-less", "Bind them in place, watch them despair", "No CC needed, outplay them with dashes"] },
        scores: [ { "王昭君": 2, "小乔": 2, "夏侯惇": 2, "不知火舞": 1 }, { "大乔": 2, "孙膑": 2, "张良": 2 }, { "老夫子": 2 }, { "公孙离": 2, "曜": 2, "不知火舞": 1 } ]
    },
    {
        zh: { text: "5. 你的操作水平更偏向于？", options: ["手残党，哪里亮了点哪里", "有一定操作，喜欢用技能消耗", "操作怪，我的字典里只有“秀”"] },
        en: { text: "5. How would you describe your mechanical skills?", options: ["Casual, press whatever is glowing", "Decent, prefer poking with skills", "Sweaty, my only goal is to outplay"] },
        scores: [ { "小乔": 2, "王昭君": 2, "张良": 2, "夏侯惇": 1, "大乔": 1 }, { "孙膑": 2, "老夫子": 2, "大乔": 1 }, { "公孙离": 2, "曜": 2, "不知火舞": 2 } ]
    },
    {
        zh: { text: "6. 如果让你在团队里当一个角色，你是？", options: ["带头冲锋的队长，肉身开团", "后排的输出机器，打出成吨伤害", "切后排的刺客，取敌将首级", "团队的智囊和后勤，指挥交通"] },
        en: { text: "6. If you play a role in a team, who are you?", options: ["The vanguard, initiating with my body", "The backline DPS, dealing tons of damage", "The assassin, taking the enemy's head", "The brain/support, directing the traffic"] },
        scores: [ { "夏侯惇": 2, "老夫子": 2 }, { "小乔": 2, "王昭君": 2, "公孙离": 2 }, { "不知火舞": 2, "曜": 2 }, { "大乔": 2, "孙膑": 2, "张良": 1 } ]
    },
    {
        zh: { text: "7. 你更喜欢哪种技能机制？", options: ["大范围AOE，一招清场", "多段位移，飞来飞去", "单点爆破，锁定就是死", "护盾回血，打不死我我就恶心你"] },
        en: { text: "7. Which skill mechanic do you prefer?", options: ["AoE damage, clear the field in one go", "Multiple dashes, fly around", "Single-target burst, locked means dead", "Shields and heals, unkillable and annoying"] },
        scores: [ { "王昭君": 2, "小乔": 1, "孙膑": 1 }, { "公孙离": 2, "不知火舞": 2, "曜": 2 }, { "张良": 2, "老夫子": 2 }, { "夏侯惇": 2, "孙膑": 1, "大乔": 1 } ]
    },
    {
        zh: { text: "8. 你玩游戏时的性格是？", options: ["暴躁老哥，生死看淡不服就干", "冷静沉稳，算计好每一步", "活泼跳脱，满地图带节奏"] },
        en: { text: "8. What's your gaming personality?", options: ["Aggressive, fight first talk later", "Calm and calculated, plan every step", "Energetic, set the pace across the map"] },
        scores: [ { "老夫子": 2, "夏侯惇": 2, "曜": 1 }, { "张良": 2, "王昭君": 2, "大乔": 1 }, { "不知火舞": 2, "孙膑": 2, "公孙离": 1 } ]
    },
    {
        zh: { text: "9. 如果被对面五个人追击，你最希望发生什么？", options: ["一个技能穿墙跑了，气死他们", "反手冰冻/沉默五个人，队友赶来团灭", "开大招强行捆住一个垫背的", "用身板扛住伤害，掩护队友撤退"] },
        en: { text: "9. Chased by 5 enemies, what's your wish?", options: ["Dash over a wall and escape, troll them", "Counter CC all 5, let teammates wipe them", "Ult someone to drag them down with me", "Tank the damage, cover teammates' retreat"] },
        scores: [ { "公孙离": 2, "曜": 2 }, { "王昭君": 2, "大乔": 1, "孙膑": 1 }, { "老夫子": 2, "张良": 2 }, { "夏侯惇": 2, "大乔": 1 } ]
    },
    {
        zh: { text: "10. 选出你最看重的一点？", options: ["颜值即正义，好看就行", "能秀就行，全场焦点", "有控制就行，能恶心人就爽", "能打能抗，站撸无敌"] },
        en: { text: "10. What do you value most in a hero?", options: ["Appearance is justice, just be pretty", "Outplay potential, be the center of attention", "Crowd control, being annoying is fun", "Fight and tank, unbeatable in a standoff"] },
        scores: [ { "王昭君": 2, "小乔": 2, "大乔": 2, "公孙离": 2 }, { "不知火舞": 2, "曜": 2 }, { "张良": 2, "孙膑": 2 }, { "老夫子": 2, "夏侯惇": 2 } ]
    }
];

// 英雄数据（双语 + 图片）
const heroData = {
    "小乔": { zh: "爆发极高，灵活增加移速，后期一扇子教你做人。", en: "Extreme burst, mobility boost, late-game fan will teach them a lesson.", img: "xiaoqiao.jpg" },
    "老夫子": { zh: "单挑王，大招捆住谁谁死，站撸无敌。", en: "King of 1v1, ultimate binds who dies. Unbeatable in standoffs.", img: "laofuzi.jpg" },
    "不知火舞": { zh: "高爆发高机动刺客，操作上限极高，能秀翻全场。", en: "High burst mobile assassin, extremely high skill ceiling, can outplay anyone.", img: "buzhihuoWu.jpg" },
    "夏侯惇": { zh: "能抗能打能控，非常全面的前排战士。", en: "Tanky, damaging, and controlling. A very well-rounded frontline warrior.", img: "xiahoudun.jpg" },
    "大乔": { zh: "自带体系的辅助，电梯流传送和沉默让敌人头疼。", en: "System-defining support, elevator teleport and silence annoy enemies.", img: "daqiao.jpg" },
    "张良": { zh: "最强压制工具人，只要我按大招，神仙也得罚站。", en: "Strongest suppress tool, if I ult, even gods must stand still.", img: "zhangliang.jpg" },
    "公孙离": { zh: "射手中最秀的存在，多段位移，敌方摸不到你的衣角。", en: "The flashiest marksman, multiple dashes, enemies can't touch you.", img: "gongsunli.jpg" },
    "孙膑": { zh: "拉扯之王，时光倒流加上大范围沉默，团队发动机。", en: "King of kiting, time travel and AoE silence, the team's engine.", img: "sunbin.jpg" },
    "曜": { zh: "花里胡哨的星辰之子，主打一个拉扯回血，刮痧师傅。", en: "Flashy child of the stars, focuses on kiting and healing, the scratch master.", img: "yao.jpg" },
    "王昭君": { zh: "核心硬控，大范围减速与高爆发，是团队最坚实的后盾。", en: "Core hard CC, AoE slow and high burst, the team's solid backbone.", img: "wangzhaojun.jpg" }
};

// ================= 逻辑与渲染 =================

// 语言切换功能
function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    document.documentElement.lang = currentLang; // 更新 HTML lang 属性
    updateUILanguage();
}

// 更新页面上的静态文本
function updateUILanguage() {
    const t = i18n[currentLang];
    document.getElementById('lang-toggle').innerText = t.langBtn;
    document.getElementById('cover-title').innerHTML = t.coverTitle;
    document.getElementById('cover-desc').innerHTML = t.coverDesc;
    document.getElementById('start-btn').innerText = t.startBtn;
    document.getElementById('result-title').innerText = t.resultTitle;
    document.getElementById('restart-btn').innerText = t.restartBtn;

    // 如果正在答题，重新渲染当前题目
    if (!document.getElementById('quiz-screen').classList.contains('hidden')) {
        renderQuestion();
    }
    // 如果正在看结果，重新渲染结果
    if (!document.getElementById('result-screen').classList.contains('hidden')) {
        renderResult();
    }
}

// 初始化分数
for (let hero in heroData) { scores[hero] = 0; }

// 开始游戏
function startGame() {
    document.getElementById('cover-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    currentQuestionIndex = 0;
    scores = {}; for (let hero in heroData) { scores[hero] = 0; } // 重置分数
    renderQuestion();
}

// 渲染题目
function renderQuestion() {
    if (currentQuestionIndex >= questions.length) {
        renderResult();
        return;
    }

    // 更新进度条
    const progressPercentage = (currentQuestionIndex / questions.length) * 100;
    document.getElementById('progress-bar').style.width = progressPercentage + '%';

    // 提取当前语言的题目数据
    const qData = questions[currentQuestionIndex][currentLang];
    document.getElementById('question-text').innerText = qData.text;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    qData.options.forEach((optText, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = optText;
        // 绑定点击事件，传入选中的索引
        btn.onclick = () => selectOption(index);
        optionsContainer.appendChild(btn);
    });
}

// 选择选项
function selectOption(optionIndex) {
    // 根据当前题的索引和选项索引，获取加分数据
    const optionScores = questions[currentQuestionIndex].scores[optionIndex];
    for (let hero in optionScores) {
        scores[hero] += optionScores[hero];
    }
    currentQuestionIndex++;
    renderQuestion();
}

// 渲染结果
function renderResult() {
    document.getElementById('progress-bar').style.width = '100%';
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    
    // 找最高分
    let maxScore = -1;
    let bestHero = "";
    for (let hero in scores) {
        if (scores[hero] > maxScore) {
            maxScore = scores[hero];
            bestHero = hero;
        }
    }
    
    // 渲染对应语言的文字和图片
    document.getElementById('result-hero-name').innerText = bestHero;
    document.getElementById('result-desc').innerText = heroData[bestHero][currentLang];
    
    const imgElement = document.getElementById('result-image');
    imgElement.src = heroData[bestHero].img;
    imgElement.onerror = function() {
        this.src = "https://via.placeholder.com/200x200/007bff/ffffff?text=" + bestHero;
    };
}

// 页面加载完后，初始化一下语言（处理默认状态）
window.onload = updateUILanguage;
