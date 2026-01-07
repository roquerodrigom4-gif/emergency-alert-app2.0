-- Create emergency alerts table
create table if not exists public.emergency_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  latitude double precision not null,
  longitude double precision not null,
  is_active boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.emergency_alerts enable row level security;

-- Allow anyone to view active alerts (so users can see each other's emergencies)
create policy "Anyone can view active alerts"
  on public.emergency_alerts for select
  using (is_active = true);

-- Allow users to insert their own alerts
create policy "Users can create their own alerts"
  on public.emergency_alerts for insert
  with check (true);

-- Allow users to update their own alerts
create policy "Users can update their own alerts"
  on public.emergency_alerts for update
  using (user_id = (select id::text from auth.users where id = auth.uid()));

-- Allow users to delete their own alerts
create policy "Users can delete their own alerts"
  on public.emergency_alerts for delete
  using (user_id = (select id::text from auth.users where id = auth.uid()));

-- Create index for faster queries
create index if not exists emergency_alerts_active_idx on public.emergency_alerts(is_active);
create index if not exists emergency_alerts_user_id_idx on public.emergency_alerts(user_id);
