import assert from "node:assert/strict";
import { test } from "node:test";
import { enquiryLink } from "../src/data_files/company.ts";

test("project enquiry preserves readable newlines and localized questions", () => {
  for (const locale of ["en", "zh-CN"]) {
    const url = new URL(enquiryLink(locale));
    assert.equal(url.protocol, "mailto:");
    assert.equal(url.pathname, "info@airdb.com");
    assert.ok(
      url.searchParams
        .get("subject")
        .includes(locale === "en" ? "Project enquiry" : "项目需求咨询"),
    );
    const body = url.searchParams.get("body");
    assert.ok(body.includes(locale === "en" ? "Current systems" : "现有系统"));
    assert.ok(body.split("\n").length > 3);
    assert.ok(!body.includes("\\n"));
  }
});
