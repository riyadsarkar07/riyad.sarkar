import assert from "node:assert/strict";
import { test } from "node:test";
import { contactFormSchema } from "../lib/contact-schema.ts";
test("contact schema rejects invalid email, short and oversized messages",()=>{
  const valid={name:"Test User",email:"test@example.com",projectType:"Security Consultation",message:"Synthetic validation only; no request is sent."};
  assert.ok(contactFormSchema.safeParse(valid).success);
  for(const patch of [{email:"not-an-email"},{message:"short"},{message:"x".repeat(4001)},{projectType:"not-supported"}]) assert.equal(contactFormSchema.safeParse({...valid,...patch}).success,false);
});
