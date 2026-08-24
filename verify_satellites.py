from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1280, 'height': 720})
    page.goto('http://localhost:8000')
    page.wait_for_timeout(2000)

    # Enable all layers
    page.check('#global-toggle')
    page.wait_for_timeout(2000)

    page.screenshot(path='/home/jules/verification/satellites_active.png')
    print("Saved screenshot to /home/jules/verification/satellites_active.png")

    browser.close()
