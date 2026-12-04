import { test, expect } from '@playwright/test';

test.describe('Prueba de humo: Web publicada (Requisito 26)', () => {
  test('la página de inicio y el registro responden correctamente', async ({ page }) => {
    const respuestaInicio = await page.goto('/index.html');
    expect(respuestaInicio?.ok()).toBe(true);

    await expect(page).toHaveTitle(/PokeMemories-Prueba-Retenida/);
    await expect(page.getByRole('heading', { name: /PokeMemories/i })).toBeVisible();
    await expect(page.getByLabel('Nombre de Entrenador')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Contraseña' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Iniciar Sesión' })).toBeVisible();

    const respuestaRegistro = await page.goto('/registro.html');
    expect(respuestaRegistro?.ok()).toBe(true);
    await expect(page.getByRole('button', { name: 'Crear cuenta de Entrenador' })).toBeVisible();
  });
});
