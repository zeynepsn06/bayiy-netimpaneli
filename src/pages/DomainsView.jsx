import React, { useState } from 'react';
import { Globe, ExternalLink, Edit2, X } from 'lucide-react';

export default function DomainsView() {
  const [domains, setDomains] = useState([
    { id: 1, name: 'vadigayrimenkul.com', customer: 'Vadi Gayrimenkul', status: 'Aktif', dns: 'Yönlendirilmiş' },
    { id: 2, name: 'zirveemlak.com.tr', customer: 'Zirve Emlak', status: 'Bekliyor', dns: 'Hatalı' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    customer: '',
    status: 'Aktif',
    dns: 'Yönlendirilmiş'
  });

  const handleOpenModal = (domain = null) => {
    if (domain) {
      setEditingId(domain.id);
      setFormData({
        name: domain.name,
        customer: domain.customer,
        status: domain.status,
        dns: domain.dns
      });
    } else {
      setEditingId(null);
      setFormData({ name: '', customer: '', status: 'Aktif', dns: 'Yönlendirilmiş' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.customer) return;

    if (editingId) {
      setDomains(domains.map(d => 
        d.id === editingId ? { ...d, ...formData } : d
      ));
    } else {
      const newDomain = {
        id: domains.length ? Math.max(...domains.map(d => d.id)) + 1 : 1,
        ...formData
      };
      setDomains([...domains, newDomain]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Domain Yönetimi</h2>
        <button className="primary-btn" onClick={() => handleOpenModal()}>
          <Globe size={18} /> Domain Ekle
        </button>
      </div>

      <div className="view-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Domain Adı</th>
              <th>Müşteri</th>
              <th>Durum</th>
              <th>DNS Durumu</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {domains.map((d) => (
              <tr key={d.id}>
                <td style={{ fontWeight: 600, color: '#3b82f6' }}>{d.name}</td>
                <td>{d.customer}</td>
                <td><span className={`badge ${d.status === 'Aktif' ? 'badge-green' : 'badge-yellow'}`}>{d.status}</span></td>
                <td>{d.dns}</td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <a href={`http://${d.name}`} target="_blank" rel="noreferrer" className="icon-btn" title="Siteye Git">
                      <ExternalLink size={18}/>
                    </a>
                    <button className="icon-btn" title="Düzenle" onClick={() => handleOpenModal(d)}>
                      <Edit2 size={18} />
                    </button>
                  </div>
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
              <h3>{editingId ? 'Domaini Düzenle' : 'Yeni Domain Ekle'}</h3>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Domain Adı</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  placeholder="ornek.com"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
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
                <label>Durum</label>
                <select 
                  className="form-control"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Bekliyor">Bekliyor</option>
                  <option value="Pasif">Pasif</option>
                </select>
              </div>
              <div className="form-group">
                <label>DNS Durumu</label>
                <select 
                  className="form-control"
                  value={formData.dns}
                  onChange={e => setFormData({...formData, dns: e.target.value})}
                >
                  <option value="Yönlendirilmiş">Yönlendirilmiş</option>
                  <option value="Hatalı">Hatalı</option>
                  <option value="Bekliyor">Bekliyor</option>
                </select>
              </div>
              <div className="modal-footer">
                <button type="button" className="secondary-btn" onClick={() => setIsModalOpen(false)}>İptal</button>
                <button type="submit" className="primary-btn">Kaydet</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
