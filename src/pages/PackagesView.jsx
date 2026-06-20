import React, { useState } from 'react';
import { PackagePlus, Edit2, X } from 'lucide-react';

export default function PackagesView() {
  const [packages, setPackages] = useState([
    { id: 1, name: 'Başlangıç', price: '₺499/ay', limit: '10 Kullanıcı', features: ['Temel Destek', '50 İlan', '1 GB Alan'] },
    { id: 2, name: 'Profesyonel', price: '₺999/ay', limit: 'Sınırsız Kullanıcı', features: ['Öncelikli Destek', 'Sınırsız İlan', '10 GB Alan'] },
    { id: 3, name: 'Premium', price: '₺1499/ay', limit: 'Sınırsız Kullanıcı', features: ['7/24 Destek', 'Sınırsız İlan', '50 GB Alan', 'Özel Domain'] },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    limit: '',
    features: ''
  });

  const handleOpenModal = (pkg = null) => {
    if (pkg) {
      setEditingId(pkg.id);
      setFormData({
        name: pkg.name,
        price: pkg.price,
        limit: pkg.limit,
        features: pkg.features.join(', ')
      });
    } else {
      setEditingId(null);
      setFormData({ name: '', price: '', limit: '', features: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    const featuresArray = formData.features.split(',').map(f => f.trim()).filter(f => f);

    if (editingId) {
      setPackages(packages.map(p => 
        p.id === editingId ? { ...p, ...formData, features: featuresArray } : p
      ));
    } else {
      const newPackage = {
        id: packages.length ? Math.max(...packages.map(p => p.id)) + 1 : 1,
        ...formData,
        features: featuresArray
      };
      setPackages([...packages, newPackage]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Paket Yönetimi</h2>
        <button className="primary-btn" onClick={() => handleOpenModal()}>
          <PackagePlus size={18} /> Yeni Paket Ekle
        </button>
      </div>

      <div className="packages-grid">
        {packages.map(p => (
          <div key={p.id} className="package-card">
            <div className="package-header">
              <h3>{p.name}</h3>
              <div className="package-price">{p.price}</div>
            </div>
            <div className="package-body">
              <p className="package-limit">{p.limit}</p>
              <ul className="package-features">
                {p.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
            <div className="package-footer">
              <button className="secondary-btn" onClick={() => handleOpenModal(p)}>
                <Edit2 size={16} /> Düzenle
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingId ? 'Paketi Düzenle' : 'Yeni Paket Ekle'}</h3>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Paket Adı</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Fiyat (örn: ₺499/ay)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Kullanıcı Limiti</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={formData.limit}
                  onChange={e => setFormData({...formData, limit: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Özellikler (Virgülle ayırın)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Temel Destek, 50 İlan, 1 GB Alan"
                  value={formData.features}
                  onChange={e => setFormData({...formData, features: e.target.value})}
                />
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
