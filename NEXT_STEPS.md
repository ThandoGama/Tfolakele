# Tfolakele - Your Next Steps Guide

## Phase 1: Immediate Setup (Today - Week 1)

### Step 1: Get All Files to Your Computer
```bash
# Option A: Clone from GitHub
git clone https://github.com/yourusername/tfolakele.git
cd tfolakele

# Option B: Manual download
# Download the code from the outputs folder and extract
```

### Step 2: Set Up Development Environment
```bash
# 1. Install Node.js 18+ from nodejs.org
# 2. Verify installation
node --version
npm --version

# 3. Install project dependencies
npm install

# 4. Create environment file
cp .env.example .env.local

# 5. You should see these files now:
# - node_modules/ (folder with dependencies)
# - All the source files
# - Configuration files
```

### Step 3: Get API Keys & Credentials (30-60 minutes)

**A. Supabase Setup (Backend Database)**
1. Go to https://supabase.com
2. Sign up (or log in)
3. Click "New Project"
4. Fill in:
   - Name: `tfolakele`
   - Database Password: Create strong password
   - Region: Choose closest to Africa (South Africa)
5. Wait for project creation (5-10 minutes)
6. Go to Settings → API
7. Copy these values to `.env.local`:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...
   VITE_SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
   ```

**B. Google Maps Setup (Location Services)**
1. Go to https://console.cloud.google.com
2. Create new project
3. Enable APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
   - Distance Matrix API
4. Create API Key (Credentials → Create Credentials → API Key)
5. Add to `.env.local`:
   ```
   VITE_GOOGLE_MAPS_API_KEY=AIza...
   VITE_GOOGLE_PLACES_API_KEY=AIza...
   ```
6. Update `index.html` with your API key:
   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_KEY&libraries=places"></script>
   ```

**C. MTN MoMo Setup (Sandbox for Testing)**
1. Go to https://momodeveloper.mtn.com
2. Register developer account
3. Create sandbox application
4. Get credentials:
   - API User
   - API Key
   - Collection Primary Key
5. Add to `.env.local`:
   ```
   VITE_MOMO_API_USER=your-api-user
   VITE_MOMO_API_KEY=your-api-key
   VITE_MOMO_COLLECTION_PRIMARY_KEY=your-primary-key
   VITE_MOMO_ENVIRONMENT=sandbox
   ```

### Step 4: Set Up Database
```bash
# 1. Open Supabase dashboard
# 2. Go to SQL Editor
# 3. Copy entire content from: supabase/schema.sql
# 4. Paste into SQL editor
# 5. Click "Run"
# 6. Wait for tables to be created (should see green checkmark)
```

### Step 5: Create Storage Buckets
```
In Supabase dashboard:
1. Go to Storage
2. Create new bucket: "property-photos" (Public)
3. Create new bucket: "id-documents" (Private)
```

### Step 6: Start Development Server
```bash
npm run dev

# You should see:
# VITE v5.1.0  ready in 234 ms
# ➜  Local:   http://localhost:5173/
```

**Open in browser:** http://localhost:5173

🎉 **You should now see the Tfolakele homepage!**

---

## Phase 2: Testing & Development (Week 2-3)

### Test Core Features

**1. Test User Registration**
```
Go to /signup
- Choose "Tenant" role
- Fill in: email, password, name
- Should create account and log in
- Check Supabase → users table should have new record
```

**2. Test Login/Logout**
```
Go to /login
- Enter email and password
- Should log in successfully
- Click logout in navbar
- Should redirect to home
```

**3. Test Google Maps**
```
Go to /search
- Type address in search
- Should autocomplete
- Should show on map
- Try different locations
```

**4. Test MoMo Payments (Sandbox)**
```
Go to /pay-rent/any-property-id
- Fill in amount (e.g., 5000)
- Enter phone: 2567610000000 (sandbox test number)
- Click "Pay SZL 5000"
- Should see confirmation
- In MoMo dashboard, check transaction
```

### Run All Tests
```bash
# Linting (code quality)
npm run lint

# Type checking
npm run type-check

# Tests (if you add them)
npm test

# Build for production
npm run build

# Should create dist/ folder with optimized code
```

### Play Around With the App
- Create a property (landlord role)
- Search for properties
- Look at property details
- Try screening page
- Explore admin dashboard
- Check all pages work on mobile

---

## Phase 3: Deployment Preparation (Week 3-4)

### Step 1: Create GitHub Repository
```bash
# 1. Go to github.com
# 2. Click "New repository"
# 3. Name: "tfolakele"
# 4. Make it Public or Private
# 5. Create repository

# Then locally:
git init
git add .
git commit -m "Initial commit - Tfolakele MVP"
git remote add origin https://github.com/yourusername/tfolakele.git
git branch -M main
git push -u origin main
```

### Step 2: Set Up Vercel (Frontend Hosting)
```
1. Go to vercel.com
2. Sign in with GitHub
3. Click "Add New Project"
4. Select your tfolakele repository
5. Configure:
   - Framework: Vite
   - Build Command: npm run build
   - Output: dist
6. Add Environment Variables:
   - Copy all from .env.local to Vercel
   - Make sure they're the same
7. Click "Deploy"
8. Wait 2-5 minutes
9. You'll get a URL like: https://tfolakele.vercel.app
```

### Step 3: Deploy Supabase Edge Functions (Optional)
```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link your project
supabase link --project-ref your-project-id

# Deploy MoMo callback function
supabase functions deploy momo-callback
```

### Step 4: Configure Custom Domain (Optional)
```
If you have a domain:
1. In Vercel → Settings → Domains
2. Add your domain
3. Update DNS records (instructions provided)
4. Wait for SSL certificate (usually automatic)
```

---

## Phase 4: Go Live (Week 4-5)

### Pre-Launch Checklist

**Security:**
- [ ] All API keys in environment variables (not in code)
- [ ] HTTPS enforced
- [ ] Database RLS policies enabled
- [ ] Admin account created
- [ ] No test data in production

**Functionality:**
- [ ] Registration works
- [ ] Login works
- [ ] Can create property
- [ ] Can search properties
- [ ] Can make payment (test)
- [ ] Admin panel accessible
- [ ] Mobile responsive

**Documentation:**
- [ ] README explains how to use
- [ ] Support email working
- [ ] Terms & Privacy visible
- [ ] Error pages working

**Performance:**
- [ ] Page loads < 3 seconds
- [ ] No console errors
- [ ] Mobile works smoothly
- [ ] Images optimized

### Launch Steps

**Week 1-2: Soft Launch**
```
1. Share with 5-10 test users
2. Get feedback
3. Fix any bugs
4. Monitor performance
```

**Week 2-3: Gradual Rollout**
```
1. Announce on social media
2. Invite early adopters
3. Monitor support tickets
4. Track analytics
```

**Week 4: Full Launch**
```
1. Public announcement
2. Marketing campaign
3. Press release
4. Community outreach
```

---

## Phase 5: Ongoing Maintenance

### Daily Tasks
- Check for errors in logs
- Monitor payments
- Respond to support emails
- Check performance metrics

### Weekly Tasks
- Review new users
- Check data integrity
- Update documentation
- Plan features

### Monthly Tasks
- Update dependencies
- Security audit
- Performance review
- User feedback analysis
- Financial review (payments)

### Quarterly Tasks
- Plan new features
- Review roadmap
- Analyze metrics
- Team planning

---

## Troubleshooting Common Issues

### "npm install fails"
```bash
# Solution
rm -rf node_modules package-lock.json
npm install
```

### "Port 5173 already in use"
```bash
# Use different port
npm run dev -- --port 3000
```

### "Google Maps not loading"
```
Check:
1. API key is correct in .env.local
2. API is enabled in Google Cloud Console
3. API key is also in index.html
4. Wait 5 minutes for changes to propagate
```

### "Supabase connection fails"
```
Check:
1. VITE_SUPABASE_URL is correct
2. VITE_SUPABASE_ANON_KEY is correct
3. Internet connection working
4. Supabase project is not paused
```

### "MoMo payment not working"
```
Check:
1. Using sandbox environment
2. Phone number format: 2567610000000
3. Amount is valid (> 0)
4. Wait a few seconds for response
5. Check MoMo developer dashboard
```

### "Build fails"
```bash
# Solution
npm run lint      # Fix linting errors first
npm run build     # Try again
```

---

## What Each Command Does

```bash
npm run dev              # Start development server (http://localhost:5173)
npm run build            # Create production build (dist folder)
npm run preview          # Preview production build locally
npm run lint             # Check code quality (ESLint)
npm run format           # Auto-format code (Prettier)
npm run type-check       # Check TypeScript types
npm test                 # Run tests
npm run deploy           # Deploy to Vercel
```

---

## File Locations Guide

```
When you need to...

Add a new page:
→ Create file in src/pages/YourPage.jsx
→ Add route in src/App.jsx

Add a new component:
→ Create file in src/components/YourComponent.jsx
→ Use in pages

Add a new feature:
→ Create service in src/services/
→ Create hook in src/hooks/ if needed
→ Create page to use it
→ Add to App.jsx routes

Add database table:
→ Edit supabase/schema.sql
→ Run in Supabase SQL editor
→ Update services if needed

Change styling:
→ Tailwind classes in component files
→ Global styles in src/styles/globals.css
→ Config in tailwind.config.js

Change API:
→ Edit src/services/api.js
→ Update endpoints
→ Test before deploying
```

---

## Getting Help

### When You Get Stuck

1. **Check the Docs First**
   - README.md - Overview
   - DEPLOYMENT.md - Setup issues
   - CONTRIBUTING.md - Development questions
   - Comments in code files

2. **Search Online**
   - React: reactjs.org/docs
   - Tailwind: tailwindcss.com/docs
   - Supabase: supabase.com/docs
   - Google Maps: developers.google.com/maps

3. **Check Error Messages**
   - Read the full error
   - Google the error
   - Check browser console (F12)
   - Check Supabase logs

4. **Ask for Help**
   - Stack Overflow
   - GitHub Discussions
   - Supabase Support
   - Google Maps Support

---

## Timeline Estimate

| Phase | Duration | Goal |
|-------|----------|------|
| **Setup** | 3-5 days | Get running locally |
| **Development** | 1-2 weeks | Test features, add customizations |
| **Deployment** | 3-5 days | Deploy to Vercel + Supabase |
| **Launch Prep** | 1 week | Test thoroughly, marketing |
| **Soft Launch** | 2 weeks | Beta testing with users |
| **Full Launch** | 1 week | Public announcement |

**Total: 4-6 weeks to production**

---

## Success Metrics to Track

```
Week 1:
- App running locally ✓
- All features testable ✓
- No major bugs ✓

Week 2-3:
- Deployed to production ✓
- 10+ test users ✓
- 95+ Lighthouse score ✓

Week 4-5:
- 50+ users ✓
- Positive feedback ✓
- Smooth transactions ✓

Month 2+:
- 200+ users ✓
- High retention ✓
- Strong community ✓
```

---

## Quick Reference

**Your API Keys Location:**
- Supabase: https://supabase.com/dashboard
- Google Maps: https://console.cloud.google.com
- MTN MoMo: https://momodeveloper.mtn.com

**Your Domains:**
- Local: http://localhost:5173
- Production: https://tfolakele.vercel.app (after deployment)

**Important Files:**
- Configuration: `.env.local`
- Database: `supabase/schema.sql`
- Main App: `src/App.jsx`
- Docs: `README.md`, `DEPLOYMENT.md`

---

## First Week Action Items (Checklist)

- [ ] Install Node.js
- [ ] Clone/download code
- [ ] Run `npm install`
- [ ] Create `.env.local`
- [ ] Set up Supabase project
- [ ] Get API keys
- [ ] Run database schema
- [ ] Create storage buckets
- [ ] Run `npm run dev`
- [ ] See app in browser
- [ ] Test registration
- [ ] Test login
- [ ] Explore all pages
- [ ] Try MoMo (sandbox)
- [ ] Read documentation

---

## Now You're Ready! 🚀

You have:
✅ Complete source code
✅ Full documentation
✅ Deployment guides
✅ Test setup
✅ Everything needed

**The hardest part is done. Now it's just execution!**

Start with **Phase 1** and follow the steps in order.

Good luck! 🎉

---

**Questions?**
- Check DEPLOYMENT.md for setup help
- Check CONTRIBUTING.md for development
- Review comments in code
- Search online for specific issues

**You've got this! 💪**
