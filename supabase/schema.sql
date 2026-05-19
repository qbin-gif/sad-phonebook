-- 그룹 테이블
create table if not exists groups (
  id text primary key,
  name text not null,
  is_default boolean not null default false
);

-- 연락처 테이블
create table if not exists contacts (
  id text primary key,
  name text not null,
  phone text not null,
  email text,
  address text,
  memo text,
  group_id text not null default 'other',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 기본 그룹 삽입
insert into groups (id, name, is_default) values
  ('family', '가족', true),
  ('friend', '친구', true),
  ('work',   '직장', true),
  ('other',  '기타', true)
on conflict (id) do nothing;

-- RLS 비활성화 (인증 없이 사용하는 개인용 앱)
alter table groups disable row level security;
alter table contacts disable row level security;
