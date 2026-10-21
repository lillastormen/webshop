create table public.categories (
  id bigint generated always as identity primary key,
  name varchar(100) not null unique
);

create TABLE public.products (
  id bigint generated always as identity primary key,
  name varchar(255) not null,
  description text,
  price numeric (10, 2) not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  image_url text,
  category_id bigint not null
    references public.categories(id)
    on delete restrict
);

alter table public.categories enable row level security;
alter table public.products enable row level security;
