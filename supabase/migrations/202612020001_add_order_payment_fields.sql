alter table public.orders
  add column payment_provider text,
  add column payment_status text not null default 'unpaid',
  add column paymob_order_id bigint,
  add column paymob_transaction_id bigint,
  add column paid_at timestamptz;

alter table public.orders
  add constraint orders_payment_provider_check
    check (payment_provider is null or payment_provider in ('cod', 'paymob')),
  add constraint orders_payment_status_check
    check (payment_status in ('unpaid', 'pending', 'paid', 'failed', 'refunded'));

create unique index orders_paymob_order_id_key
  on public.orders (paymob_order_id)
  where paymob_order_id is not null;

create unique index orders_paymob_transaction_id_key
  on public.orders (paymob_transaction_id)
  where paymob_transaction_id is not null;
