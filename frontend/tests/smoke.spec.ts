import { test, expect } from "@playwright/test";
test("compare versions, inspect a false completion and rerun a fault", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (e) => errors.push(e.message));
	await page.goto("/");
	const button = (name: string) =>
		page.getByRole("button", { name, exact: true });
	await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
	await button("Run V1 vs V2 demo").click();
	await expect(page.getByText("Fault breakdown")).toBeVisible();
	await button("Comparison").click();
	await expect(page.getByText("Fault breakdown")).toHaveCount(1);
	await expect(page.getByText("Blocked", { exact: true })).toBeVisible();
	await expect(page.getByText("Approved", { exact: true })).toBeVisible();
	await page
		.getByRole("row")
		.filter({ hasText: "Service unavailable" })
		.first()
		.getByRole("button")
		.first()
		.click();
	await expect(
		page.getByRole("heading", { name: "State Inspector" }),
	).toBeVisible();
	for (const name of ["Before", "Expected", "Actual"])
		await expect(
			page.getByRole("columnheader", { name }).first(),
		).toBeVisible();
	await expect(
		page.getByText("False completion", { exact: true }),
	).toBeVisible();
	await expect(page.getByText("Unchanged").first()).toBeVisible();
	await button("Overview").click();
	await expect(page.getByText("Pass rate")).toBeVisible();
	await page.screenshot({ path: "test-results/overview.png" });
	await button("Reliability Lab").click();
	await page.locator("select[name=scenario]").selectOption("timeout-en");
	await button("Run evaluation").click();
	await expect(
		page.getByText("Lost confirmation", { exact: true }).first(),
	).toBeVisible();
	await expect(
		page.getByRole("row").filter({ hasText: "Lost confirmation" }).first(),
	).toContainText("duplicate booking");
	await button("State Inspector").click();
	await expect(
		page.getByText("Duplicate booking", { exact: true }).first(),
	).toBeVisible();
	await button("Release Reports").click();
	await expect(page.getByText(/Test the Tester · Reliable/)).toBeVisible();
	await page.setViewportSize({ width: 390, height: 844 });
	expect(
		await page.evaluate(() => document.documentElement.scrollWidth),
	).toBeLessThanOrEqual(390);
	expect(errors).toEqual([]);
});

test("browse contracts, review agent configuration and export a fresh comparison", async ({
	page,
}) => {
	await page.goto("/");
	const click = (name: string) =>
		page.getByRole("button", { name, exact: true }).click();
	await click("Scenarios");
	await page.getByLabel("Search scenarios").fill("timeout-hi");
	await expect(page.getByText(/"lost_confirmation"/)).toBeVisible();
	await click("Agents");
	await expect(page.getByLabel("Intent prompt")).toHaveCount(2);
	await click("Overview");
	await click("Run V1 vs V2 demo");
	await expect(page.getByText("Fault breakdown")).toBeVisible();
	await click("Evaluation Runs");
	await expect(page.getByText("Tool trace")).toBeVisible();
	await click("Release Reports");
	for (const format of ["JSON", "Markdown"]) {
		const download = page.waitForEvent("download");
		await page.getByRole("link", { name: format }).click();
		expect((await download).suggestedFilename()).toMatch(
			/evalkit-\d+\.(json|md)$/,
		);
	}
});

test("seeded evidence and evaluator failure simulation are independent", async ({
	page,
}) => {
	await page.goto("/");
	const picker = page.getByLabel("Run history");
	const seed = picker.locator("option").filter({ hasText: "Demo #" }).first();
	await picker.selectOption({ label: await seed.innerText() });
	await expect(page.getByText("60", { exact: true }).first()).toBeVisible();
	const button = (name: string) =>
		page.getByRole("button", { name, exact: true });
	await button("State Inspector").click();
	await expect(
		page.getByText("False completion", { exact: true }),
	).toBeVisible();
	await button("Release Reports").click();
	await button("Break Evaluator").click();
	await expect(page.getByText(/Test the Tester · Unreliable/)).toBeVisible();
	await expect(
		page.getByText("Simulated Release Gate · Blocked"),
	).toBeVisible();
	await expect(page.getByText("Approved", { exact: true })).toBeVisible();
	await button("Restore evaluator").click();
	await expect(page.getByText(/Test the Tester · Reliable/)).toBeVisible();
});
