# 🚀 Quick Reference Card

## Essential Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npm run type-check

# Lint code
npm run lint
```

## Important URLs

- **Homepage**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login
- **Admin Dashboard**: http://localhost:3000/admin/dashboard
- **Supabase Dashboard**: https://supabase.com/dashboard/project/tahsnrqdsacuzwfzbcev

## Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=https://tahsnrqdsacuzwfzbcev.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
JWT_SECRET=your_super_secret_jwt_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Default Admin Credentials

- **URL**: /admin/login
- **Code**: admin123 (⚠️ CHANGE THIS!)

## Key File Locations

```
src/
├── app/
│   ├── page.tsx                    # Homepage
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global styles
│   ├── admin/
│   │   ├── login/page.tsx         # Admin login
│   │   ├── dashboard/page.tsx     # Admin dashboard
│   │   └── layout.tsx             # Admin layout
│   └── api/
│       └── admin/auth/login/route.ts  # Login API
├── components/
│   ├── ui/                        # Shadcn components
│   ├── public/                    # Public components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   └── DarkModeToggle.tsx
│   └── admin/                     # Admin components
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Client-side Supabase
│   │   └── server.ts             # Server-side Supabase
│   ├── utils.ts                  # Utility functions
│   └── constants.ts              # App constants
└── middleware.ts                  # Route protection
```

## Common Tasks

### Generate Admin Password Hash

```bash
node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('your_password', 10))"
```

### Add New Admin Code

1. Generate hash (see above)
2. Go to Supabase > Table Editor > admin_codes
3. Insert new row with the hash
4. Set is_active = true

### Create New Page

```typescript
// src/app/your-page/page.tsx
export default function YourPage() {
  return (
    <div>
      <h1>Your Page</h1>
    </div>
  )
}
```

### Create New API Route

```typescript
// src/app/api/your-route/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  return NextResponse.json({ message: 'Hello' })
}
```

### Fetch Data from Supabase (Client)

```typescript
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()
const { data, error } = await supabase
  .from('your_table')
  .select('*')
```

### Fetch Data from Supabase (Server)

```typescript
import { createPublicSupabaseClient } from '@/lib/supabase/server'

const supabase = createPublicSupabaseClient()
const { data, error } = await supabase
  .from('your_table')
  .select('*')
```

### Admin Operations (Server)

```typescript
import { createServerSupabaseClient } from '@/lib/supabase/server'

const supabase = createServerSupabaseClient()
const { data, error } = await supabase
  .from('your_table')
  .insert({ ... })
```

## Database Tables

- `settings` - Site configuration
- `announcements` - Announcements
- `prokers` - Program kerja
- `proker_images` - Proker images
- `council_members` - OSIS members
- `articles` - News/articles
- `gallery_albums` - Photo albums
- `gallery_images` - Gallery images
- `submissions` - Proposals/aspirations
- `students` - Students
- `events` - Events
- `admin_codes` - Admin codes

## Useful Snippets

### Protected API Route

```typescript
import { jwtVerify } from 'jose'

const token = request.cookies.get('admin_token')?.value
if (!token) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET)
await jwtVerify(token, JWT_SECRET)
```

### Toast Notification

```typescript
import { toast } from 'sonner'

toast.success('Success message')
toast.error('Error message')
toast.info('Info message')
```

### Animated Component

```typescript
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### Clear Next.js Cache

```bash
rm -rf .next
npm run dev
```

### Reset Database

```bash
# In Supabase Dashboard > SQL Editor
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
# Then run database-schema.sql again
```

## Color Palette

```css
/* Primary Colors */
--primary: #1E3A8A (Navy Blue)
--secondary: #0EA5E9 (Sky Blue)
--accent: #F97316 (Orange)

/* Neutral Colors */
--background: #FFFFFF (Light) / #111827 (Dark)
--foreground: #111827 (Light) / #F9FAFB (Dark)
```

## Support

- 📧 Email: osis@smklppmri2.sch.id
- 📖 Docs: See README.md and SETUP-GUIDE.md
- 🐛 Issues: Check PROJECT-SUMMARY.md

---

**Keep this file handy for quick reference during development!**
