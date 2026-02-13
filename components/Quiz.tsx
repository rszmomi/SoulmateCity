import React, { useState } from 'react';
import { QuizAnswers } from '../types';
import { Check, Sparkles } from 'lucide-react';

interface Props {
  onComplete: (answers: QuizAnswers) => void;
}

const questions = [
  {
    key: 'preferredSeason',
    label: "🌸 您最向往哪种生活氛围？",
    options: [
      { value: 'Spring', text: '🌱 万物复苏，微风拂面的清晨' },
      { value: 'Summer', text: '☀️ 阳光热烈，尽情挥洒汗水的午后' },
      { value: 'Autumn', text: '🍂 天高云淡，漫步金黄落叶的傍晚' },
      { value: 'Winter', text: '❄️ 围炉煮茶，窗外雪落无声的静谧冬夜' },
    ]
  },
  {
    key: 'colorPreference',
    label: "🎨 哪种色调让您感到最舒适治愈？",
    options: [
      { value: 'Green/Teal', text: '🍃 充满生机与氧气的森系绿意' },
      { value: 'Red/Purple', text: '🔥 热情张扬、温暖浓郁的红紫霓虹' },
      { value: 'Brown/Yellow', text: '🍞 温暖踏实、大地色系的米咖质感' },
      { value: 'White/Gold', text: '🪙 极简高级、干净利落的黑白金银' },
      { value: 'Blue/Black', text: '🌊 深邃流动、宁静致远的海洋湛蓝' },
    ]
  },
  {
    key: 'environment',
    label: "🏡 理想的度假休憩地是哪里？",
    options: [
      { value: 'Forests', text: '🌲 负氧离子爆棚的山间民宿' },
      { value: 'Beach', text: '🏖️ 海风微咸、波光粼粼的阳光沙滩' },
      { value: 'City', text: '🏙️ 灯火辉煌、车水马龙的繁华市中心' },
      { value: 'Desert', text: '🏜️ 壮丽辽阔、苍茫野性的西北戈壁' },
    ]
  },
  {
    key: 'energyLevel',
    label: "⚡ 您感觉自己什么时候状态最佳（高光时刻）？",
    options: [
      { value: 'Morning', text: '🌅 被清晨第一缕阳光唤醒时，充满希望' },
      { value: 'Noon', text: '🕛 忙碌充实的正午，效率与行动力爆棚' },
      { value: 'Sunset', text: '🌆 夕阳西下，享受微醺与放松的黄昏' },
      { value: 'Midnight', text: '🌙 万籁俱寂的深夜，灵感如泉涌现' },
    ]
  },
  {
    key: 'socialStyle',
    label: "💬 在社交场合中，您的角色通常是？",
    options: [
      { value: 'Leader', text: '🦁 掌控全场的话题引领者' },
      { value: 'Observer', text: '🦉 敏锐温和的倾听观察者' },
      { value: 'Connector', text: '🐝 穿针引线的活跃组局者' },
      { value: 'Loner', text: '🐱 若即若离的独立思考者' },
    ]
  },
  {
    key: 'musicTaste',
    label: "🎵 耳机里循环最多的音乐类型？",
    options: [
      { value: 'Pop/Dance', text: '🥁 节奏感强烈的流行/舞曲' },
      { value: 'Folk/Acoustic', text: '🎸 温暖质朴的民谣/原声' },
      { value: 'Classical/Jazz', text: '🎹 优雅复杂的古典/爵士' },
      { value: 'Rock/Metal', text: '🎸 充满爆发力的摇滚/金属' },
    ]
  },
  {
    key: 'workStyle',
    label: "💻 您更倾向于哪种工作模式？",
    options: [
      { value: 'Structured', text: '📐 规则清晰、按部就班的秩序感' },
      { value: 'Creative', text: '🎨 自由灵活、天马行空的创造力' },
      { value: 'Collaborative', text: '🤝 团队协作、头脑风暴的互动感' },
      { value: 'Independent', text: '🧘 独自钻研、深度专注的沉浸感' },
    ]
  },
  {
    key: 'food',
    label: "🍲 哪种口味最能安抚您的灵魂？",
    options: [
      { value: 'Spicy', text: '🌶️ 酣畅淋漓的麻辣鲜香' },
      { value: 'Sweet', text: '🍰 甜蜜细腻的甜品糕点' },
      { value: 'Salty/Savory', text: '🥩 浓油赤酱的咸鲜肉食' },
      { value: 'Light/Fresh', text: '🥗 原汁原味的清淡鲜蔬' },
    ]
  },
  {
    key: 'weekend',
    label: "🎈 完美的周末如何度过？",
    options: [
      { value: 'Adventure', text: '🧗 探索未知、户外徒步的冒险' },
      { value: 'Home', text: '🛌 宅家追剧、彻底躺平的充电' },
      { value: 'Social', text: '🥂 朋友聚会、探店打卡的狂欢' },
      { value: 'Learning', text: '📚 逛展看书、自我提升的静修' },
    ]
  },
  {
    key: 'movie',
    label: "🎬 周五晚上，您会选择看什么电影？",
    options: [
      { value: 'SciFi', text: '👽 脑洞大开、未来感的科幻片' },
      { value: 'Romance', text: '❤️ 细腻感人、治愈系的爱情片' },
      { value: 'Action', text: '🏎️ 紧张刺激、肾上腺素的动作片' },
      { value: 'Documentary', text: '🌍 真实客观、涨知识的纪录片' },
    ]
  },
  {
    key: 'spending',
    label: "💳 面对心仪已久的昂贵物品，您通常会？",
    options: [
      { value: 'Impulse', text: '💸 喜欢就买，千金难买我乐意' },
      { value: 'Research', text: '🔍 货比三家，研究测评后再买' },
      { value: 'Save', text: '💰 攒够预算，作为奖励送给自己' },
      { value: 'Skip', text: '🙅 即使喜欢，也会考虑实用性放弃' },
    ]
  },
  {
    key: 'friendship',
    label: "🤝 什么样的朋友最吸引您？",
    options: [
      { value: 'Loyal', text: '🛡️ 忠诚可靠，关键时刻能抗事的' },
      { value: 'Fun', text: '🎉 幽默风趣，能带来快乐情绪的' },
      { value: 'Smart', text: '💡 见多识广，能提供新知启发的' },
      { value: 'Empathetic', text: '💗 温柔细腻，能提供情绪价值的' },
    ]
  }
];

const Quiz: React.FC<Props> = ({ onComplete }) => {
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [currentStep, setCurrentStep] = useState(0);

  const handleSelect = (value: string) => {
    const questionKey = questions[currentStep].key;
    const newAnswers = { ...answers, [questionKey]: value };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 250);
    } else {
      onComplete(newAnswers as QuizAnswers);
    }
  };

  const currentQ = questions[currentStep];

  return (
    <div className="max-w-xl w-full mx-auto p-4 min-h-[600px] flex flex-col justify-center">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-white shadow-md rounded-full mb-4">
           <Sparkles className="w-6 h-6 text-oriental-red" />
        </div>
        <h2 className="text-2xl font-bold serif text-slate-800 mb-2">能量校准 🧘</h2>
        <p className="text-slate-500 text-sm">第 {currentStep + 1} 题 / 共 {questions.length} 题</p>
        
        <div className="w-full bg-slate-200 h-2 mt-6 rounded-full overflow-hidden">
          <div 
            className="bg-oriental-red h-full transition-all duration-300 ease-out"
            style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 animate-fade-in">
        <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-6">{currentQ.label}</h3>
        
        <div className="grid grid-cols-1 gap-3">
          {currentQ.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={`
                group flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-200
                ${answers[currentQ.key as keyof QuizAnswers] === opt.value
                  ? 'bg-red-50 border-red-200 text-red-900 shadow-inner'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 shadow-sm'
                }
              `}
            >
              <span className="font-medium text-sm md:text-base">{opt.text}</span>
              {answers[currentQ.key as keyof QuizAnswers] === opt.value && (
                <Check className="w-5 h-5 text-oriental-red animate-in zoom-in" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Quiz;