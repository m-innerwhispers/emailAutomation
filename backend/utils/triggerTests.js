"use strict";

const {
  getEmailTypeFromStatus,
  handleEmailTrigger,
  isValidStatus,
  isValidEmailType,
  VALID_STATUSES,
  VALID_EMAIL_TYPES,
} = require("./emailTriggers");

let passed = 0;
let failed = 0;
const errors = [];

function test(label, condition, detail = "") {
  if (condition) {
    console.log(`  ✅  ${label}`);
    passed++;
  } else {
    console.log(`  ❌  ${label}${detail ? " → " + detail : ""}`);
    failed++;
    errors.push(label);
  }
}

// Sample intern profiles 

const fullIntern = {
  id                  : "intern-001",
  full_name           : "Mrudu Nayana",
  email               : "mrudu@test.com",
  department          : "Full Stack Development",
  interview_date      : "01 June 2026",
  interview_time      : "7:00 PM",
  meeting_link        : "https://meet.google.com/abc-xyz",
  documents_required  : "Aadhar card, college ID",
  pending_items       : ["ID proof", "Signed offer letter", "Profile photo"],
  onboarding_deadline : "30 May 2026",
};

const minimalIntern = {
  full_name : "Test Intern",
  email     : "test@innerwhispers.com",
};

//  TEST GROUP 1 — getEmailTypeFromStatus: all 7 valid statuses

console.log("\n── Group 1: getEmailTypeFromStatus — all 7 statuses ──");
test("application_received → applicationReceivedEmail",
  getEmailTypeFromStatus("application_received") === "applicationReceivedEmail");
test("profile_pending → profileCreationEmail",
  getEmailTypeFromStatus("profile_pending") === "profileCreationEmail");
test("interview_scheduled → interviewScheduleEmail",
  getEmailTypeFromStatus("interview_scheduled") === "interviewScheduleEmail");
test("selected → selectionEmail",
  getEmailTypeFromStatus("selected") === "selectionEmail");
test("rejected → rejectionEmail",
  getEmailTypeFromStatus("rejected") === "rejectionEmail");
test("offer_generated → offerLetterEmail",
  getEmailTypeFromStatus("offer_generated") === "offerLetterEmail");
test("onboarding_pending → onboardingPendingEmail",
  getEmailTypeFromStatus("onboarding_pending") === "onboardingPendingEmail");

//  TEST GROUP 2 — getEmailTypeFromStatus: edge cases

console.log("\n── Group 2: getEmailTypeFromStatus — edge cases ──");
test("null input returns null",        getEmailTypeFromStatus(null)          === null);
test("undefined input returns null",   getEmailTypeFromStatus(undefined)     === null);
test("empty string returns null",      getEmailTypeFromStatus("")            === null);
test("unknown status returns null",    getEmailTypeFromStatus("graduated")   === null);
test("whitespace trimmed correctly",   getEmailTypeFromStatus("  selected  ") === "selectionEmail");
test("uppercase handled correctly",    getEmailTypeFromStatus("SELECTED")    === "selectionEmail");
test("mixed case handled",             getEmailTypeFromStatus("Rejected")    === "rejectionEmail");

//  TEST GROUP 3 — handleEmailTrigger: success cases

console.log("\n── Group 3: handleEmailTrigger — success cases ──");

const allStatuses = [
  "application_received",
  "profile_pending",
  "interview_scheduled",
  "selected",
  "rejected",
  "offer_generated",
  "onboarding_pending",
];

allStatuses.forEach((status) => {
  const result = handleEmailTrigger(fullIntern, status);
  test(`${status} → success:true`,         result.success === true);
  test(`${status} → emailType not null`,   result.emailType !== null);
  test(`${status} → dynamicData has name`, result.dynamicData.name === "Mrudu Nayana");
  test(`${status} → no error`,             result.error === null);
});

//  TEST GROUP 4 — handleEmailTrigger: dynamic data correctness

console.log("\n── Group 4: handleEmailTrigger — dynamic data fields ──");

const interview = handleEmailTrigger(fullIntern, "interview_scheduled");
test("interview → date correct",       interview.dynamicData.date        === "01 June 2026");
test("interview → time correct",       interview.dynamicData.time        === "7:00 PM");
test("interview → meetingLink correct",interview.dynamicData.meetingLink === "https://meet.google.com/abc-xyz");
test("interview → documents present",  typeof interview.dynamicData.documentsRequired === "string");

const onboarding = handleEmailTrigger(fullIntern, "onboarding_pending");
test("onboarding → pendingItems array",    Array.isArray(onboarding.dynamicData.pendingItems));
test("onboarding → deadline correct",      onboarding.dynamicData.deadline === "30 May 2026");
test("onboarding → first item correct",    onboarding.dynamicData.pendingItems[0] === "ID proof");

const selected = handleEmailTrigger(fullIntern, "selected");
test("selected → role present",       selected.dynamicData.role       === "Full Stack Development");
test("selected → department present", selected.dynamicData.department === "Full Stack Development");
test("selected → nextSteps present",  typeof selected.dynamicData.nextSteps === "string");

const rejected = handleEmailTrigger(fullIntern, "rejected");
test("rejected → futureMessage present", typeof rejected.dynamicData.futureMessage === "string");

//  TEST GROUP 5 — handleEmailTrigger: error / failure cases

console.log("\n── Group 5: handleEmailTrigger — error cases ──");

const r_null = handleEmailTrigger(null, "selected");
test("null intern → success:false",     r_null.success === false);
test("null intern → error message",     typeof r_null.error === "string");

const r_noEmail = handleEmailTrigger({ full_name: "Test" }, "selected");
test("missing email → success:false",   r_noEmail.success === false);
test("missing email → error message",   r_noEmail.error.includes("email"));

const r_noName = handleEmailTrigger({ email: "test@test.com" }, "selected");
test("missing name → success:false",    r_noName.success === false);
test("missing name → error message",    r_noName.error.includes("name"));

const r_badStatus = handleEmailTrigger(fullIntern, "promoted");
test("bad status → success:false",      r_badStatus.success === false);
test("bad status → error lists valid",  r_badStatus.error.includes("Supported"));

const r_emptyStatus = handleEmailTrigger(fullIntern, "");
test("empty status → success:false",    r_emptyStatus.success === false);

//  TEST GROUP 6 — minimal intern (no optional fields)

console.log("\n── Group 6: minimal intern object (fallbacks) ──");

allStatuses.forEach((status) => {
  const result = handleEmailTrigger(minimalIntern, status);
  test(`minimal intern + ${status} → no crash`, result.success === true);
});

//  TEST GROUP 7 — isValidStatus / isValidEmailType

console.log("\n── Group 7: isValidStatus / isValidEmailType ──");
VALID_STATUSES.forEach((s) => {
  test(`isValidStatus("${s}") === true`, isValidStatus(s) === true);
});
VALID_EMAIL_TYPES.forEach((t) => {
  test(`isValidEmailType("${t}") === true`, isValidEmailType(t) === true);
});
test("isValidStatus(null) === false",          isValidStatus(null)          === false);
test("isValidStatus('unknown') === false",     isValidStatus("unknown")     === false);
test("isValidEmailType(null) === false",       isValidEmailType(null)       === false);
test("isValidEmailType('fakeEmail') === false",isValidEmailType("fakeEmail") === false);

//  SUMMARY

console.log("\n──────────────────────────────────────────────");
console.log(`  Results: ${passed} passed, ${failed} failed`);
if (errors.length > 0) {
  console.log("\n  Failed tests:");
  errors.forEach((e) => console.log(`    ✗ ${e}`));
}
console.log("──────────────────────────────────────────────\n");
