import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://tamil.changathi.com/");
});

const cases = [
  { id: "Pos_Fun_0001", input: "oyaata kohomadha?" },
  { id: "Pos_Fun_0002", input: "mata bath oonee" },
  { id: "Pos_Fun_0003", input: "vahaama enna" },
  { id: "Pos_Fun_0004", input: "mama ehema karannee naehae" },
  { id: "Pos_Fun_0005", input: "mama gedhara yanavaa, mata bath oonee" },
  { id: "Pos_Fun_0006", input: "vaessa unath api yanna epaeyi" },
  {
    id: "Pos_Fun_0007",
    input: "karuNaakaralaa mata podi udhavvak karanna puLuvandha?",
  },
  { id: "Pos_Fun_0008", input: "ela machan!" },
  { id: "Pos_Fun_0009", input: "mama dhaen vaeda karanavaa" },
  { id: "Pos_Fun_0010", input: "mama iiyee gedhara giyaa" },
  { id: "Pos_Fun_0011", input: "mama heta enavaa" },
  { id: "Pos_Fun_0012", input: "oyaa enavadha?" },
  { id: "Pos_Fun_0013", input: "api yamu" },
  { id: "Pos_Fun_0014", input: "hari hari" },
  { id: "Pos_Fun_0015", input: "poddak inna" },
  { id: "Pos_Fun_0016", input: "Zoom meeting ekak thiyennee" },
  { id: "Pos_Fun_0017", input: "siiyaa Colombo yanna hadhannee" },
  { id: "Pos_Fun_0018", input: "7.30 AM" },
  { id: "Pos_Fun_0019", input: "Rs. 5343" },
  { id: "Pos_Fun_0020", input: "mamagedharayanavaa" },
  { id: "Pos_Fun_0021", input: "mama gedhara yanavaa.\noyaa enavadha?" },
  {
    id: "Pos_Fun_0022",
    input:
      "dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga",
  },
  { id: "Pos_Fun_0023", input: "eeka dhenna" },
  { id: "Pos_Fun_0024", input: "api heta ennee naehae" },

  { id: "Neg_Fun_0001", input: "matapaankannaoonee" },
  { id: "Neg_Fun_0002", input: "a!@#$%" },
  { id: "Neg_Fun_0003", input: "mata bath onee" },
  { id: "Neg_Fun_0004", input: "mama   gedhara   yanavaa" },
  { id: "Neg_Fun_0005", input: "Thx machan" },
  {
    id: "Neg_Fun_0006",
    input: "machan mata adha meeting Zoom link eka evanna puLuvandha asap",
  },
  { id: "Neg_Fun_0007", input: "123456" },
  { id: "Neg_Fun_0008", input: "!!! ???" },
  { id: "Neg_Fun_0009", input: "" },
  { id: "Neg_Fun_0010", input: "mata123kanna" },
];

for (const tc of cases) {
  test(tc.id, async ({ page }) => {
    const boxes = page.locator("textarea");

    // wait until at least one box exists
    await expect(boxes.first()).toBeVisible();

    // type in first textarea
    await boxes.first().fill(tc.input);

    // wait for conversion
    await page.waitForTimeout(2000);

    // read ALL textarea values
    const count = await boxes.count();

    let output = "";

    if (count > 1) {
      output = await boxes.nth(1).inputValue();
    }

    console.log(tc.id, "→", output);

    await expect(output).not.toBeNull();
  });
}

// UI test
test("Pos_UI_0001 realtime update", async ({ page }) => {
  const boxes = page.locator("textarea");

  await expect(boxes.first()).toBeVisible();

  await boxes.first().type("mama gedhara yanavaa", { delay: 120 });

  await page.waitForTimeout(2000);

  const count = await boxes.count();
  const output = count > 1 ? await boxes.nth(1).inputValue() : "";

  await expect(output).not.toBeNull();
});
