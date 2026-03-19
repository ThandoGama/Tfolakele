# Tfolakele Deployment Guide

## Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Vercel account
- Google Cloud Console account (for Maps API)
- MTN MoMo Developer account

## 1. Backend Setup (Supabase)

### 1.1 Create Supabase Project

1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Fill in project details:
   - Name: `tfolakele`
   - Region: Choose closest to Eswatini (South Africa recommended)
   - Database password: Generate strong password
4. Click "Create new project" and wait for completion

### 1.2 Set Up Database

1. Go to SQL Editor in your Supabase project
2. Copy the entire content of `supabase/schema.sql`
3. Paste it in the SQL editor
4. Click "Run" to execute
5. Verify all tables are created

### 1.3 Configure Storage

1. Go to Storage in your Supabase project
2. Create two buckets:
   - Name: `property-photos`
   - Name: `id-documents`
3. Set both to "Public" for read access

### 1.4 Get Credentials

Go to Settings > API:
- Copy `Project URL` → `VITE_SUPABASE_URL`
- Copy `anon public` key → `VITE_SUPABASE_ANON_KEY`
- Copy `service_role` key → `VITE_SUPABASE_SERVICE_ROLE_KEY`

### 1.5 Deploy Edge Function

1. Install Supabase CLI:
   ```bash
   npm install -g supabase
   ```

2. Login to Supabase:
   ```bash
   supabase login
   ```

3. Link your project:
   ```bash
   supabase link --project-ref your-project-id
   ```

4. Deploy MoMo callback function:
   ```bash
   supabase functions deploy momo-callback
   ```

5. Get the function URL from Supabase dashboard (Functions section)

## 2. Google Maps Setup

1. Go to Google Cloud Console: https://console.cloud.google.com
2. Create a new project
3. Enable APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
   - Distance Matrix API
4. Create API key:
   - Go to Credentials
   - Click "Create Credentials" → "API Key"
5. Copy key → `VITE_GOOGLE_MAPS_API_KEY` and `VITE_GOOGLE_PLACES_API_KEY`
6. Restrict key to:
   - HTTP referrers
   - Add your domain(s)

## 3. MTN MoMo Setup

### 3.1 Sandbox Environment (Testing)

1. Go to MTN MoMo Developer Portal: https://momodeveloper.mtn.com
2. Register developer account
3. Create application in sandbox
4. Get credentials:
   - API User
   - API Key
   - Collection Primary Key

Set in environment:
- `VITE_MOMO_API_USER`
- `VITE_MOMO_API_KEY`
- `VITE_MOMO_COLLECTION_PRIMARY_KEY`
- `VITE_MOMO_ENVIRONMENT=sandbox`

### 3.2 Production Environment

When ready for production:
1. Apply for production access on MTN portal
2. Get production credentials
3. Update environment variables:
   - Replace sandbox keys with production keys
   - Set `VITE_MOMO_ENVIRONMENT=production`

## 4. Frontend Setup (Vercel)

### 4.1 Prepare Repository

1. Create GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/tfolakele.git
   git push -u origin main
   ```

2. Update `.env.example` in repository with dummy values

### 4.2 Deploy to Vercel

1. Go to https://vercel.com and sign in
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: "Vite"
   - Root Directory: `.`
   - Build Command: `npm run build`
   - Output Directory: `dist`

5. Add Environment Variables:
   ```
   VITE_SUPABASE_URL=your-url
   VITE_SUPABASE_ANON_KEY=your-key
   VITE_GOOGLE_MAPS_API_KEY=your-key
   VITE_MOMO_API_USER=your-user
   VITE_MOMO_API_KEY=your-key
   VITE_MOMO_COLLECTION_PRIMARY_KEY=your-key
   VITE_MOMO_ENVIRONMENT=sandbox
   VITE_MOMO_CALLBACK_URL=https://your-domain.com/api/momo/callback
   VITE_APP_URL=https://your-domain.com
   ```

6. Click "Deploy"

### 4.3 Custom Domain

1. In Vercel project settings
2. Go to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## 5. PWA Configuration

1. Update `public/manifest.json`:
   - Change app name and description
   - Add custom icons

2. Create app icons:
   - 192x192px → `/icon-192.png`
   - 512x512px → `/icon-512.png`
   - Maskable version → `/icon-maskable.png`

3. Generate screenshots:
   - Mobile (540x720) → `/screenshots/mobile-1.png`
   - Desktop (1920x1080) → `/screenshots/desktop-1.png`

## 6. Local Development

### 6.1 Setup

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Update .env.local with your credentials
```

### 6.2 Run Development Server

```bash
npm run dev
```

Access at `http://localhost:5173`

### 6.3 Test PWA Locally

```bash
# Build
npm run build

# Preview
npm run preview
```

Open DevTools → Application tab to test service worker

## 7. Testing

### Unit Tests

```bash
npm test
```

### Integration Tests

```bash
npm run test:integration
```

### Manual Testing Checklist

- [ ] User registration (tenant & landlord)
- [ ] Property creation with photos
- [ ] Property search and filtering
- [ ] Google Maps integration
- [ ] Tenant screening form
- [ ] MoMo payment (sandbox)
- [ ] Payment receipt generation
- [ ] Landlord verification
- [ ] Reviews and ratings
- [ ] PWA installation
- [ ] Offline mode

## 8. Monitoring & Maintenance

### Setup Monitoring

1. Sentry (Error tracking):
   ```bash
   npm install @sentry/react
   ```

2. Google Analytics:
   - Add tracking ID to environment
   - Configure in App.jsx

### Backup Strategy

1. Enable Supabase automated backups
2. Schedule weekly manual exports
3. Store in secure cloud storage

## 9. Performance Optimization

### Image Optimization

```bash
# Install sharp for image optimization
npm install sharp
```

### Caching Strategy

- Set long cache headers in Vercel config
- Use service worker for static assets
- Implement stale-while-revalidate for API calls

## 10. Security Checklist

- [ ] HTTPS enabled everywhere
- [ ] Environment variables secured
- [ ] RLS policies enabled on Supabase
- [ ] CORS properly configured
- [ ] Input validation on frontend
- [ ] Rate limiting on MoMo API
- [ ] Regular security audits
- [ ] DDoS protection enabled

## 11. Production Launch Checklist

- [ ] All environment variables set
- [ ] MoMo production credentials obtained
- [ ] Database backups automated
- [ ] Error tracking configured
- [ ] Analytics tracking enabled
- [ ] Support email configured
- [ ] Terms and Privacy Policy added
- [ ] SSL certificate valid
- [ ] All pages tested on mobile
- [ ] Performance optimized (PageSpeed 90+)
- [ ] SEO optimized
- [ ] Lighthouse audit passed

## 12. Scaling Considerations

### Database

- Enable connection pooling
- Set up read replicas if needed
- Monitor query performance

### Storage

- Move old photos to archive storage
- Implement CDN for image delivery
- Compress images automatically

### API Limits

- Implement rate limiting
- Cache frequently accessed data
- Use Supabase caching strategies

## 13. Support & Updates

### Regular Updates

```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Major updates (careful!)
npm upgrade
```

### Community & Help

- GitHub Issues: Report bugs
- Supabase Docs: https://supabase.com/docs
- Google Maps Docs: https://developers.google.com/maps
- MTN MoMo Docs: https://momodeveloper.mtn.com

## Troubleshooting

### Build Errors

```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Database Connection Issues

- Check Supabase project status
- Verify IP whitelist
- Check connection string
- Restart connection pool

### MoMo Payment Failures

- Verify credentials
- Check sandbox mode
- Test with dummy numbers
- Check callback URL configuration

### Deployment Issues

- Check Vercel build logs
- Verify environment variables
- Test locally first
- Check GitHub repository access

---

**Last Updated:** 2024
**Maintained by:** Tfolakele Team
**Support Email:** support@tfolakele.com
