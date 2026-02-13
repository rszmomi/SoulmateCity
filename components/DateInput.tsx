import React, { useState } from 'react';
import { UserInput } from '../types';
import { ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react';

interface Props {
  onNext: (data: UserInput) => void;
}

const DateInput: React.FC<Props> = ({ onNext }) => {
  const [formData, setFormData] = useState<UserInput>({
    birthDate: '',
    birthTime: '12:00',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isFormValid = formData.birthDate;

  return (
    <div className="max-w-md w-full mx-auto bg-white p-8 rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] animate-fade-in border border-slate-100">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-red-50 rounded-full mb-4 shadow-sm">
          <span className="text-3xl">❤️</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 serif mb-2">
          寻找您的本命城市
        </h2>
        <p className="text-slate-500 text-sm">
          输入生日，解锁您的城市磁场 CP 🔒
        </p>
      </div>

      <div className="space-y-6">
        {/* Date */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-slate-700">
            <Calendar className="w-4 h-4 mr-2 text-oriental-red" />
            📅 出生日期 (公历)
          </label>
          <input
            type="date"
            name="birthDate"
            value={formData.birthDate}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-oriental-red/20 focus:border-oriental-red outline-none transition-all shadow-sm"
          />
        </div>

        {/* Time */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-slate-700">
            <Clock className="w-4 h-4 mr-2 text-oriental-red" />
            ⏰ 出生时间 (大概时间)
          </label>
          <input
            type="time"
            name="birthTime"
            value={formData.birthTime}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-oriental-red/20 focus:border-oriental-red outline-none transition-all shadow-sm"
          />
        </div>

        <button
          onClick={() => isFormValid && onNext(formData)}
          disabled={!isFormValid}
          className={`w-full flex items-center justify-center space-x-2 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform ${
            isFormValid 
              ? 'bg-oriental-red text-white shadow-lg shadow-red-200 hover:-translate-y-1 hover:shadow-red-300' 
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>🚀 开启匹配</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default DateInput;