// 题目库：10道题
const questions = [
    {
        text: "1. 在游戏里，你最喜欢站哪个位置？",
        options: [
            { text: "中路，掌控全局的法王", scores: { "王昭君": 2, "小乔": 2, "不知火舞": 2, "张良": 2 } },
            { text: "发育路，团队的物理核心", scores: { "公孙离": 2 } },
            { text: "对抗路，男人的浪漫单挑", scores: { "老夫子": 2, "夏侯惇": 2, "曜": 2 } },
            { text: "游走，全图到处跑的保镖", scores: { "大乔": 2, "孙膑": 2 } }
        ]
    },
    {
        text: "2. 你更偏爱哪种身材和长相的英雄？",
        options: [
            { text: "高颜值美女/萝莉，看着就赏心悦目", scores: { "王昭君": 2, "小乔": 2, "不知火舞": 2, "大乔": 2, "公孙离": 2 } },
            { text: "身强体壮，有安全感的前排", scores: { "夏侯惇": 2, "老夫子": 2 } },
            { text: "正太/帅哥，身法飘逸最重要", scores: { "张良": 2, "孙膑": 2, "曜": 2 } }
        ]
    },
    {
        text: "3. 遇到敌人抓你，你的第一反应是？",
        options: [
            { text: "交位移技能赶紧跑，拉扯风筝", scores: { "公孙离": 2, "不知火舞": 2, "曜": 2, "孙膑": 2 } },
            { text: "反手放个控制，谁来谁死", scores: { "王昭君": 2, "小乔": 2, "张良": 2, "夏侯惇": 2 } },
            { text: "站撸到底，谁怂谁是狗", scores: { "老夫子": 2, "夏侯惇": 1 } },
            { text: "开技能掩护队友撤退", scores: { "大乔": 2, "孙膑": 2 } }
        ]
    },
    {
        text: "4. 你最喜欢的“控制”敌人的方式？",
        options: [
            { text: "硬控！冻住/击飞/眩晕，控到死", scores: { "王昭君": 2, "小乔": 2, "夏侯惇": 2, "不知火舞": 1 } },
            { text: "压制/沉默，让他放不出技能", scores: { "大乔": 2, "孙膑": 2, "张良": 2 } },
            { text: "绑在原地，看着他绝望", scores: { "老夫子": 2 } },
            { text: "不需要控制，靠位移操作秀死他", scores: { "公孙离": 2, "曜": 2, "不知火舞": 1 } }
        ]
    },
    {
        text: "5. 你的操作水平更偏向于？",
        options: [
            { text: "手残党，哪里亮了点哪里", scores: { "小乔": 2, "王昭君": 2, "张良": 2, "夏侯惇": 1, "大乔": 1 } },
            { text: "有一定操作，喜欢用技能消耗", scores: { "孙膑": 2, "老夫子": 2, "大乔": 1 } },
            { text: "操作怪，我的字典里只有“秀”", scores: { "公孙离": 2, "曜": 2, "不知火舞": 2 } }
        ]
    },
    {
        text: "6. 如果让你在团队里当一个角色，你是？",
        options: [
            { text: "带头冲锋的队长，肉身开团", scores: { "夏侯惇": 2, "老夫子": 2 } },
            { text: "后排的输出机器，打出成吨伤害", scores: { "小乔": 2, "王昭君": 2, "公孙离": 2 } },
            { text: "切后排的刺客，取敌将首级", scores: { "不知火舞": 2, "曜": 2 } },
            { text: "团队的智囊和后勤，指挥交通", scores: { "大乔": 2, "孙膑": 2, "张良": 1 } }
        ]
    },
    {
        text: "7. 你更喜欢哪种技能机制？",
        options: [
            { text: "大范围AOE，一招清场", scores: { "王昭君": 2, "小乔": 1, "孙膑": 1 } },
            { text: "多段位移，飞来飞去", scores: { "公孙离": 2, "不知火舞": 2, "曜": 2 } },
            { text: "单点爆破，锁定就是死", scores: { "张良": 2, "老夫子": 2 } },
            { text: "护盾回血，打不死我我就恶心你", scores: { "夏侯惇": 2, "孙膑": 1, "大乔": 1 } }
        ]
    },
    {
        text: "8. 你玩游戏时的性格是？",
        options: [
            { text: "暴躁老哥，生死看淡不服就干", scores: { "老夫子": 2, "夏侯惇": 2, "曜": 1 } },
            { text: "冷静沉稳，算计好每一步", scores: { "张良": 2, "王昭君": 2, "大乔": 1 } },
            { text: "活泼跳脱，满地图带节奏", scores: { "不知火舞": 2, "孙膑": 2, "公孙离": 1 } }
        ]
    },
    {
        text: "9. 如果被对面五个人追击，你最希望发生什么？",
        options: [
            { text: "一个技能穿墙跑了，气死他们", scores: { "公孙离": 2, "曜": 2 } },
            { text: "反手冰冻/沉默五个人，队友赶来团灭", scores: { "王昭君": 2, "大乔": 1, "孙膑": 1 } },
            { text: "开大招强行捆住一个垫背的", scores: { "老夫子": 2, "张良": 2 } },
            { text: "用身板扛住伤害，掩护队友撤退", scores: { "夏侯惇": 2, "大乔": 1 } }
        ]
    },
    {
        text: "10. 选出你最看重的一点？",
        options: [
            { text: "颜值即正义，好看就行", scores: { "王昭君": 2, "小乔": 2, "大乔": 2, "公孙离": 2 } },
            { text: "能秀就行，全场焦点", scores: { "不知火舞": 2, "曜": 2 } },
            { text: "有控制就行，能恶心人就爽", scores: { "张良": 2, "孙膑": 2 } },
            { text: "能打能抗，站撸无敌", scores: { "老夫子": 2, "夏侯惇": 2 } }
        ]
    }
];

// 英雄数据库（配置了对应的图片路径）
const heroData = {
    "小乔": { desc: "爆发极高，灵活增加移速，后期一扇子教你做人。", img: "xiaoqiao.jpg" },
    "老夫子": { desc: "单挑王，大招捆住谁谁死，站撸无敌。", img: "laofuzi.jpg" },
    "不知火舞": { desc: "高爆发高机动刺客，操作上限极高，能秀翻全场。", img: "buzhihuoWu.jpg" },
    "夏侯惇": { desc: "能抗能打能控，非常全面的前排战士。", img: "xiahoudun.jpg" },
    "大乔": { desc: "自带体系的辅助，电梯流传送和沉默让敌人头疼。", img: "daqiao.jpg" },
    "张良": { desc: "最强压制工具人，只要我按大招，神仙也得罚站。", img: "zhangliang.jpg" },
    "公孙离": { desc: "射手中最秀的存在，多段位移，敌方摸不到你的衣角。", img: "gongsunli.jpg" },
    "孙膑": { desc: "拉扯之王，时光倒流加上大范围沉默，团队发动机。", img: "sunbin.jpg" },
    "曜": { desc: "花里胡哨的星辰之子，主打一个拉扯回血，刮痧师傅。", img: "yao.jpg" },
    "王昭君": { desc: "核心硬控，大范围减速与高爆发，是团队最坚实的后盾。", img: "wangzhaojun.jpg" }
};

let currentQuestion = 0;
let scores = {};
for (let hero in heroData) { scores[hero] = 0; }

// 开始游戏
function startGame() {
    document.getElementById('cover-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    showQuestion();
}

// 显示题目
function showQuestion() {
    if (currentQuestion >= questions.length) {
        showResult();
        return;
    }
    
    // 更新进度条
    const progressPercentage = (currentQuestion / questions.length) * 100;
    document.getElementById('progress-bar').style.width = progressPercentage + '%';

    const q = questions[currentQuestion];
    document.getElementById('question-text').innerText = q.text;
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt.text;
        btn.onclick = () => selectOption(opt.scores);
        optionsContainer.appendChild(btn);
    });
}

// 选择选项并计分
function selectOption(optionScores) {
    for (let hero in optionScores) {
        scores[hero] += optionScores[hero];
    }
    currentQuestion++;
    showQuestion();
}

// 显示结果
function showResult() {
    // 进度条拉满
    document.getElementById('progress-bar').style.width = '100%';
    
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    
    // 找出分数最高的英雄
    let maxScore = -1;
    let bestHero = "";
    for (let hero in scores) {
        if (scores[hero] > maxScore) {
            maxScore = scores[hero];
            bestHero = hero;
        }
    }
    
    document.getElementById('result-hero-name').innerText = bestHero;
    document.getElementById('result-desc').innerText = heroData[bestHero].desc;
    
    // 加载对应的英雄图片
    const imgElement = document.getElementById('result-image');
    imgElement.src = heroData[bestHero].img;
    // 如果图片加载失败，显示提示文字
    imgElement.onerror = function() {
        this.src = "https://via.placeholder.com/200x200/007bff/ffffff?text=" + bestHero;
    };
}
