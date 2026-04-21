import React, { useState } from 'react';
import { Marriage, FamilyMember } from '../types';
import { generateUUID } from '../utils/id';

interface MarriageFormProps {
  treeId: string;
  members: FamilyMember[];
  marriage?: Marriage;
  onSave: (marriage: Marriage) => void;
  onCancel: () => void;
}

export default function MarriageForm({
  treeId,
  members,
  marriage,
  onSave,
  onCancel,
}: MarriageFormProps) {
  const [formData, setFormData] = useState<Partial<Marriage>>(
    marriage || {
      spouse1Id: '',
      spouse2Id: '',
      marriageDate: '',
      divorceDate: '',
      divorceType: undefined,
      children: [],
      notes: '',
    }
  );

  const [selectedChildren, setSelectedChildren] = useState<string[]>(
    marriage?.children || []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.spouse1Id || !formData.spouse2Id) {
      alert('Pilih kedua pasangan');
      return;
    }

    if (formData.spouse1Id === formData.spouse2Id) {
      alert('Pasangan tidak boleh sama');
      return;
    }

    const now = new Date();
    const newMarriage: Marriage = {
      id: marriage?.id || generateUUID(),
      treeId,
      spouse1Id: formData.spouse1Id,
      spouse2Id: formData.spouse2Id,
      marriageDate: formData.marriageDate,
      divorceDate: formData.divorceDate,
      divorceType: formData.divorceType,
      children: selectedChildren,
      notes: formData.notes,
      createdAt: marriage?.createdAt || now,
      updatedAt: now,
    };

    onSave(newMarriage);
  };

  const availableChildren = members.filter((m) => m.id !== formData.spouse1Id && m.id !== formData.spouse2Id);

  return (
    <div className="bg-white rounded-lg shadow p-4 md:p-6 max-w-lg md:max-w-2xl w-full mx-auto">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
        {marriage ? 'Edit Perkawinan' : 'Catatan Perkawinan'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
        {/* Spouse 1 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Pasangan 1 *
          </label>
          <select
            required
            value={formData.spouse1Id}
            onChange={(e) => setFormData({ ...formData, spouse1Id: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="">-- Pilih Pasangan --</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.gender === 'male' ? '👨' : '👩'})
              </option>
            ))}
          </select>
        </div>

        {/* Spouse 2 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Pasangan 2 *
          </label>
          <select
            required
            value={formData.spouse2Id}
            onChange={(e) => setFormData({ ...formData, spouse2Id: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="">-- Pilih Pasangan --</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.gender === 'male' ? '👨' : '👩'})
              </option>
            ))}
          </select>
        </div>

        {/* Marriage Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tanggal Perkawinan (opsional)
          </label>
          <input
            type="date"
            value={formData.marriageDate || ''}
            onChange={(e) => setFormData({ ...formData, marriageDate: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            💡 Jika tanggal tidak diketahui, Anda bisa kosongkan kolom ini
          </p>
        </div>

        {/* Divorce Status */}
        <div className="border-2 border-gray-300 rounded-lg p-4 bg-gray-50">
          <h3 className="font-semibold text-gray-800 mb-3">Status Perkawinan</h3>

          <label className="flex items-center mb-2 cursor-pointer">
            <input
              type="radio"
              checked={!formData.divorceDate}
              onChange={() => setFormData({ ...formData, divorceDate: '', divorceType: undefined })}
              className="mr-2"
            />
            <span className="text-gray-700">✅ Masih Menikah</span>
          </label>

          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              checked={!!formData.divorceDate}
              onChange={() => setFormData({ ...formData, divorceDate: new Date().toISOString().split('T')[0] })}
              className="mr-2"
            />
            <span className="text-gray-700">❌ Telah Berakhir</span>
          </label>

          {formData.divorceDate && (
            <>
              <div className="mt-4 space-y-3">
                <input
                  type="date"
                  value={formData.divorceDate}
                  onChange={(e) => setFormData({ ...formData, divorceDate: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="Tanggal berakhir"
                />

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Jenis Perceraian
                  </label>
                  <select
                    value={formData.divorceType || ''}
                    onChange={(e) => setFormData({ ...formData, divorceType: e.target.value as 'cerai-hidup' | 'cerai-mati' })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option value="">-- Pilih Jenis --</option>
                    <option value="cerai-hidup">Cerai Hidup (Divorce)</option>
                    <option value="cerai-mati">Cerai Mati (Death)</option>
                  </select>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Children */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Anak-anak dari Perkawinan Ini
          </label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {availableChildren.map((child) => (
              <label key={child.id} className="flex items-center cursor-pointer p-2 hover:bg-gray-50 rounded">
                <input
                  type="checkbox"
                  checked={selectedChildren.includes(child.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedChildren([...selectedChildren, child.id]);
                    } else {
                      setSelectedChildren(selectedChildren.filter((id) => id !== child.id));
                    }
                  }}
                  className="mr-2 w-4 h-4"
                />
                <span className="text-gray-700">{child.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Catatan
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
            rows={3}
            placeholder="Catatan tentang perkawinan ini"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4 border-t">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-50 transition"
          >
            Batal
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition"
          >
            {marriage ? 'Simpan Perubahan' : 'Catat Perkawinan'}
          </button>
        </div>
      </form>
    </div>
  );
}
