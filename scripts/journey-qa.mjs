import { chromium } from "playwright";
import assert from "node:assert/strict";
const host = "http://127.0.0.1:3489";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--disable-gpu"],
});
const page = await browser.newPage({
  reducedMotion: "reduce",
  viewport: { width: 1440, height: 900 },
});
page.setDefaultTimeout(10000);
const errors = [];
page.on("pageerror", (err) => errors.push(err.message));
const el = (s) => page.locator(s),
  button = (name) => page.getByRole("button", { name, exact: true });
async function visit(url) {
  const res = await page.goto(host + url);
  assert.equal(res.status(), 200);
  await page.waitForTimeout(300);
}
async function next(url) {
  await el(".planNav .btn").click();
  await page.waitForURL(host + url);
  await el("h1").waitFor();
}
try {
  await visit("/");
  await page.getByText("Sigiriya, Sri Lanka", { exact: true }).waitFor();
  assert.equal(await page.locator(".slideBar button").count(), 0);
  await button("Next tour").click();
  assert.match(await el('.fan [data-pos="0"]').innerText(), /Ancient Cities/);
  await el(".sigItem button").nth(2).click();
  assert.match(await el(".sigItem a").getAttribute("href"), /tea-trails/);
  await el(".questions summary").nth(1).press("Enter");
  assert.equal(await el(".questions details[open]").count(), 2);
  await button("Tours menu").click();
  await el(".dropdown a").first().click();
  await page.waitForURL("**/tours/hills-to-coast");
  await el("#itinerary .spread button").click();
  assert.equal(await el(".day p").count(), 10);
  await el("#itinerary .spread button").click();
  assert.equal(await el(".day p").count(), 0);
  await el(".day button").nth(2).click();
  assert.equal(await el(".day p").count(), 1);
  await el(".tabLine a").nth(4).click();
  await page.waitForURL("**/#gallery".replace("/#", "#"));
  await el(".galleryRow button").first().press("Enter");
  await el("dialog[open]").waitFor();
  await page.keyboard.press("ArrowRight");
  assert.match(await el("dialog .photoControls").textContent(), /02/);
  await page.keyboard.press("Escape");
  await el("dialog").waitFor({ state: "hidden" });
  console.log(
    "Home navigation, sliders, FAQ, itinerary, anchors and keyboard gallery passed",
  );
  await visit("/tours");
  await el(".resultBar select").selectOption("Shortest first");
  assert.match(await el(".tourGrid h2").first().textContent(), /South Coast/);
  await el(".filters input").fill("no such tour");
  await el(".filters button").click();
  await el(".recovery").waitFor();
  await el(".recovery button").click();
  assert.equal(await el(".tourGrid article").count(), 5);
  await page.route("**/api/tours", (r) => r.fulfill({ status: 503 }), {
    times: 1,
  });
  await el(".filters input").fill("Kandy");
  await el(".filters button").click();
  await el(".recovery button").click();
  await el(".tourGrid article:only-child").waitFor();
  assert.equal(await el(".filters input").inputValue(), "Kandy");
  await visit("/travel-guide");
  await el("button.topic").filter({ hasText: "Rail journeys" }).click();
  assert.equal(await el(".browse .cardLink").count(), 1);
  await visit("/experiences");
  await button("Wellness").click();
  await el(".featureRow a.btn").click();
  await page.waitForURL("**/garden-wellness");
  await el(".overview .btn").click();
  await page.waitForURL("**/contact?experience=garden-wellness");
  assert.equal(await el("[name=topic]").inputValue(), "Garden wellness");
  await visit("/destinations");
  await button("Wildlife").click();
  assert.equal(await el(".placeGrid a").count(), 2);
  await el(".placeGrid a").first().click();
  await page.waitForURL("**/yala");
  await el(".banner .btn").click();
  await page.waitForURL("**/style?place=yala");
  await next("/plan-my-trip/dates");
  await next("/plan-my-trip/interests");
  assert.match(await el(".chosen").textContent(), /Yala/);
  console.log(
    "Catalogue filters, sorting, recovery, linked experiences and destination handoff passed",
  );
  await visit("/customise-tour?tour=south-coast");
  await button("Increase Galle").click();
  await button("Remove Mirissa").click();
  await el("button.add").click();
  await el('[aria-label="Choose destination"]').selectOption("Ella");
  await next("/plan-my-trip/review");
  assert.match(await el(".summary").innerText(), /5 days/);
  assert.match(await el(".summary").innerText(), /South Coast/);
  await visit("/tours/island-retreat");
  await el("#enquiry [name=email]").fill("guest@example.com");
  await el("#enquiry [name=adults]").selectOption("3");
  await el("#enquiry button").click();
  await page.waitForURL("**/enquire?tour=island-retreat");
  assert.equal(await el("[name=email]").inputValue(), "guest@example.com");
  assert.match(await el(".summary").innerText(), /3 adults/);
  console.log("Custom nights, remove, add and quick enquiry passed");
  await page.setViewportSize({ width: 390, height: 850 });
  await visit("/");
  await button("Toggle navigation").click();
  await el('#navigation a[href="/about"]').click();
  await page.waitForURL("**/about");
  await visit("/");
  await el(".quick [name=days]").selectOption("7 days");
  await el(".quick button").click();
  await page.waitForURL("**/style?**");
  await el(".choices button").first().click();
  await next("/plan-my-trip/dates");
  assert.equal(
    await el(".planFields .two select").last().inputValue(),
    "7 days",
  );
  await el(".textAction").click();
  await el(".planNav .btn").click();
  await el(".alert").waitFor();
  const date = (d) =>
    new Date(Date.now() + 86400000 * d).toISOString().slice(0, 10);
  await el("[type=date]").first().fill(date(50));
  await el("[type=date]").last().fill(date(58));
  await button("Increase children").click();
  await next("/plan-my-trip/interests");
  await el(".choices button").nth(1).click();
  await el(".planFields select").selectOption("Minneriya");
  await next("/plan-my-trip/stays");
  await el(".choices button").nth(2).click();
  await el("textarea").fill("Garden view room");
  await next("/plan-my-trip/route");
  await el(".stop").filter({ hasText: "Minneriya" }).waitFor();
  await next("/plan-my-trip/review");
  await button("Edit Accommodation").click();
  await page.waitForURL("**/stays");
  assert.equal(await el("textarea").inputValue(), "Garden view room");
  await next("/plan-my-trip/route");
  await next("/plan-my-trip/review");
  await next("/enquire");
  await page.getByText(/Demo only/).waitFor();
  await el("button[type=submit]").click();
  assert.equal(await el(".invalid").count(), 3);
  await el("[name=name]").fill("Test Traveller");
  await el("[name=email]").fill("test@example.com");
  await el("form select").selectOption("Phone");
  await el("[name=privacy]").check();
  await el("button[type=submit]").click();
  await el("#phone-error").waitFor();
  await el("[name=phone]").fill("+1 202 555 0123");
  let id = "";
  await page.route("**/api/enquiries", async (r) => {
    const body = r.request().postDataJSON();
    assert.equal(body.trip.days, 9);
    assert.equal(body.trip.children, 1);
    assert.equal(body.trip.stay, "Private villas");
    assert.equal(
      body.trip.route.reduce((n, s) => n + s.nights, 0),
      8,
    );
    if (!id) {
      id = body.id;
      await r.fulfill({ status: 503 });
    } else {
      assert.equal(body.id, id);
      await r.continue();
    }
  });
  await el("button[type=submit]").click();
  await el(".alert").waitFor();
  await el("button[type=submit]").click();
  await page.waitForURL("**/thank-you");
  const confirmation = page.getByRole("dialog", { name: "Demo enquiry saved" });
  await confirmation.waitFor();
  assert.match(await confirmation.textContent(), new RegExp(id));
  await confirmation.getByRole("button", { name: "Done" }).click();
  await confirmation.waitFor({ state: "hidden" });
  await el(".reference").waitFor();
  assert.equal(await el(".reference").textContent(), "Reference" + id);
  assert.equal(
    await page.evaluate(() => sessionStorage.getItem("seren-trip-v1")),
    null,
  );
  assert.deepEqual(errors, []);
  console.log(
    "Mobile menu, planner, exact dates, editing, consent, phone, retry and demo receipt passed",
  );
} finally {
  await browser.close();
}
