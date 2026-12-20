# Free Reviews Database & Photo Storage Setup (Supabase)

## 1. Create a Free Supabase Project
1. Sign up at [supabase.com](https://supabase.com) (Free tier: 500MB Postgres + 1GB Storage, no credit card required).
2. Create a new project (choose **London `eu-west-2`** region for fastest speed in Manchester).

## 2. Create the `reviews` Table
In Supabase **SQL Editor**, run:
```sql
create table public.reviews (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  location text default 'Greater Manchester',
  project text default 'Property Renovation',
  rating integer not null check (rating >= 1 and rating <= 5),
  message text not null,
  photos jsonb default '[]'::jsonb,
  approved boolean default true,
  created_at timestamptz default now()
);

alter table public.reviews enable row level security;

create policy "Allow public read approved reviews"
  on public.reviews for select
  using (approved = true);
```

## 3. Create the `review-photos` Storage Bucket
1. Open **Storage → New bucket**.
2. Name it: **`review-photos`**
3. Toggle **Public bucket** to **ON**.

## 4. Add Environment Variables to Vercel (and `.env.local`)
In **Vercel → Project Settings → Environment Variables**, add:
- `NEXT_PUBLIC_SUPABASE_URL` = your Supabase Project URL
- `SUPABASE_SERVICE_ROLE_KEY` = your Supabase `service_role` secret key
- `SUPABASE_REVIEWS_BUCKET` = `review-photos`
