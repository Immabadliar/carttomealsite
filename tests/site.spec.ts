import {expect, test} from "@playwright/test";

test("homepage introduces Cart Menu without a cart demo", async ({page}) => {
  await page.goto("/");
  await expect(page.getByRole("heading",{name:"How many meals are in your cart?"})).toBeVisible();
  await expect(page.locator("#demo")).toHaveCount(0);
});

test("support and legal routes remain accessible", async ({page}) => {
  for (const route of ["/support","/privacy","/terms","/faq"]) {
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
  }
  expect((await page.goto("/404"))?.status()).toBe(404);
  expect((await page.goto("/delete-account"))?.status()).toBe(404);
});

test("legal drafts include substantive copy", async ({page}) => {
  for (const [route, section] of [["/privacy","Cart photos and grocery screenshots"],["/terms","Prices, renewal and cancellation"]]) {
    await page.goto(route);
    await expect(page.getByRole("heading",{name:"Prelaunch draft"})).toBeVisible();
    await expect(page.getByRole("heading",{name:section})).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",/noindex/);
  }
});
