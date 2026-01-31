const { test, expect } = require('@playwright/test');


const positiveScenarios = [
    
    { id: 'Pos_Fun_0001', input: 'mama pitaratakata yanavaa.', type: 'functional' },
    { id: 'Pos_Fun_0002', input: 'kamal pereidhaa eyaagee girlfriend ekka galle face giyaa.', type: 'functional' },
    { id: 'Pos_Fun_0003', input: 'mama kadeita gihin palathuru saha elavalu gaththaa.', type: 'functional' },
    { id: 'Pos_Fun_0004', input: 'api iiyee aedhum kadeikata gihin saariyak saha sudhu paata gavumak gaththaa, eekata Rs. 4500 giyaa.', type: 'functional' },
    { id: 'Pos_Fun_0005', input: 'committee meeting eka 10.30ta patan gannavaa.', type: 'functional' },
    { id: 'Pos_Fun_0006', input: 'adha vaessa vaedi nisaa siithala kaeema jaathi kanna mata baee.', type: 'functional' },
    { id: 'Pos_Fun_0007', input: 'shriyaata oyaava ehema maGAharinna baehae.', type: 'functional' },
    { id: 'Pos_Fun_0008', input: 'mama Teams eken edhaa havasa lecture ekata aavaa.', type: 'functional' },
    { id: 'Pos_Fun_0009', input: 'siiyaa aachchith ekka heta havasa katharagama yanna hadhannee.', type: 'functional' },
    { id: 'Pos_Fun_0010', input: 'eyaalaa heta raeta chithrapatiya balanna yanavaa.', type: 'functional' },
    { id: 'Pos_Fun_0011', input: 'anee haloo ! eekanam niyamayi !!', type: 'functional' },
    { id: 'Pos_Fun_0012', input: 'adha dhinaya 2026-01-25 vee.', type: 'functional' },
    { id: 'Pos_Fun_0013', input: 'leen paetiyaa tika tika vathura bonavaa.', type: 'functional' },
    { id: 'Pos_Fun_0014', input: 'karuNaakarala mata mee udhavva vitharak karanna.', type: 'functional' },
    { id: 'Pos_Fun_0015', input: 'suba dhavasak veevaa haemootama!', type: 'functional' },
    { id: 'Pos_Fun_0016', input: 'sachini oyaata meeka adha dhavasa athulatha karanna puluvandha?', type: 'functional' },
    { id: 'Pos_Fun_0017', input: 'api iiLaga sathiyee aaththammalaagee gedhara yamu.', type: 'functional' },
    { id: 'Pos_Fun_0018', input: 'mama beheth ganna yanavaa!!!', type: 'functional' },
    { id: 'Pos_Fun_0019', input: 'mata komadu kiloo 1k dhenna.', type: 'functional' },
    { id: 'Pos_Fun_0020', input: 'eyaa iiyee koovilata giyaa.', type: 'functional' },
    { id: 'Pos_Fun_0021', input: 'magee mobile phone eka vaeda naee.', type: 'functional' },
    { id: 'Pos_Fun_0022', input: 'api heta dhaLaDHAa maaligaavata yamudha ?', type: 'functional' },
    { id: 'Pos_Fun_0023', input: 'mata hodhatama nidhimathayi.', type: 'functional' },
    { id: 'Pos_Fun_0024', input: 'mata iiyee podi kaalee yaaluvek hamba vunaa. api dhennaa ekathu velaa hodha trip ekak yanna plan kalaa. api hithuvee nuvara eliye gihin siithala kaalee lassana photos tikak ganna. mQQ hithanava eeka godak enjoy karanna puluvan trip ekak veevi kiyala.', type: 'functional' },

    
    { id: 'Pos_UI_0001', input: 'Testing Update', type: 'ui' }
];


const negativeScenarios = [
    { id: 'Neg_Fun_0001', input: 'eyaatahodhatamasaniipanaee.' },
    { id: 'Neg_Fun_0002', input: 'dhuvanavaaaaaaaaaa' },
    { id: 'Neg_Fun_0003', input: 'aeya !!! ??? udarata@@naetum/// natanavaa.' },
    { id: 'Neg_Fun_0004', input: 'ohum haemadaama baeQQkuvata yanavaaa.' },
    { id: 'Neg_Fun_0005', input: 'man oyata(rahasak) kiyannadha?' },
    { id: 'Neg_Fun_0006', input: 'Red hat and pink dress.' },
    { id: 'Neg_Fun_0007', input: 'hmmm !!apiyaluwge gedara yan.' },
    { id: 'Neg_Fun_0008', input: 'harischandhra ( ( ( ) ) ) katharagama innee pereda idan wennathi.' },
    { id: 'Neg_Fun_0009', input: 'mageem account ekeew salli thiyemnavaa.' },
    { id: 'Neg_Fun_0010', input: 'Nimal Poth 3 4 liyalaa Thiyanavaa.' }
];


test.describe('SwiftTranslator – Functional & UI Validation', () => {

    test.setTimeout(180000);

    
    positiveScenarios.forEach(data => {
        test(`PASS | ${data.id}`, async ({ page }) => {

            await page.goto('https://www.swifttranslator.com/', {
                waitUntil: 'domcontentloaded'
            });

            const inputField = page.locator('textarea').first();
            const outputField = page.locator('textarea').last();

            await inputField.waitFor({ state: 'visible' });

           
            if (data.type === 'ui') {
                await inputField.fill(data.input);
                await page.waitForTimeout(2000);
                await inputField.fill('');
                await page.waitForTimeout(2000);

                const output = await outputField.inputValue();
                console.log(`[${data.id}] Output after clear: "${output}"`);

                
                expect(output).toBe('');
            }

            
            if (data.type === 'functional') {
                await inputField.pressSequentially(data.input, { delay: 15 });
                await page.waitForTimeout(4000);

                const output = await outputField.inputValue();
                console.log(`[${data.id}] Output:\n${output}`);

                
                expect(output.trim().length).toBeGreaterThan(0);
            }
        });
    });

    
    negativeScenarios.forEach(data => {
        test(`FAIL | ${data.id}`, async ({ page }) => {

            await page.goto('https://www.swifttranslator.com/', {
                waitUntil: 'domcontentloaded'
            });

            const inputField = page.locator('textarea').first();
            const outputField = page.locator('textarea').last();

            await inputField.waitFor({ state: 'visible' });
            await inputField.pressSequentially(data.input, { delay: 15 });

            await page.waitForTimeout(4000);

            const output = await outputField.inputValue();
            console.log(`[${data.id}] Output:\n${output}`);

            
            expect(output.trim()).toBe('');
        });
    });
});
