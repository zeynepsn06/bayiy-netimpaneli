import React from 'react';
import { MessageSquare, Clock } from 'lucide-react';

export default function SupportView() {
  const tickets = [
    { id: '#1024', subject: 'Domain yönlendirme sorunu', customer: 'Zirve Emlak', priority: 'Yüksek', status: 'Açık', time: '2 saat önce' },
    { id: '#1023', subject: 'Paket yükseltme talebi', customer: 'Vadi Gayrimenkul', priority: 'Normal', status: 'Cevaplandı', time: '1 gün önce' },
  ];

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Destek Talepleri</h2>
      </div>

      <div className="support-grid">
        <div className="support-list">
          {tickets.map((t, i) => (
            <div key={i} className="ticket-item">
              <div className="ticket-header">
                <span className="ticket-id">{t.id}</span>
                <span className={`badge ${t.status === 'Açık' ? 'badge-red' : 'badge-green'}`}>{t.status}</span>
              </div>
              <h3 className="ticket-subject">{t.subject}</h3>
              <div className="ticket-footer">
                <span>{t.customer}</span>
                <span className="ticket-time"><Clock size={14}/> {t.time}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="support-details">
          <div className="empty-state">
            <MessageSquare size={48} color="#cbd5e1" />
            <p>Görüntülemek için bir talep seçin.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
