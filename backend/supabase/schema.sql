create extension if not exists "pgcrypto";

create type public.channel_type as enum ('whatsapp', 'messenger', 'instagram');
create type public.member_role as enum ('owner', 'admin', 'manager', 'agent', 'viewer');
create type public.order_status as enum ('pending', 'processing', 'paid', 'shipped', 'cancelled', 'refunded');
create type public.campaign_status as enum ('draft', 'scheduled', 'live', 'paused', 'completed');
create type public.message_direction as enum ('inbound', 'outbound', 'internal');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  default_workspace_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  owner_id uuid not null references public.users(id),
  plan text not null default 'free',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

alter table public.users
  add constraint users_default_workspace_fk foreign key (default_workspace_id) references public.workspaces(id);

create table public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role public.member_role not null default 'agent',
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);

create table public.channels (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  type public.channel_type not null,
  display_name text not null,
  external_id text,
  access_token_encrypted text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (workspace_id, type, external_id)
);

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null,
  email text,
  phone text not null,
  channel public.channel_type not null,
  owner_id uuid references public.users(id),
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.contact_tags (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  contact_id uuid not null references public.contacts(id) on delete cascade,
  tag text not null,
  created_at timestamptz not null default now(),
  unique (contact_id, tag)
);

create table public.lead_stages (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  unique (workspace_id, name)
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  contact_id uuid not null references public.contacts(id),
  stage_id uuid not null references public.lead_stages(id),
  title text not null,
  value numeric(12, 2) not null default 0,
  probability integer not null default 0 check (probability between 0 and 100),
  assigned_to uuid references public.users(id),
  converted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  contact_id uuid references public.contacts(id),
  status public.order_status not null default 'pending',
  total_amount numeric(12, 2) not null default 0,
  currency text not null default 'USD',
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.campaigns (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null,
  status public.campaign_status not null default 'draft',
  channel public.channel_type not null,
  template_body text not null,
  scheduled_at timestamptz,
  created_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.campaign_messages (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  contact_id uuid not null references public.contacts(id),
  status text not null default 'queued',
  sent_at timestamptz,
  delivered_at timestamptz,
  opened_at timestamptz,
  clicked_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  contact_id uuid not null references public.contacts(id),
  channel_id uuid references public.channels(id),
  assigned_to uuid references public.users(id),
  status text not null default 'open',
  labels text[] not null default '{}',
  last_message_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid references public.users(id),
  direction public.message_direction not null,
  body text not null,
  attachments jsonb not null default '[]',
  external_id text,
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.automations (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null,
  trigger_key text not null,
  conditions jsonb not null default '[]',
  actions jsonb not null default '[]',
  is_active boolean not null default true,
  created_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.automation_runs (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  automation_id uuid not null references public.automations(id) on delete cascade,
  status text not null,
  input jsonb not null default '{}',
  output jsonb not null default '{}',
  started_at timestamptz not null default now(),
  finished_at timestamptz
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  actor_id uuid references public.users(id),
  event_name text not null,
  entity_type text,
  entity_id uuid,
  properties jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  plan text not null,
  provider text not null default 'manual',
  provider_subscription_id text,
  status text not null,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.billing_history (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  subscription_id uuid references public.subscriptions(id),
  amount numeric(12, 2) not null,
  currency text not null default 'USD',
  status text not null,
  invoice_url text,
  created_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  actor_id uuid references public.users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  before jsonb,
  after jsonb,
  created_at timestamptz not null default now()
);

create index contacts_workspace_search_idx on public.contacts using gin (to_tsvector('simple', coalesce(name, '') || ' ' || coalesce(email, '') || ' ' || coalesce(phone, '')));
create index contacts_workspace_idx on public.contacts (workspace_id) where deleted_at is null;
create index leads_workspace_stage_idx on public.leads (workspace_id, stage_id) where deleted_at is null;
create index orders_workspace_status_idx on public.orders (workspace_id, status) where deleted_at is null;
create index conversations_workspace_status_idx on public.conversations (workspace_id, status) where deleted_at is null;
create index messages_conversation_created_idx on public.messages (conversation_id, created_at desc) where deleted_at is null;
create index analytics_workspace_event_idx on public.analytics_events (workspace_id, event_name, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_workspace_member(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.workspace_members
    where workspace_id = target_workspace_id
      and user_id = auth.uid()
  );
$$;

create or replace function public.is_workspace_admin(target_workspace_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.workspace_members
    where workspace_id = target_workspace_id
      and user_id = auth.uid()
      and role in ('owner', 'admin')
  );
$$;

create or replace function public.audit_row_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  workspace uuid;
begin
  workspace = coalesce(new.workspace_id, old.workspace_id);
  insert into public.activity_logs (workspace_id, actor_id, action, entity_type, entity_id, before, after)
  values (workspace, auth.uid(), tg_op, tg_table_name, coalesce(new.id, old.id), to_jsonb(old), to_jsonb(new));
  return coalesce(new, old);
end;
$$;

create trigger users_updated_at before update on public.users for each row execute function public.set_updated_at();
create trigger workspaces_updated_at before update on public.workspaces for each row execute function public.set_updated_at();
create trigger contacts_updated_at before update on public.contacts for each row execute function public.set_updated_at();
create trigger leads_updated_at before update on public.leads for each row execute function public.set_updated_at();
create trigger orders_updated_at before update on public.orders for each row execute function public.set_updated_at();
create trigger campaigns_updated_at before update on public.campaigns for each row execute function public.set_updated_at();
create trigger conversations_updated_at before update on public.conversations for each row execute function public.set_updated_at();
create trigger automations_updated_at before update on public.automations for each row execute function public.set_updated_at();

create trigger contacts_audit after insert or update or delete on public.contacts for each row execute function public.audit_row_change();
create trigger leads_audit after insert or update or delete on public.leads for each row execute function public.audit_row_change();
create trigger orders_audit after insert or update or delete on public.orders for each row execute function public.audit_row_change();
create trigger campaigns_audit after insert or update or delete on public.campaigns for each row execute function public.audit_row_change();
create trigger automations_audit after insert or update or delete on public.automations for each row execute function public.audit_row_change();

alter table public.users enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.channels enable row level security;
alter table public.contacts enable row level security;
alter table public.contact_tags enable row level security;
alter table public.lead_stages enable row level security;
alter table public.leads enable row level security;
alter table public.orders enable row level security;
alter table public.campaigns enable row level security;
alter table public.campaign_messages enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.automations enable row level security;
alter table public.automation_runs enable row level security;
alter table public.notifications enable row level security;
alter table public.analytics_events enable row level security;
alter table public.subscriptions enable row level security;
alter table public.billing_history enable row level security;
alter table public.activity_logs enable row level security;

create policy users_self on public.users for all using (id = auth.uid()) with check (id = auth.uid());
create policy workspaces_member_read on public.workspaces for select using (public.is_workspace_member(id));
create policy workspaces_admin_write on public.workspaces for all using (public.is_workspace_admin(id)) with check (public.is_workspace_admin(id));
create policy members_read on public.workspace_members for select using (public.is_workspace_member(workspace_id));
create policy members_admin_write on public.workspace_members for all using (public.is_workspace_admin(workspace_id)) with check (public.is_workspace_admin(workspace_id));

create policy channels_member on public.channels for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_admin(workspace_id));
create policy contacts_member on public.contacts for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id));
create policy contact_tags_member on public.contact_tags for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id));
create policy lead_stages_member on public.lead_stages for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_admin(workspace_id));
create policy leads_member on public.leads for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id));
create policy orders_member on public.orders for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id));
create policy campaigns_member on public.campaigns for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id));
create policy campaign_messages_member on public.campaign_messages for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id));
create policy conversations_member on public.conversations for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id));
create policy messages_member on public.messages for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id));
create policy automations_member on public.automations for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_admin(workspace_id));
create policy automation_runs_member on public.automation_runs for select using (public.is_workspace_member(workspace_id));
create policy notifications_self on public.notifications for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy analytics_member on public.analytics_events for all using (public.is_workspace_member(workspace_id)) with check (public.is_workspace_member(workspace_id));
create policy subscriptions_admin on public.subscriptions for select using (public.is_workspace_admin(workspace_id));
create policy billing_admin on public.billing_history for select using (public.is_workspace_admin(workspace_id));
create policy activity_logs_member on public.activity_logs for select using (public.is_workspace_member(workspace_id));

alter publication supabase_realtime add table public.conversations;
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.notifications;
alter publication supabase_realtime add table public.automation_runs;
