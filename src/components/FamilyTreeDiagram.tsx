import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FamilyMember, Marriage } from '../types';

interface FamilyTreeDiagramProps {
  members: FamilyMember[];
  marriages: Marriage[];
  founderId: string;
  onEditMember?: (member: FamilyMember) => void;
  onDeleteMember?: (memberId: string) => void;
  onAddChild?: (parentId: string) => void;
  onEditMarriage?: (marriage: Marriage) => void;
  onDeleteMarriage?: (marriageId: string) => void;
}

/**
 * Family Tree Diagram - Custom Visualization
 * Menampilkan silsilah dengan:
 * - Layout per generasi
 * - Support perkawinan ganda
 * - WhatsApp integration
 * - CRUD operations
 */
export default function FamilyTreeDiagram({
  members,
  marriages,
  onEditMember,
  onDeleteMember,
  onAddChild,
  onEditMarriage,
  onDeleteMarriage,
}: FamilyTreeDiagramProps) {
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [expandedGenerations, setExpandedGenerations] = useState<Set<number>>(new Set([0, 1]));
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setOpenMenuId(null);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Group members by generation
  const membersByGeneration = useMemo(() => {
    return members.reduce((acc, member) => {
      if (!acc[member.generation]) {
        acc[member.generation] = [];
      }
      acc[member.generation].push(member);
      return acc;
    }, {} as Record<number, FamilyMember[]>);
  }, [members]);

  const maxGeneration = useMemo(() => {
    return Math.max(...Object.keys(membersByGeneration).map(Number), 0);
  }, [membersByGeneration]);

  const generationLabels: Record<number, string> = {
    0: 'Leluhur',
    1: 'Anak',
    2: 'Cucu/ Putu',
    3: 'Cicit/ Buyut',
    4: 'Canggah',
    5: 'Wareng',
    6: 'Udhek-Udhek',
    7: 'Gantung Siwur',
    8: 'Gropak Senthe',
    9: 'Debog Bosok',
    10: 'Galih Asem',
    11: 'Gropak waton',
    12: 'Cendheng',
    13: 'Giyeng',
    14: 'Cumpleng',
    15: 'Ampleng',
    16: 'Menyaman',
    17: 'Menya-menya',
    18: 'Trah tumerah',
  };

  const getGenerationLabel = (gen: number) => {
    if (generationLabels[gen]) {
      return generationLabels[gen];
    }
    return 'Lanjut...';
  };

  // Get marriages for a member
  const getMarriagesForMember = (memberId: string) => {
    return marriages.filter(
      (m) => m.spouse1Id === memberId || m.spouse2Id === memberId
    );
  };

  // Get spouse name
  const getSpouseName = (marriage: Marriage, memberId: string) => {
    const spouseId = marriage.spouse1Id === memberId ? marriage.spouse2Id : marriage.spouse1Id;
    return members.find((m) => m.id === spouseId)?.name || 'Unknown';
  };

  // Get children of a couple
  const getChildrenOfMarriage = (marriage: Marriage) => {
    return members.filter((m) => marriage.children.includes(m.id));
  };

  // Get children of a single member (if not married)
  const getChildrenOfMember = (memberId: string) => {
    return members.filter((m) => m.parentId === memberId);
  };

  const toggleGeneration = (gen: number) => {
    const newExpanded = new Set(expandedGenerations);
    if (newExpanded.has(gen)) {
      newExpanded.delete(gen);
    } else {
      newExpanded.add(gen);
    }
    setExpandedGenerations(newExpanded);
  };

  // Render member card
  const MemberCard = ({ member }: { member: FamilyMember }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className={`
        bg-white rounded-2xl border-2 transition-all duration-300 cursor-pointer overflow-hidden shadow-lg hover:shadow-xl
        ${selectedMember?.id === member.id
          ? 'border-primary-400 shadow-2xl ring-4 ring-primary-200'
          : 'border-primary-200 hover:border-primary-300'
        }
      `}
      onClick={() => setSelectedMember(member)}
    >
      {/* Photo */}
      {member.photoURL ? (
        <motion.div
          className="relative overflow-hidden"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src={member.photoURL}
            alt={member.name}
            className="w-full h-24 object-cover"
          />
        </motion.div>
      ) : (
        <div className="w-full h-24 bg-gradient-to-br from-primary-200 to-secondary-200 flex items-center justify-center text-4xl">
          {member.gender === 'male' ? '👨' : '👩'}
        </div>
      )}

      <div className="p-3">
        {/* Name with Badges */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="font-bold text-gray-800 text-sm truncate flex-1">{member.name}</p>
          <div className="flex items-center gap-2">
            {member.familyRole === 'menantu' && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 whitespace-nowrap">
                💍 Menantu
              </span>
            )}
            {member.isDeceased && (
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${
                member.deceasedAs === 'almarhum'
                  ? 'bg-gray-200 text-gray-700'
                  : 'bg-gray-200 text-gray-700'
              }`}>
                {member.deceasedAs === 'almarhum' ? '🙏 Alm.' : '🙏 Almh.'}
              </span>
            )}
          </div>
        </div>

        {/* Gender & Age */}
        <p className="text-xs text-gray-600">
          {member.gender === 'male' ? '♂️ Laki-laki' : '♀️ Perempuan'}
        </p>

        {/* Birth Date */}
        {member.birthDate && (
          <p className="text-xs text-gray-500">📅 {member.birthDate}</p>
        )}

        {/* Death Date */}
        {member.deathDate && (
          <p className="text-xs text-red-600">☠️ {member.deathDate}</p>
        )}

        {/* WhatsApp */}
        {member.whatsappNumber && !member.isDeceased && (
          <a
            href={`https://wa.me/${member.whatsappNumber.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 transition"
            title={member.whatsappNumber}
          >
            📱 WhatsApp
          </a>
        )}

        {/* Actions */}
        <div className="flex gap-1 mt-2 text-xs relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedMember(member);
            }}
            className="flex-1 bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition"
          >
            Detail
          </button>
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenuId(openMenuId === member.id ? null : member.id);
              }}
              className="bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600 transition"
            >
              ⋮
            </button>
            {openMenuId === member.id && (
              <div className="absolute bottom-full right-0 mb-1 bg-white border border-gray-300 rounded shadow-lg z-10 min-w-24">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditMember?.(member);
                    setOpenMenuId(null);
                  }}
                  className="w-full text-left px-3 py-2 text-xs hover:bg-gray-100 transition"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddChild?.(member.id);
                    setOpenMenuId(null);
                  }}
                  className="w-full text-left px-3 py-2 text-xs hover:bg-gray-100 transition"
                >
                  👶 +Anak
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm(`Hapus ${member.name}?`)) {
                      onDeleteMember?.(member.id);
                    }
                    setOpenMenuId(null);
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-red-600 hover:bg-gray-100 transition"
                >
                  🗑️ Hapus
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="w-full bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Diagram Silsilah</h2>

      {/* Legend */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg text-sm text-gray-700">
        <p className="font-semibold mb-2">📌 Panduan:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Klik pada anggota untuk melihat detail</li>
          <li>Tombol <strong>Edit</strong> untuk mengubah data</li>
          <li>Tombol <strong>+Anak</strong> untuk tambah anak</li>
          <li>Klik WhatsApp untuk hubungi langsung</li>
        </ul>
      </div>

      {/* Generasi View */}
      <div className="space-y-8">
        {Array.from({ length: maxGeneration + 1 }).map((_, gen) => {
          const generationMembers = membersByGeneration[gen] || [];
          const isExpanded = expandedGenerations.has(gen);

          if (generationMembers.length === 0) return null;

          return (
            <div key={gen}>
              {/* Generasi Header */}
              <div
                className="flex items-center gap-3 cursor-pointer mb-4"
                onClick={() => toggleGeneration(gen)}
              >
                <button className="text-2xl">
                  {isExpanded ? '▼' : '▶'}
                </button>
                <h3 className="text-lg font-bold text-gray-800">
                  Generasi {gen}. {getGenerationLabel(gen)}
                </h3>
                <span className="text-sm text-gray-600">({generationMembers.length} orang)</span>
              </div>

              {/* Members Grid */}
              {isExpanded && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8 pl-8">
                  {generationMembers.map((member) => {
                    const memberMarriages = getMarriagesForMember(member.id);

                    return (
                      <div key={member.id}>
                        {/* Member Card */}
                        <MemberCard member={member} />

                        {/* Marriages */}
                        {memberMarriages.length > 0 && (
                          <div className="mt-4 space-y-3 pl-4 border-l-2 border-pink-400">
                            {memberMarriages.map((marriage, idx) => {
                              const spouseName = getSpouseName(marriage, member.id);
                              const children = getChildrenOfMarriage(marriage);

                              return (
                                <div key={marriage.id} className="text-sm">
                                  <div className="flex items-center justify-between bg-pink-50 p-2 rounded border border-pink-200">
                                    <div className="flex-1">
                                      <p className="font-semibold text-gray-800">💍 Perkawinan {idx + 1}</p>
                                      <p className="text-xs text-gray-600">dengan: {spouseName}</p>
                                      {marriage.marriageDate && (
                                        <p className="text-xs text-gray-500">📅 {marriage.marriageDate}</p>
                                      )}
                                      {marriage.divorceDate && (
                                        <p className="text-xs text-red-600">
                                          ❌ {marriage.divorceType === 'cerai-hidup' ? 'Cerai Hidup' : 'Cerai Mati'} ({marriage.divorceDate})
                                        </p>
                                      )}
                                    </div>
                                    <div className="flex gap-1">
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          onEditMarriage?.(marriage);
                                        }}
                                        className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600"
                                      >
                                        Edit
                                      </button>
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (window.confirm('Hapus catatan perkawinan ini?')) {
                                            onDeleteMarriage?.(marriage.id);
                                          }
                                        }}
                                        className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600"
                                      >
                                        Hapus
                                      </button>
                                    </div>
                                  </div>

                                  {/* Children of this marriage */}
                                  {children.length > 0 && (
                                    <div className="mt-2 ml-2 p-2 bg-blue-50 rounded border-l-2 border-blue-300">
                                      <p className="text-xs font-semibold text-gray-700 mb-1">👶 Anak-anak:</p>
                                      {children.map((child) => (
                                        <div
                                          key={child.id}
                                          className="text-xs text-blue-700 cursor-pointer hover:text-blue-900 hover:underline"
                                          onClick={() => setSelectedMember(child)}
                                        >
                                          • {child.name}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* Children without marriage */}
                        {memberMarriages.length === 0 && getChildrenOfMember(member.id).length > 0 && (
                          <div className="mt-4 p-2 bg-blue-50 rounded border border-blue-200 text-xs">
                            <p className="font-semibold text-gray-700 mb-1">👶 Anak-anak:</p>
                            {getChildrenOfMember(member.id).map((child) => (
                              <div
                                key={child.id}
                                className="text-blue-700 cursor-pointer hover:text-blue-900 hover:underline"
                                onClick={() => setSelectedMember(child)}
                              >
                                • {child.name}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Detail Panel */}
      {selectedMember && (
        <div className="mt-8 pt-8 border-t-4 border-blue-300 bg-blue-50 p-6 rounded-lg">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-gray-800">Detail Anggota</h3>
            <button
              onClick={() => setSelectedMember(null)}
              className="text-2xl text-gray-600 hover:text-gray-800"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Photo */}
            <div className="flex flex-col items-center">
              {selectedMember.photoURL ? (
                <img
                  src={selectedMember.photoURL}
                  alt={selectedMember.name}
                  className="w-40 h-40 rounded-full object-cover border-4 border-blue-600"
                />
              ) : (
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-200 to-purple-200 flex items-center justify-center text-8xl">
                  {selectedMember.gender === 'male' ? '👨' : '👩'}
                </div>
              )}
              <div className="mt-4 space-y-2 w-full">
                <button
                  onClick={() => {
                    onEditMember?.(selectedMember);
                    setSelectedMember(null);
                  }}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => onAddChild?.(selectedMember.id)}
                  className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
                >
                  👶 Tambah Anak
                </button>
              </div>
            </div>

            {/* Right: Information */}
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 font-semibold">Nama</p>
                <p className="text-xl font-bold text-gray-800">{selectedMember.name}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Jenis Kelamin</p>
                  <p className="text-lg font-bold text-gray-800">
                    {selectedMember.gender === 'male' ? '👨 Laki-laki' : '👩 Perempuan'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Generasi</p>
                  <p className="text-lg font-bold text-gray-800">
                    Generasi {selectedMember.generation}. {getGenerationLabel(selectedMember.generation)}
                  </p>
                </div>
              </div>

              {selectedMember.familyRole && (
                <div className="mt-4">
                  <p className="text-sm text-gray-600 font-semibold">Status Keluarga</p>
                  <p className="text-lg font-bold text-purple-700">
                    {selectedMember.familyRole === 'menantu' ? '💍 Menantu' : selectedMember.familyRole}
                  </p>
                </div>
              )}

              {selectedMember.birthDate && (
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Tanggal Lahir</p>
                  <p className="text-lg text-gray-800">📅 {selectedMember.birthDate}</p>
                </div>
              )}

              {selectedMember.deathDate && (
                <div className="bg-red-100 p-3 rounded-lg">
                  <p className="text-sm text-gray-600 font-semibold">Tanggal Meninggal</p>
                  <p className="text-lg text-red-700">☠️ {selectedMember.deathDate}</p>
                </div>
              )}

              {selectedMember.whatsappNumber && (
                <div className="bg-green-100 p-3 rounded-lg">
                  <p className="text-sm text-gray-600 font-semibold">WhatsApp</p>
                  <div className="flex items-center gap-2 mt-2">
                    <p className="text-lg font-bold text-green-700">{selectedMember.whatsappNumber}</p>
                    <a
                      href={`https://wa.me/${selectedMember.whatsappNumber.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                    >
                      💬 Hubungi
                    </a>
                  </div>
                </div>
              )}

              {selectedMember.notes && (
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Catatan</p>
                  <p className="text-gray-800 italic">{selectedMember.notes}</p>
                </div>
              )}
            </div>
          </div>

          {/* Relationships */}
          {(selectedMember.spouseIds?.length || 0) > 0 && (
            <div className="mt-6 p-4 bg-white rounded-lg border-2 border-pink-300">
              <h4 className="font-semibold text-gray-800 mb-3">💍 Riwayat Perkawinan</h4>
              <div className="space-y-2">
                {getMarriagesForMember(selectedMember.id).map((marriage, idx) => {
                  const spouse = members.find(
                    (m) =>
                      m.id === (marriage.spouse1Id === selectedMember.id ? marriage.spouse2Id : marriage.spouse1Id)
                  );
                  return (
                    <div key={marriage.id} className="text-sm bg-pink-50 p-3 rounded">
                      <p className="font-semibold">
                        Perkawinan {idx + 1}: {spouse?.name}
                      </p>
                      {marriage.marriageDate && <p className="text-gray-600">📅 {marriage.marriageDate}</p>}
                      {marriage.divorceDate && (
                        <p className="text-red-600">
                          {marriage.divorceType === 'cerai-hidup' ? 'Cerai Hidup' : 'Cerai Mati'} ({marriage.divorceDate})
                        </p>
                      )}
                      {marriage.children.length > 0 && (
                        <p className="text-gray-700 mt-1">
                          👶 Anak: {marriage.children.map((cId) => members.find((m) => m.id === cId)?.name).join(', ')}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Parent Info */}
          {selectedMember.parentId && (
            <div className="mt-6 p-4 bg-white rounded-lg border-2 border-blue-300">
              <h4 className="font-semibold text-gray-800 mb-2">👨‍👩‍👧 Orangtua</h4>
              {members.find((m) => m.id === selectedMember.parentId) && (
                <button
                  onClick={() =>
                    setSelectedMember(members.find((m) => m.id === selectedMember.parentId) || null)
                  }
                  className="text-blue-600 hover:text-blue-800 hover:underline font-semibold"
                >
                  {members.find((m) => m.id === selectedMember.parentId)?.name}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
