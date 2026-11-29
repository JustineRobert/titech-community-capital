/**
 * TITech MindCare fail-closed capability policy.
 *
 * This module does not create a clinical API or confer professional/facility
 * authority. Each capability needs both an explicit environment switch and
 * its separately recorded operational/approval evidence. Production approval
 * is intentionally not configurable from these flags.
 */
const isEnabled = (env, key) => env?.[key] === 'true';

export function resolveMindCareFeatureFlags(env = process.env) {
  const platformEnabled = isEnabled(env, 'MINDCARE_ENABLED');
  const wellness = platformEnabled
    && isEnabled(env, 'MINDCARE_WELLNESS_ENABLED')
    && isEnabled(env, 'MINDCARE_WELLNESS_CONTENT_REVIEWED');
  const communitySupport = platformEnabled
    && isEnabled(env, 'MINDCARE_COMMUNITY_ENABLED')
    && isEnabled(env, 'MINDCARE_COMMUNITY_MODERATION_OPERATIONS_VERIFIED');
  const providerDirectory = platformEnabled
    && isEnabled(env, 'MINDCARE_PROVIDER_DIRECTORY_ENABLED')
    && isEnabled(env, 'MINDCARE_PROVIDER_VERIFICATION_PROCESS_APPROVED');
  const appointments = providerDirectory
    && isEnabled(env, 'MINDCARE_APPOINTMENTS_ENABLED')
    && isEnabled(env, 'MINDCARE_APPOINTMENT_OPERATIONS_VERIFIED');
  const clinical = platformEnabled
    && isEnabled(env, 'MINDCARE_CLINICAL_ENABLED')
    && isEnabled(env, 'MINDCARE_CLINICAL_APPROVAL_VERIFIED')
    && isEnabled(env, 'MINDCARE_FACILITY_AUTHORIZATION_VERIFIED');
  const telehealth = clinical
    && appointments
    && isEnabled(env, 'MINDCARE_TELEHEALTH_ENABLED')
    && isEnabled(env, 'MINDCARE_TELEHEALTH_REGULATORY_APPROVED');
  const crisisEscalation = platformEnabled
    && isEnabled(env, 'MINDCARE_CRISIS_ESCALATION_ENABLED')
    && isEnabled(env, 'MINDCARE_CRISIS_PROTOCOL_APPROVED')
    && isEnabled(env, 'MINDCARE_CRISIS_OPERATIONS_VERIFIED')
    && isEnabled(env, 'MINDCARE_HUMAN_RESPONSE_COVERAGE_VERIFIED');
  const minorAccess = platformEnabled
    && isEnabled(env, 'MINDCARE_MINOR_ACCESS_ENABLED')
    && isEnabled(env, 'MINDCARE_MINOR_LEGAL_REVIEW_APPROVED')
    && isEnabled(env, 'MINDCARE_MINOR_SAFEGUARDING_APPROVED');

  return Object.freeze({
    platformEnabled,
    wellness,
    communitySupport,
    providerDirectory,
    appointments,
    clinical,
    telehealth,
    crisisEscalation,
    minorAccess,
    productionApproved: false,
  });
}

export function assertMindCareFeatureEnabled(feature, env = process.env) {
  const flags = resolveMindCareFeatureFlags(env);
  if (!Object.hasOwn(flags, feature) || flags[feature] !== true) {
    const error = new Error('The requested MindCare capability is not enabled for this environment.');
    error.code = 'MINDCARE_FEATURE_NOT_ENABLED';
    error.statusCode = 503;
    throw error;
  }
  return true;
}

export default resolveMindCareFeatureFlags;
