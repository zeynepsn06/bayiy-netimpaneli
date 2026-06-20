import React, { useState } from 'react';
import { KeyRound, ShieldAlert, ShieldCheck, X } from 'lucide-react';

export default function LicensesView() {
  const [licenses, setLicenses] = useState([
    { id: 'LIC-001', customer: 'Vadi Gayrimenkul', package: 'Premium', expires: '2027-06-01', status: 'Aktif' },
    { id: 'LIC-002', customer: 'Zirve Emlak', package: 'Başlangıç', expires: '2026-05-15', status: 'Süresi Doldu' },
    { id: 'LIC-003', customer: 'Güven Emlak', package: 'Profesyonel', expires: '2026-12-01', status: 'Aktif' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    customer: '',
    package: 'Başlangıç',
    expires: '',
    status: 'Aktif'
  });

  const handleAddLicense = (e) => {
    e.preventDefault();
    if (!formData.customer || !formData.expires) return;

    // Generate next ID
    const nextIdNum = licenses.length > 0 
      ? Math.max(...licenses.map(l => parseInt(l.id.split('-')[1]))) + 1 
      : 1;
    const newId = `LIC-${nextIdNum.toString().padStart(3, '0')}`;

    const newLicense = {
      id: newId,
      ...formData
    };

    setLicenses([...licenses, newLicense]);
    setIsModalOpen(false);
    setFormData({ customer: '', package: 'Başlangıç', expires: '', status: 'Aktif' });
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Lisans Yönetimi</h2>
        <button className="primary-btn" onClick={() => setIsModalOpen(true)}>
          <KeyRound size={18} /> Yeni Lisans Üret
        </button>
      </div>

      <div className="view-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Lisans Anahtarı</th>
              <th>Müşteri</th>
              <th>Paket</th>
              <th>Bitiş Tarihi</th>
              <th>Durum</th>
            </tr>
          </thead>
          <tbody>
            {licenses.map(l => (
              <tr key={l.id}>
                <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{l.id}</td>
                <td>{l.customer}</td>
                <td>{l.package}</td>
                <td>{l.expires}</td>
                <td>
                  <span className={`badge ${l.status === 'Aktif' ? 'badge-green' : 'badge-red'}`}>
                    {l.status === 'Aktif' ? <ShieldCheck size={14}/> : <ShieldAlert size={14}/>} {l.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Yeni Lisans Üret</h3>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleAddLicense}>
              <div className="form-group">
                <label>Müşteri</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  placeholder="Müşteri Adı"
                  value={formData.customer}
                  onChange={e => setFormData({...formData, customer: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Paket</label>
                <select 
                  className="form-control"
                  value={formData.package}
                  onChange={e => setFormData({...formData, package: e.target.value})}
                >
                  <option value="Başlangıç">Başlangıç</option>
                  <option value="Profesyonel">Profesyonel</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>
              <div className="form-group">
                <label>Bitiş Tarihi</label>
                <input 
                  type="date" 
                  className="form-control" 
                  required
                  value={formData.expires}
                  onChange={e => setFormData({...formData, expires: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Durum</label>
                <select 
                  className="form-control"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Pasif">Pasif</option>
                  <option value="Süresi Doldu">Süresi Doldu</option>
                </select>
              </div>
              <div className="modal-footer">
                <button type="button" className="secondary-btn" onClick={() => setIsModalOpen(false)}>İptal</button>
                <button type="submit" className="primary-btn">Lisans Üret</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
