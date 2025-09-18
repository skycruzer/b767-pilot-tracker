# Deployment Instructions

## GitHub Setup

The project is ready to be pushed to GitHub. Follow these steps:

1. **Create a new repository on GitHub**:
   - Go to https://github.com/new
   - Name: `b767-pilot-tracker`
   - Description: "B767 Pilot Management & Expiry Tracking System"
   - Make it Private or Public based on your preference
   - Don't initialize with README (we already have one)

2. **Push the code**:
   ```bash
   # Add the remote origin (replace USERNAME with your GitHub username)
   git remote add origin https://github.com/USERNAME/b767-pilot-tracker.git

   # Push to GitHub
   git push -u origin master
   ```

## Vercel Deployment

1. **Import to Vercel**:
   - Go to https://vercel.com/new
   - Import the GitHub repository
   - Vercel will auto-detect Next.js configuration

2. **Configure Environment Variables**:
   Add these environment variables in Vercel:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Deploy**:
   - Click "Deploy"
   - Vercel will build and deploy automatically

## Supabase Setup

Before deploying, ensure your Supabase project has:

1. **Database Tables Created**:
   - Run migrations in Supabase SQL editor
   - Files are in `supabase/migrations/`

2. **Row Level Security**:
   - Currently disabled for development
   - Enable RLS policies before production

3. **Authentication**:
   - Configure authentication providers as needed

## Post-Deployment

1. **Test the Application**:
   - Verify all pages load correctly
   - Test pilot CRUD operations
   - Check fleet configuration
   - Verify data imports

2. **Monitor**:
   - Use Vercel Analytics for performance monitoring
   - Check Supabase logs for database issues
   - Monitor error logs in Vercel Functions

## Environment Variables

Create a `.env.local` file for local development:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Build Commands

- **Development**: `npm run dev`
- **Build**: `npm run build`
- **Production**: `npm run start`
- **Lint**: `npm run lint`

## Important Notes

- The application is configured for Next.js 15 with App Router
- TypeScript strict mode is enabled
- Tailwind CSS is configured with shadcn/ui
- The project includes 25 pilots and 472 check records from Excel import
- Fleet configuration is dynamic and user-configurable

## Support

For deployment issues:
- Check Vercel deployment logs
- Verify environment variables are set correctly
- Ensure Supabase database is accessible
- Review browser console for client-side errors