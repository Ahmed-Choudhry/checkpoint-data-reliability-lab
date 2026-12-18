"""Exercise the report and capture the incident at desktop and mobile sizes."""
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as api:
    browser = api.chromium.launch(executable_path=os.getenv('CHROME'), args=['--disable-gpu'])
    for width in (1440, 820, 390, 320):
        page = browser.new_page(viewport={'width':width, 'height':900})
        errors = []
        page.on('pageerror', lambda error: errors.append(error))
        page.goto(os.getenv('LAB_URL','http://127.0.0.1:8000'))
        for i, volume in enumerate(['252', '156', '252', '252']):
            button = page.locator('nav button').nth(i)
            button.focus()
            page.keyboard.press('Enter')
            assert button.get_attribute('aria-pressed')=='true'
            assert page.locator('#stats b').first.inner_text()==volume
            assert page.locator('tr.stale').count()==(2 if i==1 else 0)
            evidence = page.locator('#trace span').all_text_contents()
            assert evidence[2]==['0 duplicates','1 duplicate','0 duplicates','96 duplicates'][i]
            assert evidence[1]==['252 inserted','156 inserted','96 inserted','0 inserted'][i]
            assert evidence[4]==['252 unique events','408 unique events','504 unique events','504 unique events'][i]
            assert evidence[5]==('6/7 checks passed' if i==1 else '7/7 checks passed')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            if i==1 and width in (1440,390) and not os.getenv('SKIP_CAPTURE'):
                name = 'desktop' if width==1440 else 'mobile'
                page.locator('h1').click()
                page.screenshot(path=f'docs/{name}.png', full_page=True)
        page.locator('nav button').nth(1).click()
        page.select_option('#airport','VLA')
        assert page.locator('tbody tr').count()==2
        assert page.locator('#stats b').first.inner_text()=='—'
        page.locator('nav button').nth(2).click()
        assert page.locator('#stats b').first.inner_text()=='96'
        page.locator('nav button').nth(3).click()
        assert page.locator('#stats b').first.inner_text()=='96'
        assert page.locator('tbody .volume b').all_text_contents()==['52','44']
        page.select_option('#airport','NTH')
        assert page.locator('#stats b').first.inner_text()=='84'
        page.select_option('#airport','')
        assert page.locator('#stats b').first.inner_text()=='252'
        assert not errors, errors
        print(width,'passed')
        page.close()
    browser.close()
