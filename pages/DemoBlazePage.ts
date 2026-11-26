import { Page, Locator, expect } from '@playwright/test';

/** Datos del formulario "Place Order" de DemoBlaze (datos de prueba, no reales). */
export interface DatosCompra {
  nombre: string;
  pais: string;
  ciudad: string;
  tarjeta: string;
  mes: string;
  anio: string;
}

/**
 * Page Object de https://www.demoblaze.com/ (tienda de demostración para practicar automatización).
 */
export class DemoBlazePage {
  readonly page: Page;
  readonly enlaceCarrito: Locator;
  readonly filasCarrito: Locator;
  readonly totalCarrito: Locator;

  constructor(page: Page) {
    this.page = page;
    this.enlaceCarrito = page.locator('#cartur');
    this.filasCarrito = page.locator('#tbodyid > tr');
    this.totalCarrito = page.locator('#totalp');
  }

  async abrir() {
    await this.page.goto('https://www.demoblaze.com/');
    await expect(this.page.locator('#tbodyid .card').first()).toBeVisible();
  }

  async filtrarCategoria(categoria: 'Phones' | 'Laptops' | 'Monitors') {
    await this.page.getByRole('link', { name: categoria }).click();
  }

  async abrirProducto(nombre: string) {
    await this.page.getByRole('link', { name: nombre }).first().click();
    await expect(this.page.locator('h2.name')).toHaveText(nombre);
  }

  /** Agrega el producto abierto al carrito y espera la alerta "Product added". */
  async agregarAlCarrito() {
    const alerta = this.page.waitForEvent('dialog');
    await this.page.getByRole('link', { name: 'Add to cart' }).click();
    const dialogo = await alerta;
    expect(dialogo.message()).toContain('Product added');
    await dialogo.accept();
  }

  async irAlCarrito() {
    await this.enlaceCarrito.click();
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async realizarPedido(datos: DatosCompra) {
    await this.page.getByRole('button', { name: 'Place Order' }).click();
    await this.page.fill('#name', datos.nombre);
    await this.page.fill('#country', datos.pais);
    await this.page.fill('#city', datos.ciudad);
    await this.page.fill('#card', datos.tarjeta);
    await this.page.fill('#month', datos.mes);
    await this.page.fill('#year', datos.anio);
    await this.page.getByRole('button', { name: 'Purchase' }).click();
  }
}
