import { test, expect } from '@playwright/test';

test.describe('GastroCore Lab - Fluxos E2E', () => {
test('01 - Deve carregar a página inicial do GastroCore Lab com sucesso', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBeLessThan(500);
    await expect(page.locator('body')).toBeVisible();
    await expect(page).toHaveTitle('Titulo Inexistente - Teste de Falha');
  });

  test('02 - Deve exibir conteúdo principal e não apresentar erros críticos de console', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const bodyText = await page.locator('body').innerText();
    expect(bodyText.trim().length).toBeGreaterThan(0);
    expect(consoleErrors).toEqual([]);
  });

  test('03 - Deve permitir navegação em links ou controles visíveis da aplicação', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const interactiveCount = await page.locator('a[href], button').count();
    expect(interactiveCount).toBeGreaterThan(0);

    const firstLink = page.locator('a[href]').first();
    if (await firstLink.isVisible()) {
      const href = await firstLink.getAttribute('href');
      if (href && !href.startsWith('http') && !href.startsWith('#')) {
        await firstLink.click();
        await expect(page.locator('body')).toBeVisible();
      }
    }
  });
});