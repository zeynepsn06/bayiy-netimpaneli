import React from 'react';
import { BarChart2, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ReportsView() {
  const data = [
    { name: 'Ocak', gelir: 4000, gider: 2400 },
    { name: 'Şubat', gelir: 3000, gider: 1398 },
    { name: 'Mart', gelir: 2000, gider: 9800 },
    { name: 'Nisan', gelir: 2780, gider: 3908 },
    { name: 'Mayıs', gelir: 1890, gider: 4800 },
    { name: 'Haziran', gelir: 2390, gider: 3800 },
  ];

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Sistem Kullanım Raporları</h2>
        <button className="primary-btn"><Download size={18} /> Raporu İndir</button>
      </div>

      <div className="view-card" style={{ height: 400 }}>
        <h3 style={{ marginBottom: 20 }}>Gelir / Gider Özeti</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
            <Bar dataKey="gelir" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="gider" fill="#94a3b8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
