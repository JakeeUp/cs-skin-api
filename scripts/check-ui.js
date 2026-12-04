// Run against the local frontend with playwright-cli run-code --filename scripts/check-ui.js.
async (page) => {
    const check = (condition, message) => { if (!condition) throw new Error(message); };
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const base = new URL(page.url()).origin;
    const api = 'http://127.0.0.1:58081';
    const originalBase = await page.evaluate(() => localStorage.getItem('apiBase'));
    try {
        await page.route('**/*', route => route.continue());
        await page.route(`${api}/**`, route => route.abort());
        await page.setViewportSize({ width: 1440, height: 1120 });
        await page.goto(`${base}/?api=${encodeURIComponent(api)}`);
        await page.locator('#featuredSkin button').waitFor();
        check(await page.locator('#demoBanner').isVisible(), 'Missing sample-price disclosure');
        check(await page.locator('#trendingGrid .skin-card').count() === 8, 'Trending cards missing');
        check(await page.locator('.field-tools').isVisible(), 'Catalog workbench missing');
        check(await page.locator('#trendingGrid .skin-finish').first().innerText() === 'Redline', 'Weapon and finish hierarchy broken');
        check(await page.locator('#chaosLayer').count() === 0, 'Legacy popups remain');
        await page.locator('#featuredSkin button').click();
        check(await page.locator('#skinModal').isVisible(), 'Featured card does not open');
        await page.keyboard.press('Escape');
        check(await page.locator('#featuredSkin button').evaluate(el => el === document.activeElement), 'Modal did not restore focus');
        await page.getByRole('button', { name: 'Explore the market' }).click();
        check(await page.locator('#searchResults .skin-card').count() === 8, 'Quick search failed');
        await page.locator('#minPrice').fill('10');
        await page.locator('#maxPrice').fill('40');
        await page.locator('#applyBtn').click();
        check(await page.locator('#searchResults .skin-card').count() === 3, 'Demo price range ignored');
        await page.locator('#resetBtn').click();
        check(await page.locator('#searchResults .skin-card').count() === 8, 'Reset did not restore results');
        await page.locator('#viewList').click();
        check(await page.locator('#viewList').getAttribute('aria-pressed') === 'true', 'List view is not selected');
        await page.locator('#viewGrid').click();
        await page.locator('#minPrice').fill('100');
        await page.locator('#maxPrice').fill('10');
        await page.locator('#applyBtn').click();
        check((await page.locator('#searchResults').innerText()).includes('valid price range'), 'Invalid range accepted');
        await page.locator('#resetBtn').click();
        await page.locator('#weaponSelect').selectOption('M4A1-S');
        await page.locator('#searchBtn').click();
        check(await page.locator('#searchResults .skin-card').count() === 0, 'Unsupported demo weapon returned unrelated skins');
        await page.locator('[data-page="budget"]').click();
        await page.locator('#budgetInput').fill('100');
        await page.locator('#budgetWeapon').selectOption('AK-47');
        await page.locator('#optimizeBtn').click();
        check(await page.locator('#budgetResults .skin-card').count() > 0, 'Budget results missing');
        await page.locator('#budgetInput').fill('-1');
        await page.locator('#optimizeBtn').click();
        check((await page.locator('#budgetResults').innerText()).includes('Enter a budget'), 'Negative budget accepted');
        await page.locator('[data-page="loadout"]').click();
        await page.locator('#loadoutWeapons').fill('100');
        await page.locator('#loadoutKnife').fill('50');
        await page.locator('#buildBtn').click();
        const knife = page.locator('.slot-section').filter({ has: page.locator('.slot-icon.knife') });
        check(await knife.locator('.skin-card').count() === 0, 'Demo knife exceeded its budget');
        await page.locator('#sideCT').click();
        await page.locator('#buildBtn').click();
        check(await page.locator('#sideCT').getAttribute('aria-pressed') === 'true', 'CT side not selected');
        check((await page.locator('#loadoutResults').innerText()).includes('M4A4'), 'CT results missing');
        for (const width of [320, 390, 680, 768, 1024, 1440, 1920]) {
            await page.setViewportSize({ width, height: 1000 });
            for (const screen of ['home', 'market', 'budget', 'loadout']) {
                await page.locator(`[data-page="${screen}"]`).click();
                check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Horizontal overflow at ${width}px on ${screen}`);
            }
        }
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.locator('[data-page="home"]').click();
        check(await page.locator('.feature-art img').evaluate(el => getComputedStyle(el).transitionDuration === '0s'), 'Reduced-motion fallback missing');
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        // Exercise the distinct live API shape without spending Steam/SkinsTrack quota.
        const sample = await page.evaluate(async () => (await import('/js/demo-data.js')).DEMO_SKINS['AK-47'][0]);
        const live = { name: sample.name, price_cents: 4244, icon_url: sample.icon_url,
            market_url: sample.market_url, skinstrack: { price_cents: 4244, liquidity: 91, count: 12, volume: 5 } };
        await page.unroute(`${api}/**`);
        await page.route(`${api}/**`, route => {
            const path = new URL(route.request().url()).pathname;
            const body = path === '/health' ? { status: 'ok' }
                : path === '/skinstrack/status' ? { configured: true, items: 12 }
                : path === '/search' ? { results: [sample] }
                : { items: [live] };
            return route.fulfill({ json: body, headers: { 'Access-Control-Allow-Origin': '*' } });
        });
        await page.reload();
        await page.locator('#featuredSkin button').waitFor();
        check(await page.locator('#demoBanner').count() === 0, 'Mock live API entered demo mode');
        check((await page.locator('#trendingGrid').innerText()).includes('SkinsTrack price'), 'Live discovery source mislabeled');
        check(!(await page.locator('#trendingGrid').innerText()).includes('0 listings'), 'Invented live listing count');
        await page.locator('#trendingGrid .skin-card').first().click();
        check((await page.locator('#skinModal').innerText()).includes('Open the Steam listing for its current price'), 'SkinsTrack price incorrectly presented as Steam quote');
        await page.keyboard.press('Escape');
        await page.getByRole('button', { name: 'Explore the market' }).click();
        await page.locator('#searchResults button.skin-card').first().waitFor();
        check((await page.locator('#searchResults').innerText()).includes('Steam price'), 'Live search source mislabeled');
        check(errors.length === 0, `Runtime errors: ${errors.join('; ')}`);
        await page.unroute(`${api}/**`);
        await page.route(`${api}/**`, route => route.abort());
        await page.reload();
        await page.locator('#featuredSkin button').waitFor();
        return 'Passed: discovery, modal/focus, search, filters/reset, demo honesty, budgets, loadouts, live API shapes, reduced motion, and all four screens at seven viewport widths.';
    } finally {
        await page.unroute(`${api}/**`);
        await page.evaluate(({ base, originalBase }) => {
            history.replaceState(null, '', base);
            if (originalBase === null) localStorage.removeItem('apiBase');
            else localStorage.setItem('apiBase', originalBase);
        }, { base, originalBase });
    }
}
