-- Athletes table
create table if not exists athletes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sport text not null,
  position text not null,
  image_url text not null,
  age integer not null,
  career_summary text not null,
  traits jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);

create index if not exists athletes_sport_idx on athletes(sport);

-- Comps table
create table if not exists comps (
  id uuid primary key default gen_random_uuid(),
  athlete_a_id uuid not null references athletes(id),
  athlete_b_id uuid not null references athletes(id),
  verdict jsonb not null,
  score integer not null,
  reasoning text not null,
  votes integer not null default 0,
  created_at timestamptz default now()
);

create index if not exists comps_created_at_idx on comps(created_at desc);
create index if not exists comps_votes_idx on comps(votes desc);

-- RPC for vote increment
create or replace function increment_votes(comp_id uuid)
returns void as $$
  update comps set votes = votes + 1 where id = comp_id;
$$ language sql;

-- Takes table (user hot takes on a comp)
create table if not exists takes (
  id uuid primary key default gen_random_uuid(),
  comp_id uuid not null references comps(id) on delete cascade,
  text text not null check (char_length(text) <= 280),
  cosigns integer not null default 0,
  caps integer not null default 0,
  created_at timestamptz default now()
);

create index if not exists takes_comp_id_idx on takes(comp_id);
create index if not exists takes_cosigns_idx on takes(cosigns desc);

-- RPC for cosign/cap
create or replace function cosign_take(take_id uuid)
returns void as $$
  update takes set cosigns = cosigns + 1 where id = take_id;
$$ language sql;

create or replace function cap_take(take_id uuid)
returns void as $$
  update takes set caps = caps + 1 where id = take_id;
$$ language sql;

-- Enable RLS (allow all for now; lock down per project needs)
alter table athletes enable row level security;
alter table comps enable row level security;
alter table takes enable row level security;

create policy "allow_all_athletes" on athletes for all using (true) with check (true);
create policy "allow_all_comps" on comps for all using (true) with check (true);
create policy "allow_all_takes" on takes for all using (true) with check (true);
