
from playwright.sync_api import sync_playwright

def verify_upload_button():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            # Navigate to the dashboard
            page.goto("http://localhost:3000")

            # Wait for the button to be visible
            button = page.get_by_role("button", name="Import CSV")
            button.wait_for(state="visible")

            # Verify the hidden input exists
            input_element = page.locator("input[type='file']")

            # Check if input is hidden
            is_hidden = input_element.evaluate("el => el.classList.contains('hidden') || window.getComputedStyle(el).display === 'none'")
            print(f"Input is hidden: {is_hidden}")

            # Check if button is clickable and not disabled
            print(f"Button disabled: {button.is_disabled()}")

            # Take screenshot
            page.screenshot(path="verification/upload_button.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_upload_button()
