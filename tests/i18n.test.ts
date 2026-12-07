import { describe, expect, it } from "vitest";
import { translate } from "../client/i18n";

describe("interface translations", () => {
  it("localizes interface messages and interpolates values verbatim", () => {
    expect(translate("zh-CN", "Work week")).toBe("工作周");
    expect(translate("en", "Work week")).toBe("Work week");
    expect(translate("zh-CN", "Updated {time}", { time: "10:30" })).toBe(
      "更新于 10:30",
    );
    expect(translate("zh-CN", "{title}, home", { title: "Busy {time}" })).toBe(
      "Busy {time}，首页",
    );
  });
  it("leaves unknown messages and inherited object names unchanged", () => {
    expect(translate("zh-CN", "Unknown server message")).toBe(
      "Unknown server message",
    );
    expect(translate("zh-CN", "toString")).toBe("toString");
  });
});
