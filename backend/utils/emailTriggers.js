// utils/emailTriggers.js
// Purpose: Maps intern's internship stage/status to the correct email template type

"use strict";

//  TRIGGER MAP
//  key   → intern status stored in the database
//  value → email template name used by emailService.js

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

/**
 * Returns the email template name for a given intern status.
 * @param   {string}      status  - Intern's current internship stage from the database.
 * @returns {string|null}         - Matching email template name, or null if not found.
 * @example
 * getEmailTypeFromStatus("selected")          // → "selectionEmail"
 * getEmailTypeFromStatus("onboarding_pending") // → "onboardingPendingEmail"
 * getEmailTypeFromStatus(null)                // → null
 * getEmailTypeFromStatus("unknown_stage")     // → null
 */
function getEmailTypeFromStatus(status) {
  if (!status || typeof status !== "string") return null;
  const normalized = status.trim().toLowerCase();
  return TRIGGER_MAP[normalized] || null;
}
module.exports = { getEmailTypeFromStatus, TRIGGER_MAP };
