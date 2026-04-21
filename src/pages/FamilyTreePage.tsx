import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { storageUtils } from '../utils/storage';
import Navbar from '../components/Navbar';
import FamilyTreeDiagram from '../components/FamilyTreeDiagram';
import MemberForm from '../components/MemberForm';
import MarriageForm from '../components/MarriageForm';
import { FamilyMember, Marriage } from '../types';

export default function FamilyTreePage() {
  const { treeId } = useParams<{ treeId: string }>();
  const navigate = useNavigate();
  
  const [tree, setTree] = useState<any>(null);
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [marriages, setMarriages] = useState<Marriage[]>([]);
  const [showMemberForm, setShowMemberForm] = useState(false);
  const [showMarriageForm, setShowMarriageForm] = useState(false);
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [selectedMarriage, setSelectedMarriage] = useState<Marriage | null>(null);
  const [selectedParentId, setSelectedParentId] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadTreeData = async () => {
      if (!treeId) return;

      // Load tree data from storage
      const allTrees = await storageUtils.getFamilyTrees();
      const currentTree = allTrees.find((t: any) => t.id === treeId);

      if (!currentTree) {
        navigate('/dashboard');
        return;
      }

      setTree(currentTree);

      // Load members
      const treeMembers = await storageUtils.getTreeMembers(treeId);
      setMembers(treeMembers);

      setLoading(false);
    };

    loadTreeData();
  }, [treeId, navigate]);

  const handleAddMember = (parentId?: string) => {
    console.log('handleAddMember called with parentId:', parentId);
    setSelectedMember(null);
    setSelectedParentId(parentId);
    setShowMemberForm(true);
  };

  const handleEditMember = (member: FamilyMember) => {
    setSelectedMember(member);
    setSelectedParentId(undefined);
    setShowMemberForm(true);
  };

  const handleDeleteMember = async (memberId: string) => {
    if (window.confirm('Yakin ingin menghapus anggota ini?')) {
      const updatedMembers = members.filter((m) => m.id !== memberId);
      await storageUtils.saveFamilyMembers(treeId || '', updatedMembers);
      setMembers(updatedMembers);
    }
  };

  const handleSaveMember = async (member: FamilyMember) => {
    try {
      if (selectedMember) {
        await storageUtils.updateFamilyMember(treeId || '', member.id, member);
        setMembers(members.map((m) => (m.id === member.id ? member : m)));
      } else {
        await storageUtils.addFamilyMember(treeId || '', member);
        setMembers([...members, member]);
      }
      setShowMemberForm(false);
      setSelectedMember(null);
    } catch (error) {
      console.error('Error saving member:', error);
      alert('Gagal menyimpan anggota. Silahkan coba lagi.');
    }
  };

  const handleAddMarriage = () => {
    setSelectedMarriage(null);
    setShowMarriageForm(true);
  };

  const handleEditMarriage = (marriage: Marriage) => {
    setSelectedMarriage(marriage);
    setShowMarriageForm(true);
  };

  const handleDeleteMarriage = (marriageId: string) => {
    if (window.confirm('Yakin ingin menghapus catatan perkawinan ini?')) {
      const updatedMarriages = marriages.filter((m) => m.id !== marriageId);
      setMarriages(updatedMarriages);
    }
  };

  const handleSaveMarriage = (marriage: Marriage) => {
    if (selectedMarriage) {
      setMarriages(marriages.map((m) => (m.id === marriage.id ? marriage : m)));
    } else {
      setMarriages([...marriages, marriage]);
    }
    setShowMarriageForm(false);
    setSelectedMarriage(null);
  };

  const handlePrivacyChange = async (isPublic: boolean) => {
    const updatedTree = { ...tree, isPublic, updatedAt: new Date() };
    setTree(updatedTree);
    await storageUtils.updateFamilyTree(treeId || '', updatedTree);
    setSettingsOpen(false);
    alert(`Silsilah berhasil diubah menjadi ${isPublic ? 'Publik' : 'Pribadi'}`);
  };

  // Filter members berdasarkan search term
  const filteredMembers = searchTerm.trim() === '' 
    ? members 
    : members.filter((member) =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  if (!tree) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <p className="text-gray-600">Silsilah tidak ditemukan</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-800">{tree.name}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                tree.isPublic 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-blue-100 text-blue-700'
              }`}>
                {tree.isPublic ? '🌍 Publik' : '🔒 Pribadi'}
              </span>
            </div>
            <p className="text-gray-600 mt-1">{tree.description}</p>
          </div>
          <div className="flex gap-3">
            {/* Settings Menu */}
            <div className="relative">
              <button
                onClick={() => setSettingsOpen(!settingsOpen)}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-700 transition flex items-center gap-2"
              >
                ⚙️ Pengaturan
                <span className="text-lg">{settingsOpen ? '▲' : '▼'}</span>
              </button>

              {settingsOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg overflow-hidden z-20">
                  <div className="p-4 border-b">
                    <h3 className="font-semibold text-gray-800 mb-3">Privasi Silsilah</h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => handlePrivacyChange(false)}
                        className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition ${
                          !tree.isPublic
                            ? 'bg-blue-100 text-blue-700 border-2 border-blue-600'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-2 border-gray-200'
                        }`}
                      >
                        🔒 Pribadi
                        <p className="text-xs font-normal text-gray-600 mt-1">
                          Hanya Anda yang bisa melihat silsilah ini
                        </p>
                      </button>
                      <button
                        onClick={() => handlePrivacyChange(true)}
                        className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition ${
                          tree.isPublic
                            ? 'bg-green-100 text-green-700 border-2 border-green-600'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-2 border-gray-200'
                        }`}
                      >
                        🌍 Publik
                        <p className="text-xs font-normal text-gray-600 mt-1">
                          Semua orang bisa melihat silsilah ini
                        </p>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => handleAddMember()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              + Anggota
            </button>
            <button
              onClick={handleAddMarriage}
              className="bg-pink-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-pink-700 transition"
            >
              + Perkawinan
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Diagram */}
          <div className="lg:col-span-2">
            {/* Search Box */}
            {members.length > 0 && (
              <div className="mb-4">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="🔍 Cari anggota keluarga..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                    {searchTerm && (
                      <button
                        onClick={() => setSearchTerm('')}
                        className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                        title="Hapus pencarian"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
                {searchTerm && (
                  <p className="text-sm text-gray-600 mt-2">
                    Ditemukan {filteredMembers.length} dari {members.length} anggota
                  </p>
                )}
              </div>
            )}

            {filteredMembers.length > 0 ? (
              <FamilyTreeDiagram
                members={filteredMembers}
                marriages={marriages}
                founderId={tree.founderId}
                onEditMember={handleEditMember}
                onDeleteMember={handleDeleteMember}
                onAddChild={handleAddMember}
                onEditMarriage={handleEditMarriage}
                onDeleteMarriage={handleDeleteMarriage}
              />
            ) : members.length > 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-500 text-lg mb-4">
                  Tidak ada anggota yang cocok dengan "{searchTerm}"
                </p>
                <button
                  onClick={() => setSearchTerm('')}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Lihat Semua Anggota
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-gray-500 text-lg mb-4">Belum ada anggota keluarga</p>
                <button
                  onClick={() => handleAddMember()}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Tambah Anggota Pertama
                </button>
              </div>
            )}
          </div>

          {/* Stats & Info */}
          <div>
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Statistik</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Total Anggota:</span>
                  <span className="font-bold">{members.length}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Laki-laki:</span>
                  <span className="font-bold">{members.filter((m) => m.gender === 'male').length}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Perempuan:</span>
                  <span className="font-bold">{members.filter((m) => m.gender === 'female').length}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Generasi:</span>
                  <span className="font-bold">
                    {Math.max(...members.map((m) => m.generation), 0) + 1}
                  </span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Perkawinan:</span>
                  <span className="font-bold">{marriages.length}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Aksi Cepat</h3>
              <div className="space-y-2">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-600 transition"
                >
                  ← Kembali ke Dashboard
                </button>
                <button
                  onClick={async () => {
                    const updatedTree = { ...tree, updatedAt: new Date() };
                    await storageUtils.updateFamilyTree(treeId || '', updatedTree);
                    alert('Silsilah berhasil diperbarui');
                  }}
                  className="w-full bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  💾 Simpan
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      {showMemberForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <MemberForm
                treeId={treeId || ''}
                member={selectedMember || undefined}
                parentId={selectedParentId}
                maxGeneration={Math.max(...members.map((m) => m.generation), 0)}
                onSave={handleSaveMember}
                onCancel={() => {
                  setShowMemberForm(false);
                  setSelectedMember(null);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {showMarriageForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <MarriageForm
                treeId={treeId || ''}
                members={members}
                marriage={selectedMarriage || undefined}
                onSave={handleSaveMarriage}
                onCancel={() => {
                  setShowMarriageForm(false);
                  setSelectedMarriage(null);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
