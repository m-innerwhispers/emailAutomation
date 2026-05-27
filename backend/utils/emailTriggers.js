
"use strict";

const TRIGGER_MAP = Object.freeze({
  application_received : "applicationReceivedEmail",
  profile_pending      : "profileCreationEmail",
  profile_creation     : "profileCreationEmail",
  interview_scheduled  : "interviewScheduleEmail",
  selected             : "selectionEmail",
  rejected             : "rejectionEmail",
  offer_generated      : "offerLetterEmail",
  onboarding_pending   : "onboardingPendingEmail",
});

function getEmailTypeFromStatus(status) {
  if (!status || typeof status !== "string") return null;
  const normalized = status.trim().toLowerCase();
  return TRIGGER_MAP[normalized] || null;
}
module.exports = { getEmailTypeFromStatus, TRIGGER_MAP };
