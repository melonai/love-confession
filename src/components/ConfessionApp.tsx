import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 定义页面类型，用于控制当前显示的页面
type PageType = 'greeting' | 'name' | 'memory' | 'feeling' | 'confession' | 'celebration' | 'final';

// 定义用户答案的接口
interface UserAnswers {
  name: string;
  memory: string;
}

// 背景爱心组件
const BackgroundHearts = () => {
  const heartGroups = [
    // 第一组：左上角
    { x: '10%', y: '10%', hearts: ['❤️', '💖', '💕'] },
    // 第二组：右上角
    { x: '80%', y: '20%', hearts: ['💖', '💕', '❤️'] },
    // 第三组：左下角
    { x: '20%', y: '70%', hearts: ['💕', '❤️', '💖'] },
    // 第四组：右下角
    { x: '70%', y: '80%', hearts: ['❤️', '💕', '💖'] },
    // 第五组：中间
    { x: '50%', y: '40%', hearts: ['💖', '❤️', '💕'] }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none">
      {heartGroups.map((group, groupIndex) => (
        <div key={groupIndex} className="absolute" style={{ left: group.x, top: group.y }}>
          {group.hearts.map((heart, index) => (
            <div
              key={index}
              className="absolute text-pink-400/40"
              style={{
                left: `${(index - 1) * 30}px`,
                animation: `floatHeart ${7 + index}s ease-in-out infinite`,
                animationDelay: `${index * 0.5}s`,
                fontSize: `${2 + index * 0.5}rem`
              }}
            >
              {heart}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

// 3D粒子爱心生成函数
const create3DParticleHeart = () => {
  const container = document.createElement('div');
  container.className = 'particle-heart-container';
  document.body.appendChild(container);

  // 创建多个粒子形成心形
  const particleCount = 50;
  const radius = 150;
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.innerHTML = ['❤️', '💖', '💕'][Math.floor(Math.random() * 3)];
    particle.className = 'particle-heart';
    
    // 计算心形曲线上的位置
    const angle = (i / particleCount) * Math.PI * 2;
    const heartX = centerX + radius * Math.cos(angle);
    const heartY = centerY + radius * Math.sin(angle) * Math.sin(angle);
    
    particle.style.left = `${heartX}px`;
    particle.style.top = `${heartY}px`;
    particle.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
    particle.style.setProperty('--ty', `${(Math.random() - 0.5) * 200}px`);
    particle.style.setProperty('--tz', `${(Math.random() - 0.5) * 200}px`);
    
    container.appendChild(particle);
  }

  setTimeout(() => container.remove(), 4000);
};

// 3D心形页面组件
const HeartPage: React.FC<{ onBackToHome: () => void }> = ({ onBackToHome }) => {
  useEffect(() => {
    const interval = setInterval(() => {
      create3DParticleHeart();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300">
      <BackgroundHearts />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-pink-600 mb-8 text-center">
          我也喜欢你小瑞瑞，而且是非常的喜欢💕
        </h1>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          onClick={onBackToHome}
          className="mt-8 py-3 px-8 bg-pink-500 text-white rounded-2xl text-lg font-semibold hover:bg-pink-600 transition-colors duration-300 transform hover:scale-105"
        >
          返回首页 🏠
        </motion.button>
      </div>
    </div>
  );
};

/**
 * 表白应用主组件
 * 这是整个表白流程的核心组件，管理所有页面的切换和状态
 */
const ConfessionApp: React.FC = () => {
  // 当前页面状态，初始为问候页面
  const [currentPage, setCurrentPage] = useState<PageType>('greeting');
  
  // 存储用户的答案
  const [answers, setAnswers] = useState<UserAnswers>({
    name: '',
    memory: ''
  });

  // 正确答案配置
  const correctAnswers = {
    name: '吴开猛',
    memory: '9月8日'
  };

  /**
   * 处理问候页面的选择
   */
  const handleGreetingChoice = (choice: 'good' | 'bad') => {
    if (choice === 'good') {
      setCurrentPage('name');
    } else {
      alert('为什么不好我希望你好好的');
    }
  };

  /**
   * 处理姓名输入的确认
   */
  const handleNameSubmit = (inputValue: string) => {
    if (inputValue.trim() === correctAnswers.name) {
      setAnswers(prev => ({ ...prev, name: inputValue }));
      setCurrentPage('memory');
    } else {
      alert('答案不正确，请再想想~');
    }
  };

  /**
   * 处理回忆日期输入的确认
   */
  const handleMemorySubmit = (inputValue: string) => {
    if (inputValue.trim() === correctAnswers.memory) {
      setAnswers(prev => ({ ...prev, memory: inputValue }));
      setCurrentPage('feeling');
    } else {
      alert('答案不正确，请再想想我们的美好回忆~');
    }
  };

  /**
   * 处理情感确认的选择
   */
  const handleFeelingChoice = (choice: 'like' | 'dislike') => {
    if (choice === 'like') {
      setCurrentPage('confession');
    } else {
      setCurrentPage('sad');
    }
  };

  /**
   * 处理最终表白确认
   */
  const handleConfessionSubmit = (inputValue: string) => {
    if (inputValue.trim() === '愿意') {
      setCurrentPage('celebration');
    } else {
      alert('请输入"愿意"两个字~');
    }
  };

  /**
   * 返回上一页的通用函数
   */
  const goBack = () => {
    switch (currentPage) {
      case 'name':
        setCurrentPage('greeting');
        break;
      case 'memory':
        setCurrentPage('name');
        break;
      case 'feeling':
        setCurrentPage('memory');
        break;
      case 'confession':
        setCurrentPage('feeling');
        break;
      default:
        break;
    }
  };

  // 如果是最终页面，显示3D心形
  if (currentPage === 'final') {
    return <HeartPage onBackToHome={() => setCurrentPage('greeting')} />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* 动态粉色背景层 */}
      <div className="fixed inset-0">
        {/* 第一层：基础渐变背景 */}
        <div className="fixed inset-0 w-screen h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300 animate-[colorShift_8s_ease-in-out_infinite]"></div>
        
        {/* 第二层：移动的渐变背景 */}
        <div className="fixed inset-0 w-screen h-screen bg-gradient-to-tr from-pink-200/70 via-pink-300/50 to-pink-400/60 animate-[moveBackground_12s_linear_infinite]"></div>
        
        {/* 第三层：旋转的渐变背景 */}
        <div className="fixed inset-0 w-screen h-screen bg-gradient-to-bl from-pink-300/40 via-pink-400/30 to-pink-500/40 animate-[rotateBackground_15s_linear_infinite]"></div>
        
        {/* 第四层：波浪效果 */}
        <div className="fixed inset-0 w-screen h-screen bg-gradient-to-r from-pink-200/30 via-pink-300/40 to-pink-200/30 animate-[waveBackground_10s_ease-in-out_infinite]"></div>

        {/* 背景爱心 */}
        <BackgroundHearts />
      </div>
      
      <div className="max-w-md w-full relative z-10">
        <AnimatePresence mode="wait">
          {/* 问候页面 */}
          {currentPage === 'greeting' && (
            <GreetingPage
              key="greeting"
              onChoice={handleGreetingChoice}
              variants={pageVariants}
            />
          )}

          {/* 姓名确认页面 */}
          {currentPage === 'name' && (
            <NamePage
              key="name"
              onSubmit={handleNameSubmit}
              onBack={goBack}
              variants={pageVariants}
            />
          )}

          {/* 回忆确认页面 */}
          {currentPage === 'memory' && (
            <MemoryPage
              key="memory"
              onSubmit={handleMemorySubmit}
              onBack={goBack}
              variants={pageVariants}
            />
          )}

          {/* 情感确认页面 */}
          {currentPage === 'feeling' && (
            <FeelingPage
              key="feeling"
              onChoice={handleFeelingChoice}
              variants={pageVariants}
            />
          )}

          {/* 表白确认页面 */}
          {currentPage === 'confession' && (
            <ConfessionPage
              key="confession"
              onSubmit={handleConfessionSubmit}
              onBack={goBack}
              variants={pageVariants}
            />
          )}

          {/* 庆祝页面 */}
          {currentPage === 'celebration' && (
            <CelebrationPage
              key="celebration"
              variants={pageVariants}
              onShowHeart={() => setCurrentPage('final')}
              onBackToHome={() => setCurrentPage('greeting')}
            />
          )}

          {/* 伤心页面 */}
          {currentPage === 'sad' && (
            <SadPage
              key="sad"
              onBack={() => setCurrentPage('feeling')}
              variants={pageVariants}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// 页面切换动画配置
const pageVariants = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -50 }
};

/**
 * 问候页面组件
 */
const GreetingPage: React.FC<{
  onChoice: (choice: 'good' | 'bad') => void;
  variants: any;
}> = ({ onChoice, variants }) => (
  <motion.div
    variants={variants}
    initial="initial"
    animate="animate"
    exit="exit"
    className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col justify-center items-center"
  >
    <motion.h1
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.2, type: "spring" }}
      className="text-3xl font-bold text-pink-600 mb-8 text-center"
    >
      你好小瑞瑞我的宝贝
    </motion.h1>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="flex gap-3 justify-center max-w-xs"
    >
      <button
        onClick={() => onChoice('bad')}
        className="px-6 py-4 bg-gray-300 text-gray-700 rounded-2xl text-lg font-semibold hover:bg-gray-400 transition-colors duration-300"
      >
        不好 😔
      </button>
      <button
        onClick={() => onChoice('good')}
        className="px-6 py-4 bg-pink-500 text-white rounded-2xl text-lg font-semibold hover:bg-pink-600 transition-colors duration-300 transform hover:scale-105"
      >
        好 💕
      </button>
    </motion.div>
  </motion.div>
);

/**
 * 姓名确认页面组件
 */
const NamePage: React.FC<{
  onSubmit: (value: string) => void;
  onBack: () => void;
  variants: any;
}> = ({ onSubmit, onBack, variants }) => {
  const [inputValue, setInputValue] = useState('');

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col justify-center items-center"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-pink-600 mb-8 text-center"
      >
        你知道我叫什么吗？
      </motion.h1>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-6 w-full"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="请输入我的名字..."
          className="w-full py-4 px-6 border-2 border-pink-200 rounded-2xl text-lg focus:border-pink-500 focus:outline-none text-center"
        />
        
        <div className="flex gap-3 justify-center max-w-xs mx-auto">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 text-gray-600 rounded-2xl text-lg hover:bg-gray-300 transition-colors duration-300"
          >
            上一页
          </button>
          <button
            onClick={() => onSubmit(inputValue)}
            className="px-6 py-3 bg-pink-500 text-white rounded-2xl text-lg hover:bg-pink-600 transition-colors duration-300"
          >
            确认
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * 回忆确认页面组件
 */
const MemoryPage: React.FC<{
  onSubmit: (value: string) => void;
  onBack: () => void;
  variants: any;
}> = ({ onSubmit, onBack, variants }) => {
  const [inputValue, setInputValue] = useState('');

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col justify-center items-center"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-pink-600 mb-8 text-center"
      >
        你还记得我们是什么时候开始的吗？
      </motion.h1>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-6 w-full"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="请输入日期..."
          className="w-full py-4 px-6 border-2 border-pink-200 rounded-2xl text-lg focus:border-pink-500 focus:outline-none text-center"
        />
        
        <div className="flex gap-3 justify-center max-w-xs mx-auto">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 text-gray-600 rounded-2xl text-lg hover:bg-gray-300 transition-colors duration-300"
          >
            上一页
          </button>
          <button
            onClick={() => onSubmit(inputValue)}
            className="px-6 py-3 bg-pink-500 text-white rounded-2xl text-lg hover:bg-pink-600 transition-colors duration-300"
          >
            确认
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * 情感确认页面组件
 */
const FeelingPage: React.FC<{
  onChoice: (choice: 'like' | 'dislike') => void;
  variants: any;
}> = ({ onChoice, variants }) => (
  <motion.div
    variants={variants}
    initial="initial"
    animate="animate"
    exit="exit"
    className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col justify-center items-center"
  >
    <motion.h1
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.2, type: "spring" }}
      className="text-2xl font-bold text-pink-600 mb-8 text-center"
    >
      你喜欢小吴吴吗小瑞瑞？
    </motion.h1>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="flex gap-3 justify-center max-w-xs"
    >
      <button
        onClick={() => onChoice('dislike')}
        className="px-6 py-4 bg-gray-300 text-gray-700 rounded-2xl text-lg font-semibold hover:bg-gray-400 transition-colors duration-300"
      >
        不喜欢 💔
      </button>
      <button
        onClick={() => onChoice('like')}
        className="px-6 py-4 bg-pink-500 text-white rounded-2xl text-lg font-semibold hover:bg-pink-600 transition-colors duration-300 transform hover:scale-105"
      >
        喜欢 💕
      </button>
    </motion.div>
  </motion.div>
);

/**
 * 表白确认页面组件
 */
const ConfessionPage: React.FC<{
  onSubmit: (value: string) => void;
  onBack: () => void;
  variants: any;
}> = ({ onSubmit, onBack, variants }) => {
  const [inputValue, setInputValue] = useState('');

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col justify-center items-center"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-pink-600 mb-8 text-center"
      >
        小瑞瑞你愿意做小吴吴的女朋友吗？
      </motion.h1>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-6 w-full"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="请输入你的回答..."
          className="w-full py-4 px-6 border-2 border-pink-200 rounded-2xl text-lg focus:border-pink-500 focus:outline-none text-center"
        />
        
        <div className="flex gap-3 justify-center max-w-xs mx-auto">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 text-gray-600 rounded-2xl text-lg hover:bg-gray-300 transition-colors duration-300"
          >
            上一页
          </button>
          <button
            onClick={() => onSubmit(inputValue)}
            className="px-6 py-3 bg-pink-500 text-white rounded-2xl text-lg hover:bg-pink-600 transition-colors duration-300"
          >
            确认
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * 庆祝页面组件
 */
const CelebrationPage: React.FC<{
  variants: any;
  onShowHeart: () => void;
  onBackToHome: () => void;
}> = ({ variants, onShowHeart, onBackToHome }) => (
  <motion.div
    variants={variants}
    initial="initial"
    animate="animate"
    exit="exit"
    className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col justify-center items-center"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.2, type: "spring" }}
      className="text-center"
    >
      <div className="text-6xl mb-6">🎉</div>
      <h1 className="text-3xl font-bold text-pink-600 mb-4">
        太好了！
      </h1>
      <p className="text-xl text-gray-700 mb-6">
        谢谢你愿意做我的女朋友！
      </p>
      <div className="text-4xl mb-6">💕💖💕</div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        onClick={onShowHeart}
        className="py-3 px-8 bg-pink-500 text-white rounded-2xl text-lg font-semibold hover:bg-pink-600 transition-colors duration-300 transform hover:scale-105"
      >
        请点击它 💝
      </motion.button>
    </motion.div>
  </motion.div>
);

/**
 * 伤心页面组件
 */
const SadPage: React.FC<{
  onBack: () => void;
  variants: any;
}> = ({ onBack, variants }) => (
  <motion.div
    variants={variants}
    initial="initial"
    animate="animate"
    exit="exit"
    className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col justify-center items-center"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.2, type: "spring" }}
      className="text-center"
    >
      <div className="text-6xl mb-6">😭</div>
      <h1 className="text-2xl font-bold text-gray-600 mb-4">
        为什么要选这个，啊我哭了
      </h1>
      <button
        onClick={onBack}
        className="mt-6 py-3 px-8 bg-pink-500 text-white rounded-2xl text-lg hover:bg-pink-600 transition-colors duration-300"
      >
        重新选择
      </button>
    </motion.div>
  </motion.div>
);

export default ConfessionApp;