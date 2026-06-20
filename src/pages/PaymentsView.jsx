import React, { useState } from 'react';
import { CreditCard, ArrowUpRight, ArrowDownRight, Edit2, X } from 'lucide-react';

export default function PaymentsView() {
  const [payments, setPayments] = useState([
    { id: 'PAY-1001', customer: 'Vadi Gayrimenkul', method: 'Kredi Kartı', amount: '₺1499,00', date: '2026-06-01', status: 'Başarılı' },
    { id: 'PAY-1002', customer: 'Zirve Emlak', method: 'Havale/EFT', amount: '₺499,00', date: '2026-05-15', status: 'Bekliyor' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    customer: '',
    method: 'Kredi Kartı',
    amount: '',
    date: '',
    status: 'Başarılı'
  });

  const handleOpenModal = (payment = null) => {
    if (payment) {
      setEditingId(payment.id);
      setFormData({
        customer: payment.customer,
        method: payment.method,
        amount: payment.amount,
        date: payment.date,
        status: payment.status
      });
    } else {
      setEditingId(null);
      setFormData({ customer: '', method: 'Kredi Kartı', amount: '', date: new Date().toISOString().split('T')[0], status: 'Başarılı' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.customer || !formData.amount) return;

    if (editingId) {
      setPayments(payments.map(p => 
        p.id === editingId ? { ...p, ...formData } : p
      ));
    } else {
      const nextIdNum = payments.length > 0 
        ? Math.max(...payments.map(p => parseInt(p.id.split('-')[1]))) + 1 
        : 1001;
      const newId = `PAY-${nextIdNum}`;

      const newPayment = {
        id: newId,
        ...formData
      };
      setPayments([...payments, newPayment]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Ödemeler</h2>
        <button className="primary-btn" onClick={() => handleOpenModal()}>
          <CreditCard size={18} /> Ödeme Al
        </button>
      </div>

      <div className="view-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>İşlem ID</th>
              <th>Müşteri</th>
              <th>Yöntem</th>
              <th>Tutar</th>
              <th>Tarih</th>
              <th>Durum</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.id}</td>
                <td>{p.customer}</td>
                <td>{p.method}</td>
                <td style={{ fontWeight: 600, color: p.status === 'Başarılı' ? '#22c55e' : '#1e293b' }}>
                  {p.status === 'Başarılı' ? <ArrowUpRight size={14} style={{verticalAlign:'middle'}}/> : <ArrowDownRight size={14} style={{verticalAlign:'middle'}}/>}
                  {p.amount}
                </td>
                <td>{p.date}</td>
                <td><span className={`badge ${p.status === 'Başarılı' ? 'badge-green' : (p.status === 'İptal' ? 'badge-red' : 'badge-yellow')}`}>{p.status}</span></td>
                <td>
                  <button className="icon-btn" title="Düzenle" onClick={() => handleOpenModal(p)}>
                    <Edit2 size={18} />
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
              <h3>{editingId ? 'Ödemeyi Düzenle' : 'Yeni Ödeme Al'}</h3>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSave}>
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
                <label>Ödeme Yöntemi</label>
                <select 
                  className="form-control"
                  value={formData.method}
                  onChange={e => setFormData({...formData, method: e.target.value})}
                >
                  <option value="Kredi Kartı">Kredi Kartı</option>
                  <option value="Havale/EFT">Havale/EFT</option>
                  <option value="Nakit">Nakit</option>
                </select>
              </div>
              <div className="form-group">
                <label>Tutar (örn: ₺1499,00)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required
                  placeholder="₺0,00"
                  value={formData.amount}
                  onChange={e => setFormData({...formData, amount: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Tarih</label>
                <input 
                  type="date" 
                  className="form-control" 
                  required
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Durum</label>
                <select 
                  className="form-control"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Başarılı">Başarılı</option>
                  <option value="Bekliyor">Bekliyor</option>
                  <option value="İptal">İptal</option>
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
