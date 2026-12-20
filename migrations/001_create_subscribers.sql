create table if not exists subscribers (
  id bigserial primary key,
  email text not null unique,
  created_at timestamptz not null default now()
);
