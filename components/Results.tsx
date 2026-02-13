import React, { useState } from 'react';
import { BaziResult } from '../types';
import ElementRadarChart from './RadarChart';
import { Briefcase, Heart, Coins, Sparkles, MapPin, Navigation, TrendingUp } from 'lucide-react';

interface Props {
  result: BaziResult;
  onRestart: () => void;
}

const Results: React.FC<Props> = ({ result, onRestart }) => {
  const [activeCityIndex, setActiveCityIndex] = useState(0);

  const cities = result?.cities || [];
  if (cities.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto p-8 text-center bg-white rounded-2xl border border-red-100 mt-10 shadow-lg">
        <h3 className="text-xl text-slate-800 mb-4">⚠️ 信号中断，未找到匹配城市</h3>
        <button 
          onClick={onRestart}
          className="px-6 py-2 bg-oriental-red text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
        >
          🔄 重新连线
        </button>
      </div>
    );
  }

  const activeCity = cities[activeCityIndex] || cities[0];

  // Helper to determine keyword/element color based on Chinese characters or meaning
  const getElementStyle = (text: string) => {
    const t = text || '';
    if (t.includes('金') || t.includes('Metal') || t.includes('锐') || t.includes('白') || t.includes('锋')) {
      return 'bg-amber-50 text-amber-700 border-amber-200';
    }
    if (t.includes('木') || t.includes('Wood') || t.includes('林') || t.includes('生') || t.includes('青') || t.includes('翠') || t.includes('森')) {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (t.includes('水') || t.includes('Water') || t.includes('海') || t.includes('江') || t.includes('润') || t.includes('黑') || t.includes('蓝') || t.includes('浪')) {
      return 'bg-sky-50 text-sky-700 border-sky-200';
    }
    if (t.includes('火') || t.includes('Fire') || t.includes('热') || t.includes('红') || t.includes('炎') || t.includes('暖') || t.includes('阳')) {
      return 'bg-rose-50 text-rose-700 border-rose-200';
    }
    if (t.includes('土') || t.includes('Earth') || t.includes('山') || t.includes('稳') || t.includes('黄') || t.includes('地') || t.includes('厚')) {
      return 'bg-orange-50 text-orange-800 border-orange-200';
    }
    return 'bg-slate-50 text-slate-600 border-slate-200';
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-8 animate-fade-in pb-20">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-block px-4 py-1.5 bg-gradient-to-r from-pink-100 to-red-100 text-red-800 rounded-full text-sm font-bold mb-4 tracking-wide shadow-sm border border-red-100">
           ✨ 您的灵魂城市坐标已定位
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800 serif mb-6">
          本命城市 CP ❤️
        </h1>
        
        {/* User Element Profile Header */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm md:text-base">
          <div className="bg-white pl-4 pr-2 py-2 rounded-full border border-slate-200 shadow-sm flex items-center">
            <span className="text-slate-500 mr-3 font-medium">核心能量</span>
            <span className={`px-4 py-1 rounded-full font-bold border ${getElementStyle(result.dayMaster)}`}>
              {result.dayMaster || '未知'}
            </span>
          </div>

          <div className="bg-white pl-4 pr-2 py-2 rounded-full border border-slate-200 shadow-sm flex items-center">
            <span className="text-slate-500 mr-3 font-medium">幸运补给</span>
            <div className="flex gap-2">
              {(result.favorableElements || []).map((el, i) => (
                <span key={i} className={`px-3 py-1 rounded-full font-bold border ${getElementStyle(el)}`}>
                  {el}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: City List */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center serif">
              <Navigation className="w-5 h-5 mr-2 text-oriental-red" /> 
              契合度排名
            </h3>
            <div className="space-y-3">
              {cities.map((city, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCityIndex(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${
                    activeCityIndex === idx
                      ? 'bg-slate-800 text-white border-slate-800 shadow-lg shadow-slate-200 scale-[1.02]'
                      : 'bg-slate-50 border-slate-100 hover:bg-white hover:shadow-md text-slate-600'
                  }`}
                >
                  <div className="relative z-10">
                    <div className={`font-bold text-lg serif flex items-center ${activeCityIndex === idx ? 'text-white' : 'text-slate-800'}`}>
                      {city.cityName}
                      {idx === 0 && <span className="ml-2 text-xs bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded-full">No.1</span>}
                    </div>
                    <div className={`text-xs mt-1 ${activeCityIndex === idx ? 'text-slate-300' : 'text-slate-400'}`}>
                      {city.tier}
                    </div>
                  </div>
                  {/* Small percentage in list for reference */}
                  <div className={`text-sm font-bold relative z-10 opacity-60 ${activeCityIndex === idx ? 'text-emerald-300' : 'text-slate-400'}`}>
                    {city.matchScore}%
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Middle/Right Column: Main Content */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Hero Image Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-2 shadow-sm overflow-hidden group mb-6 relative">
            <div className="relative h-72 md:h-[420px] w-full overflow-hidden rounded-2xl bg-slate-100">
              {activeCity.imageUrl ? (
                 <img 
                 src={activeCity.imageUrl} 
                 alt={activeCity.landmarkNameCN}
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
               />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-300">
                    <MapPin className="w-12 h-12 opacity-20" />
                </div>
              )}
             
              {/* Match Score Badge on Image - Top Right - Gradient Green */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md pl-4 pr-5 py-2 rounded-full shadow-lg border border-emerald-100 flex items-center gap-3 z-10 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex flex-col items-end">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">契合度</span>
                    <span className="text-sm text-slate-400 leading-none">MATCH</span>
                </div>
                <div className="h-8 w-px bg-slate-200"></div>
                <span className="text-3xl font-black bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent tracking-tight">
                  {activeCity.matchScore}%
                </span>
              </div>

              {/* Gradient Overlay - Reduced Opacity even further */}
              <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/50 via-black/10 to-transparent p-6 md:p-8 flex flex-col justify-end">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="text-white drop-shadow-md">
                    <h2 className="text-4xl md:text-5xl font-bold serif mb-2">{activeCity.cityName}</h2>
                    <p className="text-white/95 text-sm md:text-base flex items-center font-medium">
                      <MapPin className="w-4 h-4 mr-1.5 text-emerald-300" />
                      {activeCity.landmarkNameCN} · {activeCity.tier}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 md:p-8">
               {/* Keywords with specific colors */}
               <div className="flex flex-wrap gap-2 mb-6">
                  {(activeCity.keywords || []).map(k => (
                    <span 
                      key={k} 
                      className={`px-3 py-1.5 text-xs font-bold rounded-full border ${getElementStyle(k)}`}
                    >
                      {k}
                    </span>
                  ))}
               </div>

               {/* Integrated Radar Chart Section */}
               <div className="flex flex-col md:flex-row gap-8 mb-8 items-center bg-slate-50/50 rounded-2xl p-4 md:p-6 border border-slate-100">
                 <div className="w-full md:w-1/3">
                    <h3 className="text-lg font-bold text-slate-800 mb-2 serif flex items-center">
                        <Sparkles className="w-5 h-5 mr-2 text-oriental-red" />
                        能量五行雷达
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-4 text-justify">
                        左侧雷达图展示了您的五行需求（明黄色区域）与{activeCity.cityName}的五行能量供给（绿色区域）的匹配情况。
                        <br/><br/>
                        重叠面积越大，说明这座城市的磁场越能滋养您。
                    </p>
                    <div className="flex flex-col gap-2 text-xs font-medium text-slate-600 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                        <div className="flex items-center">
                            <div className="w-4 h-4 rounded-full bg-[#FEF08A] border border-[#EAB308] mr-2"></div> 
                            <span>您的需求 (喜用神)</span>
                        </div>
                        <div className="flex items-center">
                            <div className="w-4 h-4 rounded-full bg-[#10B981] opacity-40 border border-[#10B981] mr-2"></div> 
                            <span>城市供给 (环境气场)</span>
                        </div>
                    </div>
                 </div>
                 {/* Increased Height for better containment */}
                 <div className="w-full md:w-2/3 h-[320px]">
                    <ElementRadarChart 
                        userProfile={result.userElementProfile || []} 
                        cityProfile={activeCity.cityElements || []} 
                    />
                 </div>
               </div>

               <h3 className="text-xl font-bold text-slate-800 mb-3 serif">
                 城市判词
               </h3>
               <p className="text-slate-600 text-base md:text-lg leading-relaxed text-justify border-l-4 border-slate-200 pl-4 py-1">
                  {activeCity.summary}
               </p>
            </div>
          </div>

          {/* Detailed Analysis Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <AnalysisCard 
              icon={<Briefcase className="w-5 h-5 text-blue-600" />}
              title="事业磁场"
              content={activeCity.careerAnalysis}
              color="bg-blue-50/60 border-blue-100"
              textColor="text-blue-900"
            />

            <AnalysisCard 
              icon={<Heart className="w-5 h-5 text-rose-600" />}
              title="恋爱氛围"
              content={activeCity.loveAnalysis}
              color="bg-rose-50/60 border-rose-100"
              textColor="text-rose-900"
            />

            <AnalysisCard 
              icon={<TrendingUp className="w-5 h-5 text-amber-600" />}
              title="搞钱机会"
              content={activeCity.wealthAnalysis}
              color="bg-amber-50/60 border-amber-100"
              textColor="text-amber-900"
            />

            <AnalysisCard 
              icon={<Sparkles className="w-5 h-5 text-purple-600" />}
              title="生活幸福感"
              content={activeCity.fortuneAnalysis}
              color="bg-purple-50/60 border-purple-100"
              textColor="text-purple-900"
            />

          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <button 
          onClick={onRestart}
          className="text-slate-400 hover:text-slate-800 underline decoration-slate-300 hover:decoration-slate-800 underline-offset-4 transition-all"
        >
          🔄 重新测算
        </button>
      </div>
    </div>
  );
};

const AnalysisCard: React.FC<{ icon: React.ReactNode, title: string, content: string, color: string, textColor: string }> = ({ icon, title, content, color, textColor }) => (
  <div className={`${color} border rounded-2xl p-6 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 group`}>
    <div className="flex items-center mb-4">
      <div className="p-2.5 bg-white rounded-xl mr-3 shadow-sm group-hover:scale-110 transition-transform">{icon}</div>
      <h4 className={`text-lg font-bold ${textColor} serif`}>{title}</h4>
    </div>
    <p className="text-slate-700 text-[15px] leading-7 text-justify opacity-95">
      {content || "暂无深度分析"}
    </p>
  </div>
);

export default Results;