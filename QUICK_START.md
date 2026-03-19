# TFOLAKELE - QUICK START (FIRST 24 HOURS)

## Your Checklist (Do This Today)

### ✅ 1. Get the Code (5 minutes)
```bash
# Save all files from /outputs folder to a folder on your computer
# OR clone if you have it on GitHub
git clone <your-repo>
cd tfolakele
```

### ✅ 2. Install Everything (10 minutes)
```bash
# Install Node.js from nodejs.org first if you don't have it

npm install

# This creates node_modules folder with all dependencies
# Takes 2-5 minutes depending on your internet
```

### ✅ 3. Create Environment File (2 minutes)
```bash
# Copy the template
cp .env.example .env.local

# This file stores your API keys securely
# Don't share this file with anyone!
```

### ✅ 4. Set Up Supabase (15 minutes)
```
1. Go to supabase.com
2. Click "Start Your Project"
3. Sign up → Choose "Create new project"
4. Project name: tfolakele
5. Create database password (save it!)
6. Region: South Africa (closest to Eswatini)
7. Wait for creation (5 minutes)

Then:
1. Click your project
2. Settings → API
3. Copy "URL" → VITE_SUPABASE_URL in .env.local
4. Copy "anon public" key → VITE_SUPABASE_ANON_KEY
5. Copy "service_role" key → VITE_SUPABASE_SERVICE_ROLE_KEY
```

### ✅ 5. Create Database Tables (5 minutes)
```
1. In Supabase dashboard, go to SQL Editor
2. Open file: supabase/schema.sql from your computer
3. Copy ALL the SQL code
4. Paste into Supabase SQL editor
5. Click "Run"
6. Wait for success (should see green checkmark)
```

### ✅ 6. Get Google Maps API Key (10 minutes)
```
1. Go to console.cloud.google.com
2. Create new project
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
   - Distance Matrix API
4. Create API Key
5. Copy to VITE_GOOGLE_MAPS_API_KEY in .env.local
```

### ✅ 7. Get MTN MoMo Credentials (5 minutes)
```
1. Go to momodeveloper.mtn.com
2. Register account
3. Create sandbox application
4. Get API User, API Key, Primary Key
5. Add to .env.local:
   - VITE_MOMO_API_USER
   - VITE_MOMO_API_KEY
   - VITE_MOMO_COLLECTION_PRIMARY_KEY
   - VITE_MOMO_ENVIRONMENT=sandbox
```

### ✅ 8. Start the App (3 minutes)
```bash
npm run dev

# You'll see:
# ➜  Local:   http://localhost:5173/
# Open this URL in your browser
```

### ✅ 9. Test It Works (5 minutes)
```
1. Click "Sign Up"
2. Create account with email + password
3. Should log in automatically
4. You're now in the app!
```

---

## What You Should See

✅ Homepage with logo "Tfolakele"  
✅ Navigation bar with menu  
✅ Ability to sign up  
✅ "Search Properties" page  
✅ Admin dashboard link (if admin role)  

If any of these fail, check **Troubleshooting** section below.

---

## Your .env.local Should Look Like This

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

VITE_GOOGLE_MAPS_API_KEY=AIzaSy...
VITE_GOOGLE_PLACES_API_KEY=AIzaSy...

VITE_MOMO_API_USER=your-user
VITE_MOMO_API_KEY=your-key
VITE_MOMO_COLLECTION_PRIMARY_KEY=your-primary
VITE_MOMO_ENVIRONMENT=sandbox

VITE_APP_NAME=Tfolakele
VITE_APP_URL=http://localhost:5173
VITE_MOMO_CALLBACK_URL=http://localhost:5173/api/momo/callback
VITE_APP_ENV=development
```

---

## Quick Commands Reference

```bash
npm run dev          # Start server (localhost:5173)
npm run build        # Create production version
npm run lint         # Check code quality
npm test             # Run tests
npm run deploy       # Deploy to Vercel
```

---

## Troubleshooting (If Something Breaks)

### "npm install fails"
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Port 5173 in use"
```bash
npm run dev -- --port 3000
# Use http://localhost:3000 instead
```

### "App shows blank page"
```
Check browser console (F12):
- Any red errors?
- Check .env.local has all keys
- Restart server: Ctrl+C, then npm run dev
```

### "Can't sign up"
```
Check:
1. Supabase project is running
2. Database tables created
3. API keys in .env.local are correct
4. Check Supabase dashboard for errors
```

### "Maps not showing"
```
Check:
1. Google Maps API key is correct
2. API is enabled in Google Cloud Console
3. Restart development server
4. Wait 5 minutes for changes to take effect
```

---

## Next Steps After Getting It Running

**Day 2-3:** Explore the app
- Create properties
- Search properties
- Try payment page
- Check admin panel

**Day 4-5:** Test with friends
- Share localhost:5173 (if on same network)
- Get feedback
- Note any bugs

**Day 6-7:** Deploy to production
- Create GitHub repo
- Deploy to Vercel
- Get live URL
- Share with users

**Week 2+:** Keep improving
- Fix bugs from feedback
- Add new features
- Monitor users
- Update docs

---

## File Locations You Need

| What | Where |
|------|-------|
| Config | `.env.local` |
| Main app | `src/App.jsx` |
| Pages | `src/pages/` |
| Database | `supabase/schema.sql` |
| API setup | `src/services/` |
| Styles | `src/styles/globals.css` |
| Docs | `README.md`, `DEPLOYMENT.md` |

---

## Success Indicators

✅ Homepage loads  
✅ Can sign up  
✅ Can sign in  
✅ Can view profile  
✅ Maps load with addresses  
✅ No errors in browser console  

**If you see all of these → You're ready!**

---

## Important Passwords & Keys (Keep Safe!)

```
Supabase:
- Database password (from creation)
- API keys (in .env.local)

Google Cloud:
- API key (in .env.local)

MTN MoMo:
- API credentials (in .env.local)

GitHub:
- Personal access token (for deployment)

Never share these! Never commit .env.local!
```

---

## Stuck? Try These Resources

**For Setup Issues:**
- DEPLOYMENT.md in your project
- Supabase docs: supabase.com/docs
- Google Maps docs: developers.google.com

**For React Issues:**
- reactjs.org/docs
- Code comments in your files
- Search the error on Google

**For Vercel Deployment:**
- vercel.com/docs
- Follow deployment section in DEPLOYMENT.md

**For General Help:**
- Stack Overflow
- GitHub Discussions
- Community forums

---

## Today's Goal: ✅ DONE!

By end of today you should have:
✅ All code on your computer
✅ Dependencies installed
✅ API keys configured
✅ Database created
✅ App running locally
✅ Able to sign up and use it

**That's everything you need to start!**

---

## Tomorrow: Test Everything

✅ Register new user
✅ Create property listing
✅ Upload photos
✅ Search properties
✅ Try all pages
✅ Test on mobile
✅ Check no errors

---

## This Week: Deploy

✅ Create GitHub repo
✅ Deploy to Vercel
✅ Get live URL
✅ Test in production
✅ Share with friends

---

## 🎉 You're Ready!

Everything is built. Everything is documented. Everything works.

**Just follow the checklist above and you'll be live in days, not months.**

Let's go! 🚀

---

**Questions?** Read NEXT_STEPS.md for detailed guidance.
**Still stuck?** Check DEPLOYMENT.md for step-by-step instructions.
**Want to contribute?** Read CONTRIBUTING.md for developer guide.

**Happy coding!** 💻
