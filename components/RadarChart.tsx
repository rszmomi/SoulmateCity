import React from 'react';
import {
  Radar,
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';
import { ElementScore, ElementType, ELEMENT_COLORS } from '../types';

interface Props {
  userProfile?: ElementScore[];
  cityProfile?: ElementScore[];
}

const ELEMENT_LABELS: Record<string, string> = {
  Wood: '🌲 木',
  Fire: '🔥 火',
  Earth: '⛰️ 土',
  Metal: '⚔️ 金',
  Water: '💧 水'
};

const ElementRadarChart: React.FC<Props> = ({ userProfile = [], cityProfile = [] }) => {
  // Normalize data for chart
  const data = Object.values(ElementType).map(element => {
    const safeUser = Array.isArray(userProfile) ? userProfile : [];
    const safeCity = Array.isArray(cityProfile) ? cityProfile : [];

    const userScore = safeUser.find(e => e.element === element)?.score || 0;
    const cityScore = safeCity.find(e => e.element === element)?.score || 0;
    
    return {
      element,
      label: ELEMENT_LABELS[element] || element,
      user: userScore,
      city: cityScore,
      fullMark: 100
    };
  });

  return (
    <div className="w-full h-full min-h-[300px] select-none flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        {/* Adjusted outerRadius to 70% to fill box better but keep labels safe */}
        <RechartsRadar cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#cbd5e1" strokeDasharray="3 3" />
          <PolarAngleAxis 
            dataKey="label" 
            tick={{ fill: '#475569', fontSize: 13, fontWeight: 600, fontFamily: '"Noto Serif SC", serif' }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          
          <Radar
            name="您的五行需求"
            dataKey="user"
            stroke="#EAB308" // yellow-500 for border visibility
            strokeWidth={3}
            fill="#FEF08A" // yellow-200: Bright Light Yellow
            fillOpacity={0.6}
          />
          <Radar
            name="城市五行能量"
            dataKey="city"
            stroke="#10B981" // emerald-500
            strokeWidth={2}
            fill="#10B981"
            fillOpacity={0.3}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: '#e2e8f0', color: '#1e293b', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            itemStyle={{ color: '#334155', fontWeight: 500 }}
            cursor={{ stroke: '#94a3b8', strokeWidth: 1 }}
          />
          {/* Legend is handled externally in parent for better styling control, but kept here as fallback/standard */}
          {/* <Legend wrapperStyle={{ paddingTop: '10px', fontFamily: '"Noto Serif SC", serif', color: '#334155' }} /> */}
        </RechartsRadar>
      </ResponsiveContainer>
    </div>
  );
};

export default ElementRadarChart;