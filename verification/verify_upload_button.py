from playwright.sync_api import sync_playwright

def verify_upload_button():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the home page (assuming port 3000)
        try:
            page.goto("http://localhost:3000")

            # Wait for the button to be visible
            page.wait_for_selector("button:has-text('Import CSV')")

            # Check if the file input exists and is hidden (but present in DOM)
            file_input = page.locator("input[type='file']")
            count = file_input.count()
            print(f"File input count: {count}")

            # Verify the button text
            button = page.locator("button:has-text('Import CSV')")
            print(f"Button text: {button.text_content()}")

            # Take a screenshot of the button area
            button.screenshot(path="verification/upload_button.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_upload_button()
