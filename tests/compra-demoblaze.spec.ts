import { test, expect } from '@playwright/test';
import { DemoBlazePage, DatosCompra } from '../pages/DemoBlazePage';

// Datos ficticios. 4111 1111 1111 1111 es una tarjeta de prueba pública, no una tarjeta real.
const comprador: DatosCompra = {
  nombre: 'Usuario Prueba',
  pais: 'Colombia',
  ciudad: 'Medellín',
  tarjeta: '4111111111111111',
  mes: '12',
  anio: '2027',
};

test.describe('Tienda DemoBlaze', () => {
  test.beforeEach(async ({ page }) => {
    await new DemoBlazePage(page).abrir();
  });

  test('filtrar por categoría Monitors muestra solo monitores', async ({ page }) => {
    const tienda = new DemoBlazePage(page);
    await tienda.filtrarCategoria('Monitors');
    await expect(page.getByRole('link', { name: 'ASUS Full HD' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Samsung galaxy s6' })).toHaveCount(0);
  });

  test('agregar un producto lo muestra en el carrito con su precio', async ({ page }) => {
    const tienda = new DemoBlazePage(page);
    await tienda.filtrarCategoria('Monitors');
    await tienda.abrirProducto('ASUS Full HD');
    await tienda.agregarAlCarrito();
    await tienda.irAlCarrito();

    await expect(tienda.filasCarrito).toHaveCount(1);
    await expect(tienda.filasCarrito.first()).toContainText('ASUS Full HD');
    await expect(tienda.totalCarrito).toHaveText('230');
  });

  test('compra completa muestra el mensaje de confirmación', async ({ page }) => {
    const tienda = new DemoBlazePage(page);
    await tienda.filtrarCategoria('Monitors');
    await tienda.abrirProducto('ASUS Full HD');
    await tienda.agregarAlCarrito();
    await tienda.irAlCarrito();
    await expect(tienda.filasCarrito).toHaveCount(1);

    await tienda.realizarPedido(comprador);

    const confirmacion = page.locator('.sweet-alert');
    await expect(confirmacion.getByRole('heading', { name: 'Thank you for your purchase!' })).toBeVisible();
    await expect(confirmacion).toContainText('Name: Usuario Prueba');
    await expect(confirmacion).toContainText('Card Number: 4111111111111111');
    await confirmacion.getByRole('button', { name: 'OK' }).click();
  });
});
