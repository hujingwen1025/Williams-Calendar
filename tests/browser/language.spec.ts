import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// A single login keeps the shared fixture's production rate limit intact.
test("language toggle localizes only the interface and preserves calendar state and event content", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/?view=timeGridWeek&date=2026-11-09");
  await expect(page.locator(".calendar-event")).toHaveCount(4);
  await page
    .getByRole("button", { name: "Zoom in calendar", exact: true })
    .click();
  const url = page.url();
  await page
    .getByRole("button", { name: "Switch to Chinese", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(
    page.getByRole("button", { name: "今天", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "周", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("button", { name: "重置日历缩放（125%）", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".calendar-event .event-title").first()).toHaveText(
    "忙碌",
  );
  await expect(page.getByRole("heading", { level: 1 })).toContainText("2026");
  expect(page.url()).toBe(url);
  await page
    .getByLabel("更多日历视图", { exact: true })
    .selectOption("workWeek");
  await expect(page.getByLabel("更多日历视图", { exact: true })).toHaveValue(
    "workWeek",
  );
  await page.getByRole("button", { name: "月", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "2026年11月",
  );
  await page.reload();
  await expect(
    page.getByRole("button", { name: "切换为英文", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "2026年11月",
  );
  await page.getByRole("button", { name: "查看详情", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "查看日程详情", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("checkbox", { name: "保持登录", exact: true }),
  ).toBeVisible();
  await page
    .getByLabel("日历密码", { exact: true })
    .fill("browser-viewer-password");
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "查看详情", exact: true })
    .click();
  await expect(page.getByText("Design review", { exact: true })).toBeVisible();
  await expect(
    page.getByText("Secret medical appointment", { exact: true }),
  ).toHaveCount(0);
  await page.getByText("Design review", { exact: true }).click();
  const details = page.getByRole("complementary", {
    name: "日程详情",
    exact: true,
  });
  await expect(
    details.getByRole("heading", { name: "Design review", exact: true }),
  ).toBeVisible();
  await expect(
    details.getByText("Roadmap planning", { exact: true }),
  ).toBeVisible();
  await expect(details.getByText("Studio 4", { exact: true })).toBeVisible();
  await expect(details.getByText("William", { exact: true })).toBeVisible();
  await expect(details.getByText("Alex", { exact: true })).toBeVisible();
  await expect(details.getByText("组织者", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "关闭日程详情", exact: true }).click();
  await page
    .locator(".detail-event")
    .getByText("Busy", { exact: true })
    .click();
  await expect(
    details.getByRole("heading", { name: "Busy", exact: true }),
  ).toBeVisible();
  await expect(
    details.getByText("Keep this event description in English.", {
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: "关闭日程详情", exact: true }).click();
  await page.getByRole("button", { name: "显示偏好", exact: true }).click();
  await expect(page.getByLabel("每周起始日", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("option", { name: "星期一", exact: true }),
  ).toBeAttached();
  await page.getByRole("button", { name: "关闭对话框", exact: true }).click();
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(
      page.getByRole("button", { name: "切换为英文", exact: true }),
    ).toBeInViewport();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByRole("button", { name: "日程", exact: true }).click();
    await page.getByRole("button", { name: "日历选项", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "日历选项", exact: true }),
    ).toBeInViewport();
    await page.getByRole("button", { name: "关闭对话框", exact: true }).click();
  }
  await page.screenshot({ path: testInfo.outputPath("chinese-mobile.png") });
  const a11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    a11y.violations.filter((v) =>
      ["critical", "serious"].includes(v.impact || ""),
    ),
  ).toEqual([]);
  await page.getByRole("button", { name: "切换为英文", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("button", { name: "Agenda", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Design review", { exact: true })).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Switch to Chinese", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Agenda", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});
