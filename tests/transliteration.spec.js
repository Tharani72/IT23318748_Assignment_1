const { test, expect } = require('@playwright/test');

const scenarios = [
    // Renumbered to start from 0004 to follow assignment rules
    { id: 'Pos_Fun_0004', input: 'mama pitaratakata yanavaa.' },
    { id: 'Pos_Fun_0005', input: 'kamal pereidhaa eyaagee girlfriend ekka galle face giyaa.' },
    { id: 'Pos_Fun_0006', input: 'mama kadeita gihin palathuru saha elavalu gaththaa.' },
    { id: 'Pos_Fun_0007', input: 'api iiyee aedhum kadeikata gihin saariyak saha sudhu paata gavumak gaththaa, eekata Rs. 4500 giyaa.' },
    { id: 'Pos_Fun_0008', input: 'committee meeting eka 10.30ta patan gannavaa.' },
    { id: 'Pos_Fun_0009', input: 'adha vaessa vaedi nisaa siithala kaeema jaathi kanna mata baee.' },
    { id: 'Pos_Fun_0010', input: 'shriyaata oyaava ehema maGAharinna baehae.' },
    { id: 'Pos_Fun_0011', input: 'mama Teams eken edhaa havasa lecture ekata aavaa.' },
    { id: 'Pos_Fun_0012', input: 'siiyaa aachchith ekka heta havasa katharagama yanna hadhannee.' },
    { id: 'Pos_Fun_0013', input: 'eyaalaa heta raeta chithrapatiya balanna yanavaa.' },
    { id: 'Pos_Fun_0014', input: 'anee haloo ! eekanam niyamayi !!' },
    { id: 'Pos_Fun_0015', input: 'adha dhinaya 2026-01-25 vee.' },
    { id: 'Pos_Fun_0016', input: 'leen paetiyaa tika tika vathura bonavaa.' },
    { id: 'Pos_Fun_0017', input: 'karuNaakarala mata mee udhavva vitharak karanna.' },
    { id: 'Pos_Fun_0018', input: 'suba dhavasak veevaa haemootama!' },
    { id: 'Pos_Fun_0019', input: 'sachini oyaata meeka adha dhavasa athulatha karanna puluvandha?' },
    { id: 'Pos_Fun_0020', input: 'api iiLaga sathiyee aaththammalaagee gedhara yamu.' },
    { id: 'Pos_Fun_0021', input: 'mama beheth ganna yanavaa!!!' },
    { id: 'Pos_Fun_0022', input: 'mata komadu kiloo 1k dhenna.' },
    { id: 'Pos_Fun_0023', input: 'eyaa iiyee koovilata giyaa. ' },
    { id: 'Pos_Fun_0024', input: 'magee mobile phone eka vaeda naee.' },
    { id: 'Pos_Fun_0025', input: 'api heta dhaLaDHAa maaligaavata yamudha ?' },
    { id: 'Pos_Fun_0026', input: 'mata hodhatama nidhimathayi.' },
    { id: 'Pos_Fun_0027', input: 'mata iiyee podi kaalee yaaluvek hamba vunaa. api dhennaa ekathu velaa hodha trip ekak yanna plan kalaa. api hithuvee nuvara eliye gihin siithala kaalee lassana photos tikak ganna.' },

    // Negative cases
    { id: 'Neg_Fun_0001', input: 'eyaatahodhatamasaniipanaee.' },
    { id: 'Neg_Fun_0002', input: 'dhuvanavaaaaaaaaaa' },
    { id: 'Neg_Fun_0003', input: 'aeya !!! ??? udarata@@naetum/// natanavaa.' },
    { id: 'Neg_Fun_0004', input: 'ohum haemadaama baeQQkuvata yanavaaa.' },
    { id: 'Neg_Fun_0005', input: 'mama oyaata (rahasak) kiyannadha?' },
    { id: 'Neg_Fun_0006', input: 'Red hat and pink dress.' },
    { id: 'Neg_Fun_0007', input: 'hmmm' },
    { id: 'Neg_Fun_0008', input: 'harischandhra ( ( ( ) ) ) katharagama innee.' },
    { id: 'Neg_Fun_0009', input: 'mageem account ekeew salli thiyemnavaa.' },
    { id: 'Neg_Fun_0010', input: 'nimal poth 3 4 liyalaa thiyanavaa.' },
];

test.describe('SwiftTranslator Automation', () => {

    test.setTimeout(180000); // 3 minutes total timeout

    for (const data of scenarios) {
        test(`Test Case ${data.id}`, async ({ page }) => {
            // FIX 1: Use domcontentloaded to avoid waiting for slow ads
            await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

            const inputField = page.locator('textarea').first();
            await inputField.waitFor({ state: 'visible' });
            
            // FIX 2: Use pressSequentially instead of fill to trigger Sinhala conversion
            await inputField.pressSequentially(data.input, { delay: 15 });

            // Wait for conversion
            await page.waitForTimeout(4000); 
            
            const outputField = page.locator('textarea').last();
            const actualOutput = await outputField.inputValue();

            console.log(`\n-----------------------------------`);
            console.log(`TC ID: ${data.id}`);
            console.log(`RESULT: ${actualOutput}`);
            console.log(`-----------------------------------`);
            
            expect(actualOutput.length).toBeGreaterThan(0);
        });
    }

    // FIX 3: Renamed to Pos_UI_0002 to avoid sample overlap
    test('Pos_UI_0002: Output clears when input is deleted', async ({ page }) => {
        await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
        const inputField = page.locator('textarea').first();
        const outputField = page.locator('textarea').last();
        
        await inputField.fill('Testing Update');
        await page.waitForTimeout(2000);
        await inputField.fill('');
        await page.waitForTimeout(2000);
        
        const output = await outputField.inputValue();
        expect(output).toBe('');
    });
});