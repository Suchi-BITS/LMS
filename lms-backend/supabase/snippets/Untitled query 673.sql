select table_name
from information_schema.tables
where table_schema = 'public'
order by table_name;


create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null default 'student', -- student | admin | trainer
  created_at timestamptz default now()
);


create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  price integer not null default 0, -- store in smallest unit (INR)
  published boolean default false,
  created_at timestamptz default now()
);


create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status text not null default 'active', -- active | refunded | cancelled
  created_at timestamptz default now(),
  unique (user_id, course_id)
);



create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  course_id uuid not null references public.courses(id),
  stripe_session_id text unique not null,
  amount integer not null,
  currency text default 'INR',
  status text not null, -- succeeded | failed | refunded
  created_at timestamptz default now()
);


create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict do nothing;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();


alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.payments enable row level security;


-- profiles
create policy "users read own profile"
on public.profiles
for select
using (auth.uid() = id);

-- courses (public catalog)
create policy "read published courses"
on public.courses
for select
using (published = true);

-- enrollments
create policy "users read own enrollments"
on public.enrollments
for select
using (auth.uid() = user_id);

-- payments
create policy "users read own payments"
on public.payments
for select
using (auth.uid() = user_id);




create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,

  title text not null,
  description text,
  
  content_type text not null default 'video',
  -- video | text | pdf | quiz (future)

  content_url text,
  -- video URL, pdf URL, etc (stored in Supabase Storage or external CDN)

  position integer not null,
  -- order of lessons inside a course

  published boolean default false,

  created_at timestamptz default now(),

  unique (course_id, position)
);

alter table public.lessons enable row level security;

create policy "Enrolled users can view lessons"
on public.lessons
for select
using (
  exists (
    select 1
    from public.enrollments e
    where e.course_id = lessons.course_id
      and e.user_id = auth.uid()
      and e.status = 'active'
  )
);



insert into public.courses (
  id,
  title,
  description,
  price,
  published
)
values (
  gen_random_uuid(),
  'Building Agentic AI System',
  'Designing, building, and deploying production-grade agentic AI systems',
  4999,
  true
);


select id
from public.courses
where title = 'Building Agentic AI System';



insert into public.lessons (
  course_id,
  title,
  description,
  content_type,
  position,
  published
)
values (
  'c81d1f9d-5ba3-4eaf-b1c5-e7b72ce1f02b',
  'Agentic AI vs AI Agent',
  'Understanding the difference between agentic AI systems and traditional AI agents',
  'text',
  1,
  true
);


insert into public.lessons (
  course_id,
  title,
  description,
  content_type,
  position,
  published
)
values (
  'c81d1f9d-5ba3-4eaf-b1c5-e7b72ce1f02b',
  'Challenges in building Agentic AI system',
  'Key architectural, orchestration, and reliability challenges in agentic AI',
  'text',
  2,
  true
);


select
  c.title as course,
  l.position,
  l.title as lesson
from public.courses c
join public.lessons l on l.course_id = c.id
where c.title = 'Building Agentic AI System'
order by l.position;


select id, email from auth.users;


insert into public.enrollments (
  user_id,
  course_id,
  status
)
values (
  '283f6f6e-465c-4685-b354-12ad4a70ca81',
  'c81d1f9d-5ba3-4eaf-b1c5-e7b72ce1f02b',
  'active'
);


select
  u.email,
  c.title,
  e.status
from public.enrollments e
join auth.users u on u.id = e.user_id
join public.courses c on c.id = e.course_id;

