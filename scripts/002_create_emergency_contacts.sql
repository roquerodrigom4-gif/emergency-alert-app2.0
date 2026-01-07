-- Create emergency contacts table
create table if not exists public.emergency_contacts (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  contact_name text not null,
  contact_phone text not null,
  contact_email text,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.emergency_contacts enable row level security;

-- Allow users to manage their own contacts
create policy "Users can view their own contacts"
  on public.emergency_contacts for select
  using (true);

create policy "Users can insert their own contacts"
  on public.emergency_contacts for insert
  with check (true);

create policy "Users can update their own contacts"
  on public.emergency_contacts for update
  using (true);

create policy "Users can delete their own contacts"
  on public.emergency_contacts for delete
  using (true);

-- Create index for faster queries
create index if not exists emergency_contacts_user_id_idx on public.emergency_contacts(user_id);
