import { Page, Locator, expect } from '@playwright/test';

export interface DatosRegistro {
  usuario: string;
  email: string;
  clave: string;
  confirmarClave: string;
  nombre: string;
  apellido: string;
  telefono: string;
}

/**
 * Page Object del registro de usuarios de https://www.advantageonlineshopping.com/
 * (tienda de demostración para practicar automatización).
 */
export class RegistroPage {
  readonly page: Page;
  readonly botonRegistrar: Locator;
  readonly aceptoTerminos: Locator;

  constructor(page: Page) {
    this.page = page;
    this.botonRegistrar = page.locator('#register_btn');
    this.aceptoTerminos = page.locator('input[name="i_agree"]');
  }

  /** Entra por el menú de usuario → "CREATE NEW ACCOUNT", como lo haría una persona. */
  async abrirDesdeInicio() {
    await this.page.goto('https://www.advantageonlineshopping.com/#/');
    await this.page.locator('#menuUser').click();
    await this.page.getByRole('link', { name: 'CREATE NEW ACCOUNT' }).click();
    await expect(this.page).toHaveURL(/#\/register/);
  }

  async llenarFormulario(datos: DatosRegistro) {
    await this.page.fill('input[name="usernameRegisterPage"]', datos.usuario);
    await this.page.fill('input[name="emailRegisterPage"]', datos.email);
    await this.page.fill('input[name="passwordRegisterPage"]', datos.clave);
    await this.page.fill('input[name="confirm_passwordRegisterPage"]', datos.confirmarClave);
    await this.page.fill('input[name="first_nameRegisterPage"]', datos.nombre);
    await this.page.fill('input[name="last_nameRegisterPage"]', datos.apellido);
    await this.page.fill('input[name="phone_numberRegisterPage"]', datos.telefono);
  }

  async aceptarTerminos() {
    await this.aceptoTerminos.check();
  }
}
