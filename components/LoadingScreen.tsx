import React, { useEffect, useState } from 'react';

const messages = [
  "📡 正在扫描全球城市磁场...",
  "🧬 解析您的专属能量代码...",
  "✨ 寻找与您频率共振的经纬度...",
  "🏙️ 正在比对城市性格与气质...",
  "💫 连接本命城市的信号...",
  "❤️ 正在为您匹配最佳城市 CP...",
];

const LoadingScreen: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
        <div className="absolute inset-0 border-t-4 border-oriental-red rounded-full animate-spin"></div>
        <div className="absolute inset-4 border-4 border-slate-100 rounded-full"></div>
        <div className="absolute inset-4 border-b-4 border-gold rounded-full animate-spin-reverse" style={{ animationDuration: '2s' }}></div>
        <div className="absolute inset-0 flex items-center justify-center text-4xl select-none animate-pulse">
          🏙️
        </div>
      </div>
      
      <h3 className="text-2xl font-serif text-slate-800 mb-2 font-bold">
        City Matching...
      </h3>
      <p className="text-slate-500 font-medium min-h-[24px] text-center px-4 transition-all duration-500">
        {messages[msgIndex]}
      </p>
    </div>
  );
};

export default LoadingScreen;