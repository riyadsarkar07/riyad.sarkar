// Public portfolio content. Keep client details and secrets out of this module.
export const scopeNotice = "You must own the account or be authorised to act for the owner. Do not submit passwords, authentication codes or recovery codes. Outcomes depend on platform policy and evidence; no recovery is guaranteed.";

export const coreServices = [
  { title: "Authorised Account Recovery Support", description: "Support for compromised or inaccessible accounts using legitimate ownership evidence and official platform recovery paths. No authentication bypass or unauthorised access." },
  { title: "Meta Business Asset Recovery Support", description: "Structured assistance with lost administrative access, compromised business assets and ownership-verification issues. Availability and outcomes depend on platform policy and case evidence." },
  { title: "Post-Incident Account Hardening", description: "Review sessions, recovery channels, MFA, password hygiene, administrator access and repeat-compromise risks." },
  { title: "Digital Identity & Account Security Review", description: "A focused review of high-value email, social and business accounts, with a prioritised remediation checklist." },
  { title: "Security Consultation", description: "One-to-one guidance for account security, incident triage and practical security controls." },
] as const;

export type Evidence = { label: string; url: string };
export type CaseStudy = {
  title: string; slug: string; type: "technical project" | "recovery case";
  status: string; summary: string; clientType: string; authorisation: string;
  context: string; problem: string; constraints: string; method: string;
  actions: string[]; outcome: string; hardening: string[]; evidence: Evidence[];
  tools: string[]; repoUrl?: string; liveUrl?: string; date?: string;
  verified: boolean; confidential: boolean; lastReviewed: string;
  limitations: string; lessons: string;
};
// Verification here means the linked repository artefact exists, not an
// independent security certification, client engagement or measured outcome.
const repo = "https://github.com/riyadsarkar07/riyad.sarkar";
const source = repo + "/blob/f81751344353f3eed0444b40b581960dd73deb78/";
export const caseStudies: CaseStudy[] = [{
  title: "Portfolio & client support portal",
  slug: "portfolio-support-portal", type: "technical project",
  status: "Source available · runtime validation pending",
  summary: "A Next.js portfolio with a Supabase-backed client portal, appointment requests, support tickets and role-aware staff access.",
  clientType: "Personal project",
  authorisation: "Public source-code review of the owner's repository; no client records accessed.",
  context: "The public repository contains a personal website and authenticated support and appointment workflows.",
  problem: "Separate public professional information from account-specific support and administrative workflows.",
  constraints: "Existing authentication, database schema and working integrations must remain intact. No production records are used as evidence.",
  method: "Inspect route boundaries, server actions, migration definitions and existing regression tests.",
  actions: ["Documented the existing route and role boundaries.", "Identified contact and consultation server actions and database RPCs.", "Reviewed source-level queue regression coverage."],
  outcome: "The linked source documents the implementation. Runtime behaviour and security effectiveness are not independently verified.",
  hardening: ["Validate row isolation with separate synthetic users in a non-production environment.", "Review effective grants and privileged RPCs.", "Test protected routes and support workflows before release."],
  evidence: [{label:"Repository",url:repo},{label:"Route guard",url:source+"middleware.ts"},{label:"Admin server layout",url:source+"app/admin/layout.tsx"},{label:"Queue regression tests",url:source+"tests/chat-queue.test.mjs"}],
  tools:["Next.js","TypeScript","Supabase"],repoUrl:repo,verified:true,confidential:false,lastReviewed:"2026-11-30",
  limitations:"Source inspection only. No penetration test, production access, verified client outcome or performance measurement is claimed.",
  lessons:"Keep marketing content separate from protected workflows and test authorisation at the server and database boundaries."
}];

export type Credential = {name:string; issuer:string; issuedDate:string; expiryDate?:string; credentialId?:string; verificationUrl:string; status:"owner-confirmed"|"pending"; public:boolean};
export const credentials: Credential[] = [];
export function publicCases(items: CaseStudy[]) {
  return items.filter(item => item.verified && !item.confidential && item.evidence.length > 0);
}
export function publicCredentials(items: Credential[]) {
  return items.filter(item => item.public && item.status === "owner-confirmed" && item.verificationUrl.startsWith("https://"));
}
