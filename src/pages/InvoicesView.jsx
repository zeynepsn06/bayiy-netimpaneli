import React, { useState } from 'react';
import { Download, FileText, Edit2, X } from 'lucide-react';

export default function InvoicesView() {
  const [invoices, setInvoices] = useState([
    { id: 'INV-2026-001', customer: 'Vadi Gayrimenkul', amount: '₺1499,00', date: '2026-06-01', status: 'Ödendi' },
    { id: 'INV-2026-002', customer: 'Zirve Emlak', amount: '₺499,00', date: '2026-05-15', status: 'Bekliyor' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    customer: '',
    amount: '',
    date: '',
    status: 'Bekliyor'
  });

  const handleOpenModal = (inv = null) => {
    if (inv) {
      setEditingId(inv.id);
      setFormData({
        customer: inv.customer,
        amount: inv.amount,
        date: inv.date,
        status: inv.status
      });
    } else {
      setEditingId(null);
      setFormData({ customer: '', amount: '', date: new Date().toISOString().split('T')[0], status: 'Bekliyor' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.customer || !formData.amount) return;

    if (editingId) {
      setInvoices(invoices.map(inv => 
        inv.id === editingId ? { ...inv, ...formData } : inv
      ));
    } else {
      const nextIdNum = invoices.length > 0 
        ? Math.max(...invoices.map(inv => parseInt(inv.id.split('-')[2]))) + 1 
        : 1;
      const newId = `INV-2026-${nextIdNum.toString().padStart(3, '0')}`;

      const newInvoice = {
        id: newId,
        ...formData
      };
      setInvoices([...invoices, newInvoice]);
    }
    setIsModalOpen(false);
  };

  const handleDownload = (id) => {
    alert(`Fatura ${id} indiriliyor... (Bu bir simülasyondur)`);
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <h2>Faturalar ve Ödemeler</h2>
        <button className="primary-btn" onClick={() => handleOpenModal()}>
          <FileText size={18} /> Yeni Fatura Kes
        </button>
      </div>

      <div className="view-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Fatura No</th>
              <th>Müşteri</th>
              <th>Tarih</th>
              <th>Tutar</th>
              <th>Durum</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td style={{ fontWeight: 600 }}>{inv.id}</td>
                <td>{inv.customer}</td>
                <td>{inv.date}</td>
                <td style={{ fontWeight: 600 }}>{inv.amount}</td>
                <td><span className={`badge ${inv.status === 'Ödendi' ? 'badge-green' : 'badge-yellow'}`}>{inv.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="icon-btn" title="İndir" onClick={() => handleDownload(inv.id)}>
                      <Download size={18}/>
                    </button>
                    <button className="icon-btn" title="Düzenle" onClick={() => handleOpenModal(inv)}>
                      <Edit2 size={18}/>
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
              <h3>{editingId ? 'Faturayı Düzenle' : 'Yeni Fatura Kes'}</h3>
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
                  <option value="Ödendi">Ödendi</option>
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
