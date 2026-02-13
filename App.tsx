import React, { useState } from 'react';
import DateInput from './components/DateInput';
import Quiz from './components/Quiz';
import Results from './components/Results';
import LoadingScreen from './components/LoadingScreen';
import { UserInput, QuizAnswers, BaziResult } from './types';
import { analyzeDestiny, generateCityImages } from './services/geminiService';

type Step = 'input' | 'quiz' | 'analyzing' | 'generating_images' | 'results' | 'error';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('input');
  const [inputData, setInputData] = useState<UserInput | null>(null);
  const [quizData, setQuizData] = useState<QuizAnswers | null>(null);
  const [result, setResult] = useState<BaziResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleInputNext = (data: UserInput) => {
    setInputData(data);
    setStep('quiz');
  };

  const handleQuizComplete = async (answers: QuizAnswers) => {
    setQuizData(answers);
    setStep('analyzing');
    
    if (inputData) {
      try {
        // Step 1: Text Analysis
        const analysis = await analyzeDestiny(inputData, answers);
        
        // Step 2: Image Generation (Update state to show we are generating visuals)
        // We can just keep showing "analyzing" or add a subtle "Generating Visuals..." phase
        // Let's assume LoadingScreen handles generic loading.
        
        // Generate images
        const imageMap = await generateCityImages(analysis.cities);
        
        // Merge images into result
        analysis.cities = analysis.cities.map(city => ({
            ...city,
            imageUrl: imageMap[city.cityName] // Inject the generated base64 image
        }));

        setResult(analysis);
        setStep('results');
      } catch (err) {
        console.error(err);
        setErrorMsg("信号连接失败，请检查网络或稍后再试。 📡");
        setStep('error');
      }
    }
  };

  const handleRestart = () => {
    setInputData(null);
    setQuizData(null);
    setResult(null);
    setStep('input');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 overflow-x-hidden selection:bg-red-100 selection:text-red-900">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40" style={{
        backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(220, 38, 38, 0.05) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(212, 175, 55, 0.1) 0%, transparent 40%)'
      }}></div>

      <header className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-oriental-red text-white rounded-lg flex items-center justify-center shadow-lg shadow-red-200">
             <span className="font-bold serif text-sm">CP</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">Soulmate<span className="text-oriental-red">City</span> 🧭</span>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-8 md:py-16 flex flex-col items-center">
        {step === 'input' && <DateInput onNext={handleInputNext} />}
        
        {step === 'quiz' && <Quiz onComplete={handleQuizComplete} />}
        
        {step === 'analyzing' && <LoadingScreen />}
        
        {step === 'results' && result && <Results result={result} onRestart={handleRestart} />}

        {step === 'error' && (
          <div className="text-center p-8 bg-white border border-red-100 rounded-2xl shadow-xl max-w-md">
            <div className="text-4xl mb-4">⚠️</div>
            <h3 className="text-red-600 text-xl font-bold mb-2">分析中断</h3>
            <p className="text-slate-500 mb-6">{errorMsg}</p>
            <button 
              onClick={handleRestart}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors font-medium"
            >
              🔄 返回首页
            </button>
          </div>
        )}
      </main>

      <footer className="relative z-10 py-8 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} SoulmateCity. AI 驱动的城市磁场匹配 🤖❤️</p>
      </footer>
    </div>
  );
};

export default App;