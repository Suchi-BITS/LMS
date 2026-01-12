insert into auth.users (
  id,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at
)
values (
  gen_random_uuid(),
  'suchi.aws2020@gmail.com',
  crypt('nalco987', gen_salt('bf')),
  now(),
  now(),
  now()
);
