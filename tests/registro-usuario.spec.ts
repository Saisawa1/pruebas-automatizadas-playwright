import { test, expect } from '@playwright/test';
import { RegistroPage, DatosRegistro } from '../pages/RegistroPage';

// Datos ficticios. La prueba NO envía el formulario, así que no crea cuentas en el sitio de demostración.
const datosValidos: DatosRegistro = {
  usuario: 'qauser' + Date.now().toString().slice(-6),
  email: 'qa.prueba@example.com',
  clave: 'Clave123',
  confirmarClave: 'Clave123',
  nombre: 'Usuario',
  apellido: 'Prueba',
  telefono: '3000000000',
};

test.describe('Registro de usuario - Advantage Online Shopping', () => {
  test('el botón REGISTER se habilita solo al aceptar los términos', async ({ page }) => {
    const registro = new RegistroPage(page);
    await registro.abrirDesdeInicio();
    await registro.llenarFormulario(datosValidos);

    await expect(registro.botonRegistrar).toBeDisabled();
    await registro.aceptarTerminos();
    await expect(registro.botonRegistrar).toBeEnabled();
  });

  test('con contraseñas distintas el registro no se puede enviar', async ({ page }) => {
    const registro = new RegistroPage(page);
    await registro.abrirDesdeInicio();
    await registro.llenarFormulario({ ...datosValidos, confirmarClave: 'OtraClave999' });
    await registro.aceptarTerminos();

    await expect(registro.botonRegistrar).toBeDisabled();
  });
});
