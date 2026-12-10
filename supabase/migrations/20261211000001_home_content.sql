-- Singleton row (id = 1): editable home page images and text.
--   media: { "hero": ["https://...", ...], "showcase": "https://..." | null }
--          hero = carousel / service previews / process cards / footer strip.
--   copy:  { "en": { "heroV2.line1": "...", ... }, "bn": {...}, "ar": {...}, "zh": {...} }
--          dotted dictionary paths; a missing or empty value falls back to the
--          built-in text in src/lib/i18n.

create table if not exists public.home_content (
  id int primary key check (id = 1),
  media jsonb not null default '{}'::jsonb,
  copy jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.home_content (id) values (1) on conflict (id) do nothing;

alter table public.home_content enable row level security;

drop policy if exists "public read home content" on public.home_content;

create policy "public read home content"
  on public.home_content for select
  to anon, authenticated
  using (true);
