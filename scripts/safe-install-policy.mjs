/**
 * Process-inspection policy for the non-destructive TITech installer.
 *
 * Local installs and generic/self-hosted CI always keep the listening-process
 * guard. Only an explicitly opted-in Render build worker may skip inspection,
 * because Render builds in an isolated build environment.
 */
export function resolveInstallGuardMode(environment = process.env) {
  const explicitlyRequested = environment.TITECH_HOSTED_BUILD === '1';
  const renderBuildWorker =
    String(environment.RENDER ?? '').toLowerCase() === 'true' ||
    Boolean(String(environment.RENDER_SERVICE_ID ?? '').trim());

  return explicitlyRequested && renderBuildWorker
    ? 'HOSTED_BUILD_ISOLATED'
    : 'LOCAL_PORT_GUARD';
}
