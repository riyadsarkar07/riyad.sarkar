import { test } from "node:test";
import assert from "node:assert/strict";
import { caseStudies, publicCases, publicCredentials, credentials, coreServices, scopeNotice } from "../data/portfolio.ts";
test("only source-backed non-confidential work is public",()=>{
  const example=caseStudies[0];assert.ok(example);
  assert.deepEqual(publicCases([{...example,confidential:true},{...example,verified:false},{...example,evidence:[]}]),[]);
  assert.equal(publicCases(caseStudies).length,1);
});
test("credentials default to hidden; pending and non-HTTPS credentials excluded",()=>{
  assert.deepEqual(publicCredentials(credentials),[]);
  const c={name:"Example",issuer:"Example",issuedDate:"2026",verificationUrl:"https://example.com/id",status:"pending",public:true};
  assert.deepEqual(publicCredentials([c,{...c,status:"owner-confirmed",verificationUrl:"http://example.com/id"}]),[]);
});
test("service scope is limited to five and prohibits sharing secrets",()=>{
  assert.equal(coreServices.length,5);
  assert.match(scopeNotice,/authorised/);assert.match(scopeNotice,/recovery codes/);
});
