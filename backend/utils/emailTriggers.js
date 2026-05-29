"use strict";

const TRIGGER_MAP = {
  application_received : "applicationReceivedEmail",
  profile_pending      : "profileCreationEmail",
  profile_creation     : "profileCreationEmail",
  interview_scheduled  : "interviewScheduleEmail",
  selected             : "selectionEmail",
  rejected             : "rejectionEmail",
  offer_generated      : "offerLetterEmail",
  onboarding_pending   : "onboardingPendingEmail",
};

const VALID_STATUSES    = Object.keys(TRIGGER_MAP);
const VALID_EMAIL_TYPES = Object.values(TRIGGER_MAP);

const PORTAL_LINK    = process.env.PORTAL_LINK    || "https://portal.innerwhispers.com";
const SUPPORT_EMAIL  = process.env.SUPPORT_EMAIL  || "interns.innerwhispers@gmail.com";

function getEmailTypeFromStatus(status) {
  if (!status || typeof status !== "string") return null;
  const normalized = status.trim().toLowerCase();
  return TRIGGER_MAP[normalized] || null;
}

function buildDynamicData(emailType, intern) {
  const base = {
    name         : intern.full_name  || "Intern",
    portalLink   : PORTAL_LINK,
    supportEmail : SUPPORT_EMAIL,
  };

  switch (emailType) {

    case "applicationReceivedEmail":
      return {
        ...base,
        applicationId : intern.id   || "N/A",
        role          : intern.department || "Intern",
      };

    case "profileCreationEmail":
      return {
        ...base,
      };

    case "interviewScheduleEmail":
      return {
        ...base,
        date               : intern.interview_date      || "To be announced",
        time               : intern.interview_time      || "To be announced",
        meetingLink        : intern.meeting_link        || PORTAL_LINK,
        documentsRequired  : intern.documents_required  || "Please check the portal for required documents.",
      };

    case "selectionEmail":
      return {
        ...base,
        role        : intern.department || "Intern",
        department  : intern.department || "N/A",
        nextSteps   : "Please log in to the portal to view your offer letter and next steps.",
      };

    case "rejectionEmail":
      return {
        ...base,
        role          : intern.department || "Intern",
        futureMessage : "We encourage you to apply again in future internship cycles.",
      };

    case "offerLetterEmail":
      return {
        ...base,
        offerStatus : "Your offer letter has been generated. Please log in to the portal to view and download it.",
      };

    case "onboardingPendingEmail":
      return {
        ...base,
        pendingItems : intern.pending_items || ["Please log in to the portal to view your pending items."],
        deadline     : intern.onboarding_deadline || "As soon as possible",
      };

    default:
      return base;
  }
}

function handleEmailTrigger(intern, status) {
  // Validate intern object
  if (!intern || typeof intern !== "object") {
    return { success: false, emailType: null, dynamicData: null, error: "Invalid intern data." };
  }

  if (!intern.email) {
    return { success: false, emailType: null, dynamicData: null, error: "Intern email is missing." };
  }

  if (!intern.full_name) {
    return { success: false, emailType: null, dynamicData: null, error: "Intern name is missing." };
  }

  const emailType = getEmailTypeFromStatus(status);

  if (!emailType) {
    return {
      success   : false,
      emailType : null,
      dynamicData : null,
      error     : `Invalid or unsupported status: "${status}". Supported: ${VALID_STATUSES.join(", ")}`,
    };
  }

  const dynamicData = buildDynamicData(emailType, intern);

  return {
    success     : true,
    emailType,
    dynamicData,
    error       : null,
  };
}

function isValidStatus(status) {
  if (!status || typeof status !== "string") return false;
  return VALID_STATUSES.includes(status.trim().toLowerCase());
}


function isValidEmailType(emailType) {
  if (!emailType || typeof emailType !== "string") return false;
  return VALID_EMAIL_TYPES.includes(emailType.trim());
}

module.exports = {
  getEmailTypeFromStatus,
  handleEmailTrigger,
  buildDynamicData,
  isValidStatus,
  isValidEmailType,
  TRIGGER_MAP,
  VALID_STATUSES,
  VALID_EMAIL_TYPES,
};
