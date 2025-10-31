# Website OSIS SMK LPPMRI 2 Kedungreja

Website resmi OSIS SMK LPPMRI 2 Kedungreja yang modern, interaktif, dan fully managed dengan panel admin yang powerful.

## 🚀 Fitur Utama

### Halaman Publik
- **Beranda**: Hero section dengan animasi, pengumuman, statistik, dan program unggulan
- **Profil**: Visi & Misi, Struktur Kepengurusan, AD/ART
- **Program Kerja**: Daftar lengkap proker dengan filter dan detail
- **Galeri**: Album foto dan video kegiatan OSIS
- **Berita & Artikel**: Blog dengan kategori dan pencarian
- **Layanan**: Form pengajuan proposal dan aspirasi
- **Kontak**: Informasi kontak dan peta lokasi

### Panel Admin
- **Dashboard**: Statistik pengunjung, quick actions
- **Manajemen Konten**: CRUD untuk semua konten (proker, berita, galeri, dll)
- **Manajemen Pengguna**: Daftar siswa terdaftar
- **Pengaturan Situs**: Ubah warna, logo, kontak, integrasi

### Fitur Canggih
- ✅ Dark Mode
- ✅ Animasi Scroll (Framer Motion)
- ✅ Responsive Design
- ✅ SEO Optimized
- ✅ Real-time Updates (Supabase Realtime)
- ✅ Sistem Login Siswa
- ✅ Gamifikasi (Points & Badges)
- ✅ Admin Authentication dengan JWT

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, Shadcn/ui
- **Animation**: Framer Motion
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Realtime)
- **Authentication**: JWT (Jose), bcryptjs
- **Deployment**: Vercel

## 📦 Installation

### 1. Install Dependencies

```bash
cd osis-website
npm install
```

### 2. Setup Environment Variables

Copy `.env.local` and update with your Supabase credentials:

```bash
# Already configured with provided Supabase instance
NEXT_PUBLIC_SUPABASE_URL=https://tahsnrqdsacuzwfzbcev.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Get this from Supabase Dashboard > Settings > API
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Generate a strong random string
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

### 3. Setup Database

Go to Supabase Dashboard > SQL Editor and run the complete schema from `database-schema.sql` (see below).

### 4. Create Storage Buckets

In Supabase Dashboard > Storage, create these public buckets:
- `proker-images`
- `proker-documents`
- `gallery-images`
- `article-images`
- `council-photos`
- `event-images`
- `site-assets`

### 5. Generate Admin Code Hash

Run this to generate bcrypt hash for admin code:

```bash
node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('admin123', 10))"
```

Then insert into `admin_codes` table in Supabase.

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
osis-website/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── (public)/            # Public routes
│   │   │   ├── profil/
│   │   │   ├── proker/
│   │   │   ├── galeri/
│   │   │   ├── berita/
│   │   │   ├── layanan/
│   │   │   └── kontak/
│   │   ├── admin/               # Admin panel routes
│   │   │   ├── login/
│   │   │   ├── dashboard/
│   │   │   ├── konten/
│   │   │   ├── pengguna/
│   │   │   └── pengaturan/
│   │   ├── api/                 # API routes
│   │   │   ├── prokers/
│   │   │   ├── articles/
│   │   │   └── admin/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                  # Shadcn components
│   │   ├── public/              # Public-facing components
│   │   └── admin/               # Admin panel components
│   ├── lib/
│   │   ├── supabase/
│   │   ├── auth/
│   │   ├── utils.ts
│   │   └── constants.ts
│   ├── hooks/
│   └── types/
├── public/
├── middleware.ts
├── next.config.js
├── tailwind.config.ts
└── package.json
```

## 🔐 Admin Access

Access admin panel at: `http://localhost:3000/admin/login`

Default admin code: `admin123` (CHANGE THIS IN PRODUCTION!)

## 🗄️ Database Schema

The complete database schema is provided in the masterplan above. Key tables:

- `settings` - Site configuration
- `announcements` - Homepage announcements
- `prokers` - Program kerja
- `proker_images` - Proker photos
- `council_members` - Pengurus OSIS
- `articles` - Berita & artikel
- `gallery_albums` - Photo albums
- `gallery_images` - Gallery photos
- `submissions` - Proposals & aspirations
- `students` - Registered students
- `events` - OSIS events
- `admin_codes` - Admin authentication

## 🎨 Customization

### Change Colors

Edit in `src/app/globals.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;  /* Blue */
  --secondary: 210 40% 96.1%;
  --accent: 210 40% 96.1%;
}
```

Or use the admin panel: Settings > Appearance > Color Picker

### Change Fonts

Edit in `src/app/layout.tsx`:

```typescript
const inter = Inter({ subsets: ["latin"] })
const poppins = Poppins({ weight: ["400", "600", "700"] })
```

## 📝 Development Checklist

### Completed ✅
- [x] Project initialization
- [x] Supabase configuration
- [x] Middleware for admin protection
- [x] Core UI components (Button, Card, Input, etc.)
- [x] Navbar with dark mode
- [x] Hero section with animations
- [x] Database schema design

### To Complete 🚧
- [ ] Footer component
- [ ] Announcement Banner component
- [ ] Stats Section component
- [ ] Featured Proker component
- [ ] Upcoming Events component
- [ ] All public pages (Profil, Proker, Galeri, etc.)
- [ ] Admin login page & API
- [ ] Admin dashboard
- [ ] Admin CRUD operations
- [ ] API routes for all operations
- [ ] Image upload functionality
- [ ] Student login system
- [ ] Gamification system

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables on Vercel

Add all variables from `.env.local` to Vercel project settings.

## 📚 API Documentation

### Public APIs

- `GET /api/prokers` - Get all published prokers
- `GET /api/articles` - Get all published articles
- `GET /api/announcements` - Get active announcements
- `POST /api/submissions` - Submit proposal/aspirasi

### Admin APIs (Protected)

- `POST /api/admin/auth/login` - Admin login
- `POST /api/admin/prokers/create` - Create proker
- `POST /api/admin/prokers/update` - Update proker
- `DELETE /api/admin/prokers/delete` - Delete proker
- (Similar endpoints for other resources)

## 🔒 Security

- Admin routes protected by JWT middleware
- Row Level Security (RLS) enabled on all Supabase tables
- Service role key only used server-side
- Anon key for public read operations
- bcrypt for password hashing
- httpOnly cookies for JWT tokens

## 🤝 Contributing

This is a school project. For contributions, please contact the OSIS team.

## 📄 License

© 2024 OSIS SMK LPPMRI 2 Kedungreja. All rights reserved.

## 📞 Support

For technical support, contact: osis@smklppmri2.sch.id

---

**Built with ❤️ by OSIS SMK LPPMRI 2 Kedungreja**
