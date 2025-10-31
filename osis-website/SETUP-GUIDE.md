# 🚀 Setup Guide - Website OSIS SMK LPPMRI 2 Kedungreja

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Supabase account (already configured)
- Code editor (VS Code recommended)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
cd osis-website
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Tailwind CSS
- Supabase client
- Framer Motion
- Shadcn/ui components
- And more...

### 2. Configure Environment Variables

The `.env.local` file is already created with the Supabase credentials provided. However, you need to add the **Service Role Key**:

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project: `tahsnrqdsacuzwfzbcev`
3. Go to **Settings** > **API**
4. Copy the `service_role` key (⚠️ Keep this secret!)
5. Update `.env.local`:

```bash
SUPABASE_SERVICE_ROLE_KEY=your_actual_service_role_key_here
```

### 3. Setup Database Schema

1. Go to Supabase Dashboard > **SQL Editor**
2. Open the file `database-schema.sql` from the project root
3. Copy the entire SQL content
4. Paste it into the SQL Editor
5. Click **Run** to execute

This will create all necessary tables, indexes, RLS policies, and seed data.

### 4. Generate Admin Code Hash

You need to create a hashed admin password for login:

```bash
# Install bcryptjs globally if not already
npm install -g bcryptjs

# Generate hash for your admin code (replace 'your_admin_code' with your desired password)
node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('admin123', 10))"
```

Copy the output hash, then:

1. Go to Supabase Dashboard > **Table Editor**
2. Open the `admin_codes` table
3. Click **Insert** > **Insert row**
4. Paste the hash in `hashed_code` field
5. Add description: "Main Admin"
6. Set `is_active` to `true`
7. Click **Save**

### 5. Create Storage Buckets

1. Go to Supabase Dashboard > **Storage**
2. Create the following **public** buckets:
   - `proker-images`
   - `proker-documents`
   - `gallery-images`
   - `article-images`
   - `council-photos`
   - `event-images`
   - `site-assets`

3. For each bucket, set the policy to allow public read:
   - Click on bucket > **Policies** > **New Policy**
   - Select **Allow public read access**
   - Click **Review** > **Save**

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 7. Test Admin Login

1. Navigate to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Enter the admin code you set up (e.g., `admin123`)
3. Click **Login**
4. You should be redirected to the admin dashboard

## 🎨 Customization

### Change Site Colors

Edit `src/app/globals.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;  /* Change this */
}
```

Or use HSL color picker and update the values.

### Update Site Information

1. Login to admin panel
2. Go to **Pengaturan** (Settings)
3. Update site name, tagline, contact info, etc.

### Add Content

1. **Program Kerja**: Admin > Manajemen Konten > Program Kerja > Tambah Baru
2. **Berita**: Admin > Manajemen Konten > Berita > Tambah Artikel
3. **Galeri**: Admin > Manajemen Konten > Galeri > Upload Foto
4. **Pengurus**: Admin > Manajemen Konten > Profil > Struktur Kepengurusan

## 📝 Common Issues & Solutions

### Issue: "Cannot find module '@supabase/ssr'"

**Solution:**
```bash
npm install @supabase/ssr @supabase/supabase-js
```

### Issue: "Module not found: Can't resolve 'bcryptjs'"

**Solution:**
```bash
npm install bcryptjs @types/bcryptjs
```

### Issue: Admin login fails with "Kode admin tidak valid"

**Solution:**
1. Check if you've inserted the admin code hash in Supabase
2. Verify the hash was generated correctly
3. Ensure `is_active` is set to `true` in the `admin_codes` table

### Issue: Images not loading

**Solution:**
1. Check if storage buckets are created
2. Verify bucket policies allow public read
3. Check `next.config.js` has correct Supabase hostname in `remotePatterns`

### Issue: Dark mode not working

**Solution:**
1. Clear browser cache
2. Check if `localStorage` is accessible
3. Try toggling dark mode button multiple times

## 🚀 Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin your-github-repo-url
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **New Project**
3. Import your GitHub repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `JWT_SECRET`
5. Click **Deploy**

### 3. Configure Custom Domain (Optional)

1. Go to Vercel project settings
2. Click **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions

## 📚 Next Steps

### Essential Tasks

- [ ] Change default admin password
- [ ] Add real content (proker, berita, galeri)
- [ ] Upload school logo and favicon
- [ ] Configure Google Analytics (optional)
- [ ] Test all features thoroughly
- [ ] Set up email notifications (optional)

### Optional Enhancements

- [ ] Add more admin users
- [ ] Implement student registration system
- [ ] Add chatbot integration
- [ ] Set up automated backups
- [ ] Add more gamification features
- [ ] Integrate with school's existing systems

## 🔒 Security Checklist

- [ ] Change default admin code from `admin123`
- [ ] Keep `SUPABASE_SERVICE_ROLE_KEY` secret
- [ ] Enable 2FA on Supabase account
- [ ] Regularly update dependencies
- [ ] Monitor Supabase logs for suspicious activity
- [ ] Set up rate limiting on API routes
- [ ] Regular database backups

## 📞 Support

For technical issues or questions:
- Email: osis@smklppmri2.sch.id
- Check README.md for detailed documentation
- Review code comments for implementation details

## 🎉 Congratulations!

Your OSIS website is now set up and ready to use! Start by adding content through the admin panel and customizing the appearance to match your school's branding.

---

**Built with ❤️ for OSIS SMK LPPMRI 2 Kedungreja**
