{ rustPlatform, src }:

# Mneme: the local OpenCode session-history index (tabenius/mneme). Rebekah runs
# it opt-in (REBEKAH_MNEME_ENABLE=1) as its own UID; see docs/HISTORY.md.
# rusqlite is built with its bundled SQLite, so no system library is needed.
rustPlatform.buildRustPackage {
  pname = "mneme";
  version = "0.2.1";
  inherit src;
  cargoLock.lockFile = "${src}/Cargo.lock";
  cargoBuildFlags = [ "--bin" "mneme" ];
  # The upstream suite needs a live OpenCode or network fixtures; it runs in
  # Mneme's own CI. Rebekah's smoke test exercises the packaged binary.
  doCheck = false;
  meta.mainProgram = "mneme";
}
