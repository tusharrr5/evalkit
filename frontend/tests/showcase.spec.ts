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
