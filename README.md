# B767 Pilot Tracker

A comprehensive web application for managing B767 pilot information and tracking various certification/document expiries.

## Features

### ✅ Completed Features

- **Dashboard**: Real-time overview with summary cards showing:
  - Active pilot counts with TRI/TRE breakdown (25 pilots: 18 CPT, 7 FO)
  - Expiring certifications (60-day warning)
  - Expired checks requiring immediate attention
  - Fleet & crew compliance monitoring
  - Visual alerts for pilot/TRI/TRE shortages

- **Pilot Management**: Full CRUD operations with:
  - Pilot listing with search and filters
  - Add/Edit/Delete pilots
  - Export to CSV functionality
  - TRI/TRE qualification tracking

- **Fleet Configuration**: Dynamic fleet sizing with:
  - Aircraft count configuration
  - Automatic crew requirement calculations (14 pilots per aircraft)
  - TRI/TRE ratio calculations (3 per 11 pilots)

- **Checks & Expiries**: Comprehensive tracking with:
  - 34 check types across categories
  - 472 individual check records
  - Automated expiry status calculations
  - Warning and critical period alerts

- **Settings Pages**:
  - Fleet Configuration
  - Crew Requirements
  - Check Types Management
  - Notification Settings

- **Database**: Complete PostgreSQL database with:
  - Real pilot data (25 pilots from Excel import)
  - 34 check types (AUST_VISA, LPC, OPC, etc.)
  - 472 check records with expiry dates
  - Automated status calculations

## Tech Stack

- **Frontend**: Next.js 14 with App Router, TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Database**: Supabase (PostgreSQL)
- **Date Handling**: date-fns
- **Charts**: Custom chart components

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
cd b767-pilot-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file with:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Database Schema

The application uses the following main tables:

- **pilots**: Pilot information including TRI/TRE status
- **check_types**: All certification and check types
- **pilot_checks**: Individual pilot certification records
- **fleet**: Aircraft registration and status
- **pilot_fleet_assignments**: Pilot-to-aircraft assignments
- **system_requirements**: Configurable crew requirements

## Project Structure

```
/app                  # Next.js app router pages
  /page.tsx          # Dashboard
/components
  /dashboard         # Dashboard components
  /layout           # Layout components (sidebar)
  /ui               # shadcn/ui components
/lib
  /actions          # Server actions
  /supabase         # Supabase client configuration
/types              # TypeScript type definitions
```

## Data

The application contains real production data imported from Excel:
- **25 Pilots**: 18 Captains (CPT) and 7 First Officers (FO)
- **34 Check Types**: Including AUST_VISA, LPC, OPC, Line Check, Medical certificates, etc.
- **472 Check Records**: Complete expiry tracking for all pilots
- **Dynamic Fleet Configuration**: User-configurable aircraft count with automatic crew requirement calculations

## Crew Requirements

Based on industry standards (configurable in settings):
- **14 pilots per aircraft** (7 Captains + 7 First Officers)
- **TRI Requirement**: 3 TRI per 11 pilots (27.3% ratio)
- **TRE Requirement**: 3 TRE per 11 pilots (27.3% ratio)

## License

Private - All rights reserved