
from playwright.sync_api import sync_playwright

def verify(page):
    page.goto("http://localhost:3000")

    # Wait for the button to be visible
    page.wait_for_selector("button:has-text(\"Import CSV\")")

    # Check that input is hidden
    file_input = page.locator("input[type=\"file\"]")
    is_hidden = file_input.evaluate("el => el.classList.contains(\"hidden\")")
    print(f"Input is hidden: {is_hidden}")

    # Check button is visible
    button = page.locator("button:has-text(\"Import CSV\")")
    print(f"Button is visible: {button.is_visible()}")

    # Take screenshot
    page.screenshot(path="verification/upload_button.png")

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    try:
        verify(page)
    except Exception as e:
        print(e)
    finally:
        browser.close()
