# DermaSight AI - Diagnosis Lesi Kulit dengan AI

Aplikasi web untuk diagnosis lesi kulit menggunakan teknologi AI. Dibangun dengan Next.js 14, TypeScript, Tailwind CSS, dan shadcn/ui.

## 🚀 Fitur Utama

### Untuk Pasien
- **Upload & Diagnosis**: Upload foto lesi kulit dan dapatkan diagnosis AI
- **Chat dengan AI**: Tanya jawab dengan AI untuk informasi penyakit lebih lanjut
- **Riwayat Diagnosis**: Lihat semua diagnosis sebelumnya dengan pagination
- **Konsultasi**: Chat dan video call dengan dokter spesialis kulit
- **Booking RS**: Booking appointment di rumah sakit atau teledermatology
- **Resep Obat**: Lihat dan kelola resep dari dokter
- **Profil**: Kelola informasi pribadi dan pengaturan

### Untuk Admin/Dokter
- **Dashboard**: Monitor semua kasus diagnosis
- **Manajemen Kasus**: Lihat detail dan status setiap kasus
- **Statistik**: Analisis performa sistem dan penggunaan

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Query (TanStack Query)
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React
- **Notifications**: Sonner

## 📁 Struktur Project

```
src/
├── app/                    # App Router pages
│   ├── admin/             # Admin dashboard
│   ├── booking/           # Hospital booking
│   ├── consultation/      # Doctor consultation
│   ├── history/           # Diagnosis history
│   ├── profile/           # User profile
│   └── page.tsx           # Main diagnosis page
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components
│   ├── uploader.tsx      # Image upload component
│   ├── diagnosis-result.tsx # Diagnosis display
│   └── case-list.tsx     # Case history list
├── lib/                  # Utilities and configurations
│   ├── api.ts           # API client functions
│   ├── schemas.ts       # Zod validation schemas
│   └── utils.ts         # Utility functions
├── providers/            # React providers
│   └── query-provider.tsx # React Query provider
└── types/               # TypeScript type definitions
    └── index.ts         # Main type definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

1. Clone repository
```bash
git clone <repository-url>
cd ai-innovation-challenge
```

2. Install dependencies
```bash
npm install
```

3. Setup environment variables
```bash
cp .env.example .env.local
```

4. Run development server
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## 🔧 Konfigurasi

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### API Endpoints
Aplikasi ini mengharapkan backend FastAPI dengan endpoint berikut:

- `POST /upload` - Upload gambar dan dapatkan diagnosis
- `GET /cases` - Ambil daftar kasus dengan pagination
- `GET /cases/{id}` - Ambil detail kasus
- `GET /hospitals` - Ambil daftar rumah sakit
- `GET /doctors` - Ambil daftar dokter
- `POST /consultations` - Booking konsultasi
- `POST /bookings` - Booking rumah sakit

## 🎨 UI/UX Features

### Accessibility
- ✅ Keyboard navigation
- ✅ Screen reader support
- ✅ Focus management
- ✅ ARIA labels
- ✅ Color contrast compliance

### Responsive Design
- ✅ Mobile-first approach
- ✅ Tablet optimization
- ✅ Desktop experience
- ✅ Touch-friendly interactions

### User Experience
- ✅ Loading states
- ✅ Error handling
- ✅ Toast notifications
- ✅ Form validation
- ✅ Image preview
- ✅ Drag & drop upload

## 📱 Pages Overview

### 1. Diagnosis Page (`/`)
- Upload foto lesi kulit
- Preview gambar sebelum upload
- Hasil diagnosis dengan confidence score
- Heatmap visualization
- Educational content (gejala, pengobatan, pencegahan)
- Chat dengan AI untuk informasi lebih lanjut
- Action buttons untuk konsultasi, booking, dan resep

### 2. History Page (`/history`)
- Daftar semua diagnosis sebelumnya
- Search dan filter functionality
- Pagination
- Quick actions untuk setiap kasus

### 3. Consultation Page (`/consultation`)
- Chat consultation interface
- Video call preparation
- Doctor selection
- Appointment scheduling

### 4. Booking Page (`/booking`)
- Hospital selection
- In-person vs teledermatology options
- Booking forms
- Schedule management

### 5. Prescription Page (`/prescription`)
- Lihat resep obat dari dokter
- Detail obat-obatan dan dosis
- Instruksi penggunaan
- Informasi konsultasi
- Download dan print resep

### 6. Profile Page (`/profile`)
- Personal information management
- Usage statistics
- Notification settings
- Security settings
- Help center

### 7. Admin Page (`/admin`)
- Dashboard dengan statistik
- Case management table
- Search dan filter
- Pagination

## 🔒 Security & Performance

### Security
- Input validation dengan Zod
- File type validation
- File size limits
- XSS protection
- CSRF protection

### Performance
- React Query untuk caching
- Image optimization
- Code splitting
- Lazy loading
- Bundle optimization

## 🧪 Testing

Untuk menjalankan tests:
```bash
npm run test
```

## 📦 Build & Deploy

### Build untuk production
```bash
npm run build
```

### Start production server
```bash
npm start
```

### Deploy ke Vercel
```bash
npm run deploy
```

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Support

Untuk support dan pertanyaan:
- Email: support@skinai.com
- Documentation: [docs.skinai.com](https://docs.skinai.com)
- Issues: [GitHub Issues](https://github.com/your-repo/issues)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [React Query](https://tanstack.com/query) - Data fetching
- [Lucide](https://lucide.dev/) - Icons
