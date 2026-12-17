-- The setup script substitutes validated UUIDs and a SHA-256 digest.
do $activate$
declare
  approved_user constant uuid := '__USER_UUID__';
  approved_factor constant uuid := '__FACTOR_UUID__';
  key_digest constant text := '__KEY_DIGEST__';
  settings cms_private.security_settings%rowtype;
begin
  select * into strict settings from cms_private.security_settings for update;

  if settings.server_key_digest is not null then
    if settings.server_key_digest <> key_digest then
      raise exception 'The server credential differs from the existing digest. Use the owner key rotation procedure.';
    end if;
    if not settings.admin_enabled then
      raise exception 'The database admin switch is off. Owner review is required before restoring access.';
    end if;
  end if;

  if not exists (
    select 1 from auth.mfa_factors
    where id = approved_factor and user_id = approved_user
      and factor_type = 'totp' and status = 'verified'
  ) then
    raise exception 'The requested factor is not a verified TOTP factor for this owner-approved user.';
  end if;

  insert into cms_private.administrators (user_id, approved_factor_id)
    values (approved_user, approved_factor)
    on conflict (user_id) do nothing;
  if not exists (
    select 1 from cms_private.administrators
    where user_id = approved_user and approved_factor_id = approved_factor
  ) then
    raise exception 'An allowlist entry already exists for this user. Follow the owner recovery procedure.';
  end if;

  update cms_private.security_settings
    set server_key_digest = key_digest, admin_enabled = true
    where server_key_digest is null;
end;
$activate$;
