#!/bin/bash

# B767 Web App Deployment Script
echo "🚀 B767 Web App - Production Deployment"
echo "======================================="
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "❌ Error: .env.local file not found!"
    echo "Please create .env.local with your Supabase credentials:"
    echo ""
    echo "NEXT_PUBLIC_SUPABASE_URL=your_supabase_url"
    echo "NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key"
    exit 1
fi

# Extract environment variables
source .env.local

# Check if environment variables are set
if [ -z "$NEXT_PUBLIC_SUPABASE_URL" ] || [ -z "$NEXT_PUBLIC_SUPABASE_ANON_KEY" ]; then
    echo "❌ Error: Missing Supabase environment variables!"
    echo "Please ensure .env.local contains:"
    echo "- NEXT_PUBLIC_SUPABASE_URL"
    echo "- NEXT_PUBLIC_SUPABASE_ANON_KEY"
    exit 1
fi

echo "✅ Environment variables loaded"
echo ""

# Build the project
echo "📦 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Please fix errors and try again."
    exit 1
fi

echo "✅ Build successful!"
echo ""

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
echo ""
echo "Important: During deployment, Vercel will ask you to:"
echo "1. Link to existing project or create new one"
echo "2. Configure project settings"
echo "3. Set environment variables (if not already set)"
echo ""
echo "Your Supabase credentials:"
echo "NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL"
echo "NEXT_PUBLIC_SUPABASE_ANON_KEY=[hidden for security]"
echo ""
echo "Press Enter to continue with deployment..."
read

# Deploy with Vercel
vercel --prod

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📋 Post-deployment checklist:"
echo "1. ✅ Application deployed to Vercel"
echo "2. ⏳ Create admin user in Supabase Dashboard"
echo "3. ⏳ Set user metadata: {\"role\": \"admin\"}"
echo "4. ⏳ Test authentication at your-app.vercel.app/auth/login"
echo "5. ⏳ Verify all features are working"
echo ""
echo "🎉 Congratulations! Your B767 Web App is now live!"