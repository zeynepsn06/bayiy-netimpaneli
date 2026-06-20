import React, { useState } from 'react';
import { Plus, MoreVertical, Search, X, Users, Phone, Mail, Calendar, MapPin } from 'lucide-react';

export default function CustomersView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingCustomer, setViewingCustomer] = useState(null);
  
  const [customers, setCustomers] = useState([
    { id: 1, name: 'Vadi Gayrimenkul', contact: 'Ali Veli', status: 'Aktif', date: '2026-06-01', phone: '+90 555 123 4567', email: 'info@vadigayrimenkul.com', address: 'Şişli, İstanbul' },
    { id: 2, name: 'Zirve Emlak', contact: 'Ayşe Yılmaz', status: 'Pasif', date: '2026-05-15', phone: '+90 532 987 6543', email: 'ayse@zirveemlak.com.tr', address: 'Kadıköy, İstanbul' },
    { id: 3, name: 'Güven Emlak', contact: 'Mehmet Demir', status: 'Aktif', date: '2026-06-03', phone: '+90 505 456 7890', email: 'iletisim@guvenemlak.com', address: 'Çankaya, Ankara' },
  ]);

  const [formData, setFormData] = useState({ name: '', contact: '', status: 'Aktif', phone: '', email: '', address: '' });

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.toString().includes(searchQuery)
  );

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.contact) return;
    
    const newCustomer = {
      id: customers.length ? Math.max(...customers.map(c => c.id)) + 1 : 1,
      name: formData.name,
      contact: formData.contact,
      status: formData.status,
      phone: formData.phone || 'Belirtilmedi',
      email: formData.email || 'Belirtilmedi',
      address: formData.address || 'Belirtilmedi',
      date: new Date().toISOString().split('T')[0]
    };

    setCustomers([...customers, newCustomer]);
    setIsModalOpen(false);
    setFormData({ name: '', contact: '', status: 'Aktif', phone: '', email: '', address: '' });
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Müşteriler / Emlak Ofisleri</h2>
        <button className="primary-btn" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Yeni Emlak Ofisi Oluştur
        </button>
      </div>

      <div className="view-card">
        <div className="view-actions">
          <div className="search-box">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Müşteri ara..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Firma Adı</th>
              <th>Yetkili</th>
              <th>Kayıt Tarihi</th>
              <th>Durum</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map(c => (
              <tr key={c.id}>
                <td>#{c.id}</td>
                <td style={{ fontWeight: 600 }}>{c.name}</td>
                <td>{c.contact}</td>
                <td>{c.date}</td>
                <td><span className={`badge ${c.status === 'Aktif' ? 'badge-green' : 'badge-gray'}`}>{c.status}</span></td>
                <td>
                  <button className="icon-btn" onClick={() => setViewingCustomer(c)}>
                    <MoreVertical size={18} />
                  </button>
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
              <h3>Yeni Emlak Ofisi Ekle</h3>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleAddCustomer}>
              <div className="form-group">
                <label>Firma Adı</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Yetkili Kişi</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  value={formData.contact}
                  onChange={e => setFormData({...formData, contact: e.target.value})}
                />
              </div>
              <div style={{display: 'flex', gap: '12px'}}>
                <div className="form-group" style={{flex: 1}}>
                  <label>Telefon</label>
                  <input type="text" className="form-control" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div className="form-group" style={{flex: 1}}>
                  <label>E-posta</label>
                  <input type="email" className="form-control" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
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

      {viewingCustomer && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ width: '500px' }}>
            <div className="modal-header">
              <h3>Müşteri Detayları</h3>
              <button className="icon-btn" onClick={() => setViewingCustomer(null)}><X size={20} /></button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', marginBottom: '4px', color: 'var(--text-primary)' }}>{viewingCustomer.name}</h2>
                  <div style={{ color: 'var(--text-secondary)' }}>ID: #{viewingCustomer.id}</div>
                </div>
                <span className={`badge ${viewingCustomer.status === 'Aktif' ? 'badge-green' : 'badge-gray'}`} style={{ fontSize: '0.9rem', padding: '8px 16px' }}>
                  {viewingCustomer.status}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ backgroundColor: 'var(--icon-blue-bg)', color: 'var(--icon-blue-text)', padding: '10px', borderRadius: '10px' }}>
                    <Users size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Yetkili Kişi</div>
                    <div style={{ fontWeight: '500' }}>{viewingCustomer.contact}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ backgroundColor: 'var(--icon-green-bg)', color: 'var(--icon-green-text)', padding: '10px', borderRadius: '10px' }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Telefon</div>
                    <div style={{ fontWeight: '500' }}>{viewingCustomer.phone || 'Belirtilmedi'}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ backgroundColor: 'var(--icon-yellow-bg)', color: 'var(--icon-yellow-text)', padding: '10px', borderRadius: '10px' }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>E-posta</div>
                    <div style={{ fontWeight: '500' }}>{viewingCustomer.email || 'Belirtilmedi'}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ backgroundColor: 'var(--icon-orange-bg)', color: 'var(--icon-orange-text)', padding: '10px', borderRadius: '10px' }}>
                    <Calendar size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Kayıt Tarihi</div>
                    <div style={{ fontWeight: '500' }}>{viewingCustomer.date}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', gridColumn: '1 / -1' }}>
                  <div style={{ backgroundColor: '#f1f5f9', color: '#475569', padding: '10px', borderRadius: '10px' }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Adres</div>
                    <div style={{ fontWeight: '500' }}>{viewingCustomer.address || 'Belirtilmedi'}</div>
                  </div>
                </div>
              </div>

              <div className="modal-footer" style={{ marginTop: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
                <button type="button" className="primary-btn" onClick={() => setViewingCustomer(null)}>Kapat</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
