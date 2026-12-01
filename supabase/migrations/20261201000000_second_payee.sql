-- A second GCash receiver shown under each payment QR ("send to either number").
-- The QR still pays the first receiver; the second is a number-only alternative.

alter table public.tournaments
  add column payment_name_2 text check (char_length(payment_name_2) between 1 and 60),
  add column payment_number_2 text check (payment_number_2 ~ '^09[0-9]{9}$');

alter table public.court_settings
  add column payment_name_2 text check (char_length(payment_name_2) between 1 and 60),
  add column payment_number_2 text check (payment_number_2 ~ '^09[0-9]{9}$');
