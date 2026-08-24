import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1280, "height": 720})

        page.on("console", lambda msg: print("CONSOLE:", msg.text))
        page.on("pageerror", lambda err: print("PAGE ERROR:", err))

        await page.goto("http://localhost:8080/index.html")
        await page.wait_for_timeout(2000)

        # Open settings panel to show title
        await page.click("#gear")
        await page.wait_for_timeout(1000)

        await page.screenshot(path="/tmp/updated_ui_settings.png")

        # Toggle all layers
        global_toggle = await page.query_selector("#global-toggle")
        if global_toggle:
            await global_toggle.click()
            await page.wait_for_timeout(1500)

        await page.screenshot(path="/tmp/updated_ui_layers.png")
        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
