import { expect, test } from "@playwright/test";
test("published Gemini evidence, version switching and reports", async ({
	page,
}) => {
	test.skip(!process.env.SHOWCASE, "Requires the static benchmark build");
	const errors: string[] = [];
	page.on("pageerror", (e) => errors.push(e.message));
	page.on("request", (req) => {
		if (req.method() !== "GET" || req.url().includes("/api/"))
			errors.push(req.url());
	});
	await page.goto("/");
	const click = (name: string) =>
		page.getByRole("button", { name, exact: true }).click();
	await expect(page.getByText("Latency & token usage")).toBeVisible();
	await expect(page.locator(".usage tbody tr")).toHaveCount(3);
	await expect(page.getByText("V1 baseline #10 · V2 rerun #25")).toBeVisible();
	await expect(page.locator(".hero strong")).toContainText("100%");
	const v2 = page.locator(".usage tbody tr").nth(1);
	for (const value of ["30 / 30", "2.34 s", "7.68 s", "$0.00146275"]) {
		await expect(v2).toContainText(value);
	}
	await expect(page.locator(".usage tbody tr").last()).toContainText("$0.");
	await expect(
		page.getByRole("button", { name: "Run V1 vs V2 demo" }),
	).toHaveCount(0);
	await expect(page.locator(".recharts-area-curve").first()).toBeVisible();
	await page.screenshot({ path: "test-results/public-overview.png" });
	await click("Compare agents");
	await page.getByLabel("Filter faults by language").selectOption("hi");
	await page
		.getByRole("row")
		.filter({ hasText: "Service unavailable" })
		.first()
		.getByRole("button")
		.first()
		.click();
	await expect(
		page.locator('select[aria-label="Evaluation"] option:checked'),
	).toContainText("outage-hi");
	await click("View V2 on this case");
	await expect(
		page.locator('select[aria-label="Evaluation"] option:checked'),
	).toContainText("V2 · outage-hi");
	await click("Tool trace");
	await expect(page.getByText(/input · .* output tokens/)).toBeVisible();
	await click("Release Reports");
	await click("Break Evaluator");
	await expect(
		page.getByText("Simulated Release Gate · Blocked"),
	).toBeVisible();
	for (const name of ["JSON", "Markdown"]) {
		const link = page.getByRole("link", { name });
		const report = await page.request.get((await link.getAttribute("href"))!);
		expect(report.ok()).toBeTruthy();
		if (name === "JSON") expect((await report.json()).runs).toHaveLength(60);
		else expect(await report.text()).toContain("release report");
	}
	await page.setViewportSize({ width: 390, height: 844 });
	await page.getByRole("button", { name: "Toggle sidebar" }).click();
	await click("Overview");
	await expect(page.getByText("Latency & token usage")).toBeVisible();
	expect(
		await page.evaluate(() => document.documentElement.scrollWidth),
	).toBeLessThanOrEqual(390);
	expect(errors).toEqual([]);
});

test("inspect a blocker, restore deep links and find the matching trace", async ({
	page,
}) => {
	test.skip(!process.env.SHOWCASE, "Requires recorded Gemini evidence");
	const click = (name: string) =>
		page.getByRole("button", { name, exact: true }).click();
	await page.goto("/");
	await click("Agent V1");
	await expect(page.locator(".hero strong")).toContainText("46.7%");
	await page.getByLabel("Run history").selectOption("10");
	await expect(page).toHaveURL(/job=10/);
	await click("Agent V2");
	await click("Inspect blocker");
	await expect(page.getByText(/database matches the contract/i)).toBeVisible();
	await expect(page).toHaveURL(/#state-inspector.*case=/);
	await click("Dark mode");
	await page.reload();
	await expect(
		page.getByLabel("Evaluation", { exact: true }).locator("option:checked"),
	).toContainText("repeat-en");
	await click("Light mode");
	await click("View V1 on this case");
	await expect(
		page.getByText("Duplicate booking", { exact: true }).first(),
	).toBeVisible();
	await page.goBack();
	await expect(page.getByText(/database matches the contract/i)).toBeVisible();
	await page.keyboard.press("Control+k");
	const search = page.getByLabel("Search pages and cases");
	await search.fill("timeout-en");
	await search.press("Enter");
	await expect(
		page.getByLabel("Evaluation", { exact: true }).locator("option:checked"),
	).toContainText("timeout-en");
	await click("Reliability Lab");
	await click("Slot conflict");
	await expect(page.locator(".labDetail .example")).toHaveCount(3);
	await page.locator(".labResult").first().click();
	await expect(
		page.getByRole("heading", { name: "State Inspector" }),
	).toBeVisible();
});
