import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, useFamilyTreeStore } from '../store';
import { storageUtils } from '../utils/storage';
import { generateUUID } from '../utils/id';
import Navbar from '../components/Navbar';

export default function CreateTreePage() {
  const currentUser = useAuthStore((state) => state.user);
  const setCurrentTree = useFamilyTreeStore((state) => state.setCurrentTree);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    founderName: '',
    isPublic: false,
  });
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const treeId = generateUUID();
      const memberId = generateUUID();

      // Create founder member
      const founder = {
        id: memberId,
        userId: currentUser?.id,
        treeId,
        name: formData.founderName,
        gender: 'male',
        generation: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Create tree
      const tree = {
        id: treeId,
        userId: currentUser?.id,
        name: formData.name,
        description: formData.description,
        founderId: memberId,
        memberCount: 1,
        isPublic: formData.isPublic,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Save to storage
      await storageUtils.addFamilyTree(tree);
      await storageUtils.addFamilyMember(treeId, founder);

      setCurrentTree(tree as any);
      navigate(`/tree/${treeId}`);
    } catch (err) {
      console.error('Error creating tree:', err);
      alert('Gagal membuat silsilah. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">Buat Silsilah Baru</h1>

          <form onSubmit={handleCreate} className="bg-white rounded-lg shadow p-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nama Silsilah *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="Contoh: Keluarga Besar Ahmad"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Deskripsi
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                rows={4}
                placeholder="Deskripsikan silsilah keluarga Anda..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nama Nenek Moyang/Pendiri *
              </label>
              <input
                type="text"
                required
                value={formData.founderName}
                onChange={(e) => setFormData({ ...formData, founderName: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="Nama orang pertama di silsilah ini"
              />
              <p className="text-sm text-gray-500 mt-2">
                Ini adalah titik awal dari silsilah keluarga Anda
              </p>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isPublic"
                checked={formData.isPublic}
                onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="isPublic" className="ml-2 text-sm font-semibold text-gray-700 cursor-pointer">
                Jadikan silsilah ini publik
              </label>
              <p className="text-sm text-gray-500 ml-2">(orang lain dapat melihat)</p>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-50 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? 'Membuat...' : 'Buat Silsilah'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
