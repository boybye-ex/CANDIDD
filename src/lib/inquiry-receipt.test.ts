import assert from "node:assert/strict";
import { test } from "node:test";
import { inquiryReceipt } from "./inquiry-receipt.ts";

test("summary joins shoot type and frame title and trims the email", () => {
  const receipt = inquiryReceipt({
    shootType: "Portrait",
    frameTitle: "Night Smile",
    email: " alex@example.com ",
  });

  assert.equal(receipt.summary, "Portrait · Night Smile");
  assert.equal(receipt.email, "alex@example.com");
});

test("summary is the shoot type alone when the frame title is blank", () => {
  const receipt = inquiryReceipt({
    shootType: "Portrait",
    frameTitle: "   ",
    email: "alex@example.com",
  });

  assert.equal(receipt.summary, "Portrait");
  assert.equal(receipt.summary.includes("·"), false);
});
