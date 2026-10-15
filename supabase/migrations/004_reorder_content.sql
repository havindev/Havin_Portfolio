-- Atomic ordering; existing table RLS still controls who may update.
create or replace function public.reorder_content(content_table text, ordered_ids uuid[])
returns void language plpgsql security invoker set search_path = public as $$
declare affected integer;
begin
  if content_table not in ('education', 'experiences', 'projects', 'skills') then
    raise exception 'Unsupported content table';
  end if;
  if cardinality(ordered_ids) = 0 or cardinality(ordered_ids) <> (select count(distinct id) from unnest(ordered_ids) as ids(id)) then
    raise exception 'Invalid ordering';
  end if;
  execute format('update public.%I as item set sort_order = ordering.position - 1 from unnest($1) with ordinality as ordering(id, position) where item.id = ordering.id', content_table) using ordered_ids;
  get diagnostics affected = row_count;
  if affected <> cardinality(ordered_ids) then
    raise exception 'Unable to update all items';
  end if;
end;
$$;
revoke all on function public.reorder_content(text, uuid[]) from public;
grant execute on function public.reorder_content(text, uuid[]) to authenticated;
