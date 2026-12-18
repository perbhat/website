create table public.clipscreen_downloads (
    email text primary key,
    first_download_at timestamptz not null default now()
);

alter table public.clipscreen_downloads enable row level security;
revoke all on public.clipscreen_downloads from public, anon, authenticated;

create function public.clipscreen_record_download(p_email text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
    normalized_email text := lower(btrim(p_email));
begin
    if normalized_email is null
        or length(normalized_email) > 254
        or normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    then
        raise exception 'Invalid email address' using errcode = '22023';
    end if;

    insert into public.clipscreen_downloads (email)
    values (normalized_email)
    on conflict (email) do nothing;
end;
$$;

revoke all on function public.clipscreen_record_download(text) from public;
grant execute on function public.clipscreen_record_download(text) to anon;
