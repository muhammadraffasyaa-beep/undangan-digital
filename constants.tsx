
import { Template, InvitationData } from './types';

export const THEMES: Template[] = [
  {
    id: 'elegant-classic',
    name: 'Elegant Classic',
    bgColor: 'bg-[#fffcf7]',
    textColor: 'text-gray-800',
    accentColor: 'text-[#d4af37]',
    fontClass: 'font-serif'
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    bgColor: 'bg-white',
    textColor: 'text-slate-900',
    accentColor: 'text-indigo-600',
    fontClass: 'font-sans'
  },
  {
    id: 'romantic-pink',
    name: 'Romantic Pink',
    bgColor: 'bg-pink-50',
    textColor: 'text-rose-900',
    accentColor: 'text-rose-500',
    fontClass: 'font-script'
  },
  {
    id: 'midnight-gold',
    name: 'Midnight Gold',
    bgColor: 'bg-slate-900',
    textColor: 'text-slate-100',
    accentColor: 'text-amber-400',
    fontClass: 'font-serif'
  }
];

export const PRESET_COVERS = [
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1465495910483-0d758909db5b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=800'
];

export const INITIAL_DATA: InvitationData = {
  type: 'wedding',
  title: 'Pernikahan Impian',
  hostName: 'Keluarga Bapak Ahmad & Keluarga Bapak Budi',
  guestOfHonor: 'Andi & Budi',
  bride: {
    name: 'Andi',
    fullName: 'Andini Putri Pratama',
    parentFather: 'Bpk. Ahmad Suherman',
    parentMother: 'Ibu Siti Aminah',
    photoUrl: 'https://images.unsplash.com/photo-1549333106-69a031d3fa6c?auto=format&fit=crop&q=80&w=400',
    igUsername: '@andini.putri'
  },
  groom: {
    name: 'Budi',
    fullName: 'Budi Santoso',
    parentFather: 'Bpk. Herman Santoso',
    parentMother: 'Ibu Ratna Sari',
    photoUrl: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=400',
    igUsername: '@budi.santoso'
  },
  date: '2025-12-25',
  time: '09:00',
  receptionTime: '11:00',
  location: 'Gedung Serbaguna Jakarta, Jl. Gatot Subroto No. 123',
  description: 'Maha suci Allah yang telah menciptakan mahluk-Nya berpasang-pasangan. Ya Allah, bimbinglah kami untuk senantiasa taat kepada-Mu dalam menjalani kehidupan berumah tangga.',
  themeColor: '#d4af37',
  fontFamily: 'elegant-classic',
  imageUrl: PRESET_COVERS[0],
  musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  gallery: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1465495910483-0d758909db5b?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=600'
  ],
  bankAccounts: [
    { bankName: 'BCA', accountNumber: '1234567890', accountHolder: 'Andini Putri' },
    { bankName: 'Mandiri', accountNumber: '0987654321', accountHolder: 'Budi Santoso' }
  ],
  ucapan: [
    { id: '1', name: 'Bapak Budi', text: 'Selamat menempuh hidup baru untuk Andi dan Budi. Semoga menjadi keluarga yang sakinah mawaddah warahmah.', attendance: 'hadir', guestCount: 2, timestamp: 'Baru saja' },
    { id: '2', name: 'Siti Rohmah', text: 'Happy wedding ya guys! Langgeng terus sampai maut memisahkan.', attendance: 'hadir', guestCount: 1, timestamp: '1 jam lalu' }
  ]
};
