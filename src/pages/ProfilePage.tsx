import { useState, useRef } from 'react';
import { useAuthStore } from '../store';
import { photoUtils, storageUtils } from '../utils/storage';
import Navbar from '../components/Navbar';

export default function ProfilePage() {
  const currentUser = useAuthStore((state) => state.user);
  const [photoPreview, setPhotoPreview] = useState(currentUser?.photoURL);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64 = await photoUtils.fileToBase64(file);
        setPhotoPreview(base64);
        
        // Save to localStorage
        photoUtils.savePhotoToLocalStorage(`user_${currentUser?.id}`, base64);
        
        // Update user data in localStorage
        const userData = storageUtils.getUserData();
        if (userData) {
          userData.photoURL = base64;
          storageUtils.saveUserData(userData);
        }
      } catch (err) {
        console.error('Error uploading photo:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">Profil Saya</h1>

          <div className="bg-white rounded-lg shadow p-8">
            {/* Photo Section */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt={currentUser?.displayName}
                    className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-blue-200 border-4 border-blue-500 flex items-center justify-center text-4xl text-blue-700">
                    {currentUser?.displayName?.slice(0, 2).toUpperCase() || 'GM'}
                  </div>
                )}
                <button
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
              <p className="text-sm text-gray-500 mt-2">Klik kamera untuk ubah foto</p>
            </div>

            {/* User Info */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={currentUser?.displayName}
                  disabled
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={currentUser?.email}
                  disabled
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ID Pengguna
                </label>
                <input
                  type="text"
                  value={currentUser?.id}
                  disabled
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-100 text-gray-600 font-mono text-sm"
                />
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-sm text-gray-700">
                  <strong>Fitur Edit Profil</strong> akan tersedia segera. Saat ini Anda dapat mengubah foto profil.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
