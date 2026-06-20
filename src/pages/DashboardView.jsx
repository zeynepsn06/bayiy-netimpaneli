import React from 'react';
import { Cloud, ChevronDown, CheckCircle, DollarSign, MessageCircle, Users } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Pzt', value: 80 },
  { name: 'Sal', value: 115 },
  { name: 'Çar', value: 80 },
  { name: 'Per', value: 100 },
  { name: 'Cum', value: 140 },
  { name: 'Cmt', value: 100 },
  { name: 'Paz', value: 180 },
];

export default function DashboardView() {
  return (
    <div className="dashboard-content">
      {/* STATS */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--icon-blue-bg)', color: 'var(--icon-blue-text)' }}>
            <Users size={28} />
          </div>
          <div className="stat-info">
            <span className="stat-value">158</span>
            <span className="stat-label">Toplam Müşteri</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--icon-green-bg)', color: 'var(--icon-green-text)' }}>
            <CheckCircle size={28} />
          </div>
          <div className="stat-info">
            <span className="stat-value">124</span>
            <span className="stat-label">Aktif Lisans</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--icon-yellow-bg)', color: 'var(--icon-yellow-text)' }}>
            <DollarSign size={28} />
          </div>
          <div className="stat-info">
            <span className="stat-value">₺85.000</span>
            <span className="stat-label">Aylık Gelir</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'var(--icon-orange-bg)', color: 'var(--icon-orange-text)' }}>
            <MessageCircle size={28} />
          </div>
          <div className="stat-info">
            <span className="stat-value">12</span>
            <span className="stat-label">Destek Talebi</span>
          </div>
        </div>
      </div>

      {/* BOTTOM GRID */}
      <div className="bottom-grid">
        <div className="chart-card">
          <div className="card-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Gelir Grafiği</span>
            <span style={{ fontSize: '0.85rem', color: '#3b82f6', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Cloud size={16} /> Ciro <ChevronDown size={14} />
            </span>
          </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dx={-10} domain={[0, 200]} ticks={[0, 100, 150, 200]} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="activities-card">
          <div className="card-title">Son Aktiviteler</div>
          <div className="activity-list">
            
            <div className="activity-item">
              <img src="https://i.pravatar.cc/150?img=33" alt="Avatar" className="activity-avatar" />
              <div className="activity-details">
                <span className="activity-title">Yeni müşteri kaydı</span>
                <span className="activity-subtitle">Vadi Gayrimenkul</span>
              </div>
            </div>

            <div className="activity-item">
              <img src="https://i.pravatar.cc/150?img=12" alt="Avatar" className="activity-avatar" />
              <div className="activity-details">
                <span className="activity-title">Lisans aktif edildi</span>
                <span className="activity-subtitle">Premium Paket</span>
              </div>
            </div>

            <div className="activity-item">
              <img src="https://i.pravatar.cc/150?img=8" alt="Avatar" className="activity-avatar" />
              <div className="activity-details">
                <span className="activity-title">Ödeme alındı</span>
                <span className="activity-subtitle">₺2.999,00</span>
              </div>
            </div>

            <div className="activity-item">
              <img src="https://i.pravatar.cc/150?img=5" alt="Avatar" className="activity-avatar" />
              <div className="activity-details">
                <span className="activity-title">Destek talebi oluşturuldu</span>
                <span className="activity-subtitle">Teknik destek</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
