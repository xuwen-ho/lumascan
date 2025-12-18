// components/SpectralChart.js
"use client";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default function SpectralChart({ data }) {
  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <XAxis dataKey="nm" hide />
          <YAxis hide domain={[0, 1]} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1C1917', 
              border: 'none', 
              borderRadius: '8px',
              fontSize: '12px',
              color: '#FDFBF7'
            }}
            labelStyle={{ color: '#C5A059' }}
          />
          {/* The Reference Line (Gold - Standard) */}
          <Line 
            type="monotone" 
            dataKey="ref" 
            stroke="#C5A059" 
            strokeWidth={2.5} 
            dot={false}
            name="Reference"
          />
          {/* The User Scan (Teal/Cyan - Live) */}
          <Line 
            type="monotone" 
            dataKey="scan" 
            stroke="#0891b2" 
            strokeWidth={2.5} 
            dot={false}
            name="Your Scan"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}