# Importation cycles

The **Ciclos de importación** module under `/admin/ciclos` manages the schedule shown in the homepage's **Envíos a Guatemala** section. Phase 05 stays open until the owner verifies the integration on the configured development project.

## Editorial workflow

1. Choose **Crear ciclo**. Enter the public name or box number, opening date, order deadline, estimated shipping date, estimated arrival date in Guatemala, status and a public note. Dates must run in that order. Dates can coincide. Keep customer details, operating costs and private logistics out of the title and note.
2. Save and preview the draft. Edits stay private until publication. Only publish dates the team can explain to customers. Shipping and arrival remain estimates.
3. Publish or archive after verifying the existing authenticator if the previous check is more than five minutes old. Reload after a concurrent edit. The cycle detail shows its recent activity.
4. The public schedule shows at most one current or most recent cycle and the next upcoming one. An open cycle takes precedence. The earliest upcoming opening is shown as next. A published **Próximamente** cycle stays in that status until the team publishes a new status or its deadline passes. An **Abierta** cycle displays as upcoming before its opening and closes after the final day in Guatemala, even without an admin edit. **En tránsito** and **Entregada** reflect the team's published updates.

Published data is read without a shared cache. The public function returns only the fields used by the schedule. Drafts, actor IDs and audit records are protected by the existing CMS session controls. If the schedule is empty or Supabase is unavailable, the homepage offers the usual quotation link and omits estimated dates.

## Upgrade the existing development project

Use the previously configured development project and administrator. Keep the existing `.env.local`, authenticator, approved factor, server credential and activation flags. The migration is additive and has no seed cycles. Use the Supabase CLI 3.6.0 from the [CMS setup guide](./CONTENT-MANAGEMENT.md#windows-powershell) and keep a protected development backup.

1. Pull the branch with `git switch feature/backend-foundation` and `git pull --ff-only origin feature/backend-foundation`. In PowerShell, reuse `$cli` from the setup guide or set it to the installed executable. Check that the project reference is the one used in the development checkout's `SUPABASE_URL`.

   ```powershell
   $ref = (Read-Host 'el-puente-dev project reference').Trim()
   if ($ref -cnotmatch '^[a-z]{20}$') { throw 'Invalid project reference.' }
   $target = "--remote=$ref"
   & $cli projects list
   & $cli migration list $target
   & $cli db push $target --skip-vault --dry-run
   ```

2. Verify the project name and reference in the listing. The first three migrations should already be recorded and the dry run should show only `20261218000100_importation_cycles.sql` pending. If the ledger differs, stop and review it with the development project owner. When the preview matches, apply and check the updated schema.

   ```powershell
   & $cli db push $target --skip-vault
   if ($LASTEXITCODE -ne 0) { throw 'Migration failed. Review the CLI result before retrying.' }
   & $cli migration list $target
   & $cli db query $target --read-only --file .\scripts\verify-supabase.sql
   npm.cmd run dev -- --hostname 127.0.0.1
   ```

3. Open [http://localhost:3000/admin/ciclos](http://localhost:3000/admin/ciclos). Sign in and complete MFA with the existing account. Verify the existing catalog is present. Create a test cycle, save and preview it, publish it, confirm it appears at [http://localhost:3000/#envios](http://localhost:3000/#envios), then archive it and confirm it disappears. Check that the section's quotation link still works. Remove test dates from the public schedule before finishing.

For a rollback, revert the application change and leave the additive tables intact. Keep any schema rollback as a separately reviewed forward migration. The [SQL regression](../tests/importation-cycles.sql) runs in a transaction and belongs on a disposable database. Run it using the same connection and administrator arguments as the [CMS database check](./CONTENT-MANAGEMENT.md#database-regression-check).

On the disposable stack, the dry run rolled back cleanly and the applied migration preserved existing accounts, MFA factors, settings and CMS content. SQL and browser checks verified the cycle lifecycle, deadline rollover, draft privacy, stale-edit rejection and the quotation fallback during a database outage. The owner still needs to verify the development integration.
