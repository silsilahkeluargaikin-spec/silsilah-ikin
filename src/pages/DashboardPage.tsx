import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, useFamilyTreeStore } from '../store';
import { storageUtils } from '../utils/storage';
import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const currentUser = useAuthStore((state) => state.user);
  const trees = useFamilyTreeStore((state) => state.trees);
  const setTrees = useFamilyTreeStore((state) => state.setTrees);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadTrees = async () => {
      const savedTrees = await storageUtils.getFamilyTrees();
      setTrees(savedTrees);
    };
    loadTrees();
  }, [setTrees]);

  const filteredTrees = trees.filter((tree) =>
    tree.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const familyName = currentUser?.displayName?.split(' ')[0] || 'Keluarga';

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-200 to-secondary-200 transform rotate-12 scale-150"></div>
        </div>

        <div className="relative container mx-auto px-6 py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl lg:text-7xl font-bold text-primary-800 mb-6 leading-tight">
              Silsilah Keluarga {familyName}
            </h1>
            <p className="text-xl lg:text-2xl text-primary-600 mb-12 leading-relaxed">
              Pelihara dan bagikan sejarah keluarga Anda dengan indah dan bermakna
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/tree')}
                className="px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:bg-primary-700 transition-colors flex items-center gap-3"
              >
                🔍 Lihat Silsilah
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/tree/create')}
                className="px-8 py-4 bg-accent-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:bg-accent-600 transition-colors flex items-center gap-3"
              >
                ➕ Tambah Anggota
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      {trees.length > 0 && (
        <section className="py-16 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            >
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">{trees.length}</div>
                <div className="text-primary-500 font-medium">Silsilah</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary-600 mb-2">
                  {trees.reduce((acc, tree) => acc + (tree.memberCount || 0), 0)}
                </div>
                <div className="text-secondary-500 font-medium">Anggota</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-600 mb-2">
                  {trees.filter(tree => tree.isPublic).length}
                </div>
                <div className="text-accent-500 font-medium">Publik</div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Trees Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-800 mb-4">
              Silsilah Keluarga Anda
            </h2>
            <p className="text-lg text-primary-600 max-w-2xl mx-auto">
              Kelola dan eksplorasi pohon keluarga yang telah Anda buat
            </p>
          </motion.div>

          {/* Search Bar */}
          {trees.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="max-w-md mx-auto mb-12"
            >
              <input
                type="text"
                placeholder="Cari silsilah..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-3 border-2 border-primary-200 rounded-xl focus:outline-none focus:border-primary-400 bg-white/80 backdrop-blur-sm shadow-sm"
              />
            </motion.div>
          )}

          {/* Trees Grid */}
          {filteredTrees.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredTrees.map((tree, index) => (
                <motion.div
                  key={tree.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border border-primary-100"
                  onClick={() => navigate(`/tree/${tree.id}`)}
                >
                  {tree.photoURL && (
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={tree.photoURL}
                        alt={tree.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary-800 mb-2">{tree.name}</h3>
                    <p className="text-primary-600 text-sm mb-4 line-clamp-2">
                      {tree.description || 'Tidak ada deskripsi'}
                    </p>
                    <div className="flex justify-between text-sm text-primary-500 mb-4">
                      <span>👥 {tree.memberCount} anggota</span>
                      <span>{tree.isPublic ? '🌍 Publik' : '🔒 Pribadi'}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/tree/${tree.id}`);
                      }}
                      className="w-full bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors"
                    >
                      Buka Silsilah
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center py-20 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-primary-100 max-w-2xl mx-auto"
            >
              <div className="text-6xl mb-6">🌳</div>
              <h3 className="text-2xl font-bold text-primary-800 mb-4">
                {searchTerm ? 'Tidak ada silsilah yang cocok' : 'Belum ada silsilah'}
              </h3>
              <p className="text-primary-600 mb-8">
                {searchTerm
                  ? 'Coba kata kunci yang berbeda'
                  : 'Mulai buat silsilah keluarga pertama Anda'
                }
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/tree/create')}
                className="bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary-700 transition-colors shadow-lg"
              >
                Buat Silsilah Pertama
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}