# Hypomnema evacuation from a Rebekah host

Rebekah instances do not carry a Hypomnema shell client. An earlier
`nix/hypomnema-evac.sh` was never installed into the image, was not invoked by
any service, and built a payload the Dash sink rejects: it declared
`application/gzip` for an archive that was neither a gzip JSON envelope nor a
ZIP. It has been removed.

Use one of the supported producers instead:

- `mneme evac build` / `mneme evac push` — explicit handoff JSON files, a
  gzip JSON envelope, bounded inputs and a plain bearer token in an owner-only
  credential file. See `mneme/docs/HYPOMNEMA-LOCAL.md` in the mneme repository.
- `mneme evac-auto build` / `mneme evac-auto push` — staged ZIP bundles from
  local git worktrees. See `mneme/docs/HYPOMNEMA-CONFIG.md`.
- `rbq hypomnema push-dash` — uses an explicitly paired RBQ connector grant and
  `x-rebekah-instance-id` binding, for devices whose Dash access comes through
  rebsync/RBQ. See `rebsync/docs/REBEKAH-CONNECTOR.md`.

All three are explicit pushes. There is no automatic upload, no credential in
environment variables, and no discovery of private source files by this
repository. Bundles are untrusted evidence for cold-start handoffs, never
commands and never the encrypted S3/R2 restoration path owned by RebSync.
