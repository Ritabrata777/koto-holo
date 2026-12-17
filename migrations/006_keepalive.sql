-- A read-only probe for the scheduled GitHub Actions check.
begin;
create or replace function public.hs_keepalive()
returns integer
language sql stable security invoker set search_path = ''
as $$ select 1 $$;

revoke all on function public.hs_keepalive() from public, anon, authenticated;
grant execute on function public.hs_keepalive() to anon;
notify pgrst, 'reload schema';
commit;
