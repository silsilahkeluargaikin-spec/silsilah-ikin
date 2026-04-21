import React, { useState, useRef, useEffect } from 'react';
import { FamilyMember } from '../types';
import { photoUtils } from '../utils/storage';
import { generateUUID } from '../utils/id';

export interface MemberFormProps {
  treeId: string;
  member?: FamilyMember;
  onSave: (member: FamilyMember) => void;
  onCancel: () => void;
  parentId?: string;
  maxGeneration?: number;
}

export default function MemberForm({
  treeId,
  member,
  onSave,
  onCancel,
  parentId,
  maxGeneration = 0,
}: MemberFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(member?.photoURL);
  const [isDeceased, setIsDeceased] = useState(member?.isDeceased || false);
  const [formData, setFormData] = useState<Partial<FamilyMember>>(
    member || {
      name: '',
      gender: 'male',
      whatsappNumber: '',
      notes: '',
      familyRole: undefined,
      generation: parentId ? maxGeneration + 1 : 0,
      isDeceased: false,
      deceasedAs: 'almarhum',
    }
  );

  useEffect(() => {
    if (member?.photoURL) {
      setPhotoPreview(member.photoURL);
    }
    if (member?.isDeceased) {
      setIsDeceased(true);
    }
  }, [member]);

  // Update deceasedAs based on gender
  useEffect(() => {
    if (formData.gender === 'male') {
      setFormData((prev) => ({ ...prev, deceasedAs: 'almarhum' }));
    } else {
      setFormData((prev) => ({ ...prev, deceasedAs: 'almarhumah' }));
    }
  }, [formData.gender]);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64 = await photoUtils.fileToBase64(file);
        setPhotoPreview(base64);
        setFormData({ ...formData, photoURL: base64 });
      } catch (err) {
        console.error('Error uploading photo:', err);
        alert('Gagal upload foto');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) {
      alert('Nama harus diisi');
      return;
    }

    const now = new Date();
    const generation = parentId ? maxGeneration + 1 : (formData.generation || 0);

    const newMember: FamilyMember = {
      id: member?.id || generateUUID(),
      userId: '',
      treeId,
      name: formData.name || '',
      gender: formData.gender || 'male',
      birthDate: formData.birthDate,
      deathDate: formData.deathDate,
      photoURL: formData.photoURL,
      whatsappNumber: formData.whatsappNumber,
      notes: formData.notes,
      familyRole: formData.familyRole,
      isDeceased: isDeceased,
      deceasedAs: isDeceased ? formData.deceasedAs : undefined,
      generation: generation,
      parentId: parentId,
      spouseIds: member?.spouseIds || [],
      createdAt: member?.createdAt || now,
      updatedAt: now,
    };

    onSave(newMember);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-2xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {member ? 'Edit Anggota' : 'Tambah Anggota Keluarga'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
        {/* Photo Section */}
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Preview"
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-200 border-4 border-blue-500 flex items-center justify-center text-6xl">
                {formData.gender === 'male' ? '👨' : '👩'}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition"
            >
              📷
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </div>
          <p className="text-sm text-gray-500">Klik kamera untuk upload foto</p>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nama Lengkap *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            placeholder="Masukkan nama lengkap"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Jenis Kelamin *
          </label>
          <div className="flex gap-4">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value="male"
                checked={formData.gender === 'male'}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'male' | 'female' })}
                className="mr-2"
              />
              <span className="text-gray-700">👨 Laki-laki</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value="female"
                checked={formData.gender === 'female'}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'male' | 'female' })}
                className="mr-2"
              />
              <span className="text-gray-700">👩 Perempuan</span>
            </label>
          </div>
        </div>

        {/* Family Role */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Status Keluarga
          </label>
          <select
            value={formData.familyRole || ''}
            onChange={(e) =>
              setFormData({
                ...formData,
                familyRole: (e.target.value as 'menantu') || undefined,
              })
            }
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="">-- Pilih Status --</option>
            <option value="menantu">Menantu</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Pilih jika anggota adalah menantu.
          </p>
        </div>

        {/* Birth Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tanggal Lahir
          </label>
          <input
            type="date"
            value={formData.birthDate}
            onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Death Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tanggal Meninggal (opsional)
          </label>
          <input
            type="date"
            value={formData.deathDate || ''}
            onChange={(e) => setFormData({ ...formData, deathDate: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Deceased Status */}
        <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-4">
          <label className="flex items-center gap-3 cursor-pointer mb-3">
            <input
              type="checkbox"
              checked={isDeceased}
              onChange={(e) => {
                setIsDeceased(e.target.checked);
                setFormData({ ...formData, isDeceased: e.target.checked });
              }}
              className="w-5 h-5 cursor-pointer"
            />
            <span className="text-sm font-semibold text-gray-700">
              Tandai sebagai Almarhum/Almarhumah
            </span>
          </label>
          
          {isDeceased && (
            <div className="ml-8 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="almarhum"
                    checked={formData.deceasedAs === 'almarhum'}
                    onChange={(e) => setFormData({ ...formData, deceasedAs: e.target.value as 'almarhum' | 'almarhumah' })}
                    className="cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">Almarhum (Laki-laki)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="almarhumah"
                    checked={formData.deceasedAs === 'almarhumah'}
                    onChange={(e) => setFormData({ ...formData, deceasedAs: e.target.value as 'almarhum' | 'almarhumah' })}
                    className="cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">Almarhumah (Perempuan)</span>
                </label>
              </div>
              <p className="text-xs text-amber-700 italic">
                Pilihan ini akan menampilkan label almarhum/almarhumah di diagram
              </p>
            </div>
          )}
        </div>

        {/* WhatsApp Number */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nomor WhatsApp
          </label>
          <input
            type="tel"
            value={formData.whatsappNumber}
            onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            placeholder="Contoh: +62812345678"
          />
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
            placeholder="Catatan atau informasi tambahan"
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
            {member ? 'Simpan Perubahan' : 'Tambah Anggota'}
          </button>
        </div>
      </form>
    </div>
  );
}
