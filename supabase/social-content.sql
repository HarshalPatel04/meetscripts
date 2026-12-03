-- =====================================================
-- MEETSCRIPTS: SOCIAL CONTENT SYSTEM
-- =====================================================

-- 1. ADMIN USERS
-- Only users listed here can manage social content.

create table if not exists public.content_admins (
    user_id uuid primary key references auth.users(id) on delete cascade,
    created_at timestamptz not null default now()
);

alter table public.content_admins enable row level security;

revoke all on public.content_admins from anon, authenticated;


-- 2. SOCIAL CONTENT TABLE

create table if not exists public.social_content (
    id uuid primary key default gen_random_uuid(),

    kind text not null
        check (kind in ('post', 'reel')),

    description text not null,

    media_path text not null,

    thumbnail_path text,

    external_url text,

    status text not null default 'draft'
        check (status in ('draft', 'published')),

    display_order integer not null default 0,

    published_at timestamptz,

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now()
);


-- 3. INDEXES

create index if not exists social_content_status_order_idx
on public.social_content (status, display_order);

create index if not exists social_content_created_at_idx
on public.social_content (created_at desc);

create index if not exists social_content_kind_idx
on public.social_content (kind);


-- 4. ENABLE ROW LEVEL SECURITY

alter table public.social_content enable row level security;


-- 5. ADMIN CHECK FUNCTION

create or replace function public.is_content_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1
        from public.content_admins
        where user_id = (select auth.uid())
    );
$$;

revoke all on function public.is_content_admin() from public;

grant execute on function public.is_content_admin()
to authenticated;


-- 6. TABLE PERMISSIONS

grant select on public.social_content to anon, authenticated;

grant insert, update, delete
on public.social_content
to authenticated;


-- 7. PUBLIC READ POLICY
-- Visitors can only read published content.

drop policy if exists "Published content is publicly readable"
on public.social_content;

create policy "Published content is publicly readable"
on public.social_content
for select
to anon, authenticated
using (status = 'published');


-- 8. ADMIN READ POLICY
-- Admins can also see drafts.

drop policy if exists "Admins can read all content"
on public.social_content;

create policy "Admins can read all content"
on public.social_content
for select
to authenticated
using (public.is_content_admin());


-- 9. ADMIN INSERT POLICY

drop policy if exists "Admins can insert content"
on public.social_content;

create policy "Admins can insert content"
on public.social_content
for insert
to authenticated
with check (public.is_content_admin());


-- 10. ADMIN UPDATE POLICY

drop policy if exists "Admins can update content"
on public.social_content;

create policy "Admins can update content"
on public.social_content
for update
to authenticated
using (public.is_content_admin())
with check (public.is_content_admin());


-- 11. ADMIN DELETE POLICY

drop policy if exists "Admins can delete content"
on public.social_content;

create policy "Admins can delete content"
on public.social_content
for delete
to authenticated
using (public.is_content_admin());


-- =====================================================
-- STORAGE BUCKET
-- =====================================================

-- 12. CREATE PUBLIC MEDIA BUCKET
-- Public URLs are needed for homepage images and reels.
-- Upload, update and delete remain restricted by RLS.

insert into storage.buckets (
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
)
values (
    'social-content',
    'social-content',
    true,
    104857600,
    array[
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/gif',
        'video/mp4',
        'video/webm',
        'video/quicktime'
    ]
)
on conflict (id)
do update set
    public = true,
    file_size_limit = 104857600,
    allowed_mime_types = excluded.allowed_mime_types;


-- 13. ADMIN STORAGE READ POLICY
-- Needed for admins to list and manage uploaded files.

drop policy if exists "Admins can view social media files"
on storage.objects;

create policy "Admins can view social media files"
on storage.objects
for select
to authenticated
using (
    bucket_id = 'social-content'
    and public.is_content_admin()
);


-- 14. ADMIN STORAGE UPLOAD POLICY

drop policy if exists "Admins can upload social media files"
on storage.objects;

create policy "Admins can upload social media files"
on storage.objects
for insert
to authenticated
with check (
    bucket_id = 'social-content'
    and public.is_content_admin()
);


-- 15. ADMIN STORAGE UPDATE POLICY

drop policy if exists "Admins can update social media files"
on storage.objects;

create policy "Admins can update social media files"
on storage.objects
for update
to authenticated
using (
    bucket_id = 'social-content'
    and public.is_content_admin()
)
with check (
    bucket_id = 'social-content'
    and public.is_content_admin()
);


-- 16. ADMIN STORAGE DELETE POLICY

drop policy if exists "Admins can delete social media files"
on storage.objects;

create policy "Admins can delete social media files"
on storage.objects
for delete
to authenticated
using (
    bucket_id = 'social-content'
    and public.is_content_admin()
);