import React, { useState } from 'react';
import { Save, Upload, Cloud, Check } from 'lucide-react';

export default function SettingsView() {
  const [formData, setFormData] = useState({
    companyName: 'Bayi Yönetim Paneli',
    email: 'info@emlakyonetim.com',
    currency: 'Türk Lirası (₺)',
    themeColor: '#3b82f6'
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Ayarlar & Marka</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {isSaved && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#166534', backgroundColor: '#dcfce7', padding: '8px 16px', borderRadius: '8px', fontWeight: 500, animation: 'fadeIn 0.3s ease' }}>
              <Check size={18} /> Başarıyla Kaydedildi
            </div>
          )}
          <button className="primary-btn" onClick={handleSave}>
            <Save size={18} /> Değişiklikleri Kaydet
          </button>
        </div>
      </div>

      <div className="settings-grid">
        <div className="view-card">
          <h3 style={{ marginBottom: 20 }}>Genel Ayarlar</h3>
          <div className="form-group">
            <label>Firma Adı</label>
            <input 
              type="text" 
              className="form-control" 
              value={formData.companyName} 
              onChange={e => setFormData({...formData, companyName: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>E-posta Adresi</label>
            <input 
              type="email" 
              className="form-control" 
              value={formData.email} 
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Sistem Para Birimi</label>
            <select 
              className="form-control"
              value={formData.currency}
              onChange={e => setFormData({...formData, currency: e.target.value})}
            >
              <option>Türk Lirası (₺)</option>
              <option>Dolar ($)</option>
              <option>Euro (€)</option>
            </select>
          </div>
        </div>

        <div className="view-card">
          <h3 style={{ marginBottom: 20 }}>Logo ve Marka Ayarları</h3>
          <div className="logo-upload">
            <div className="logo-preview">
              <Cloud size={40} color={formData.themeColor} />
            </div>
            <button className="secondary-btn" onClick={() => alert('Logo yükleme işlemi başlatıldı.')}>
              <Upload size={18}/> Logo Yükle
            </button>
            <p className="help-text">Önerilen boyut: 200x50px. Format: PNG, SVG</p>
          </div>
          <div className="form-group" style={{ marginTop: 20 }}>
            <label>Ana Tema Rengi</label>
            <div className="color-picker" style={{ display: 'flex', gap: 10 }}>
              <div style={{ width: 40, height: 40, backgroundColor: formData.themeColor, borderRadius: 8, border: '2px solid #e2e8f0' }}></div>
              <input 
                type="text" 
                className="form-control" 
                value={formData.themeColor} 
                onChange={e => setFormData({...formData, themeColor: e.target.value})}
                style={{ width: 120 }} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
