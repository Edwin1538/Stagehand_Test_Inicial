process.loadEnvFile();

import {test} from 'node:test'
import assert from 'node:assert'

import { Stagehand } from '@browserbasehq/stagehand';

test('Un usuario puede entrar a Activa e ingresar al módulo de RDL', async () => {
  const stagehand = new Stagehand({
    env: 'LOCAL',
    model : 'openai/gpt-5-mini',
  })

  await stagehand.init()
  const [page] = stagehand.context.pages()
  
  await page.goto('https://preprod.activa-it.net/');
  await stagehand.act('Close the initial popup or modal window if it is visible');
  await stagehand.act('If a cookie consent banner appears, click the button labeled "Acepto"');
  await stagehand.act('In the "Radicar Facturas" card, click the button with the text "Ingresar"');
  await stagehand.act('When a confirmation modal appears, click the "Aceptar" button');
  await stagehand.act('Click on the "Seleccionar asegurador" field to open the dropdown list');
  await stagehand.act('From the dropdown list, click the option "Medplus medicina prepagada S.A"');
  await stagehand.act('Click on the "Aceptar" button on the popup to confirm the selection');
  await stagehand.act('Click on the button labeled "Selecciona prestador que radica"');
  await page.locator('#txtBusqEmpresaBEMbuscadorEmpresas').fill('860037950');
  await stagehand.act('Click on the search button or icon to perform the search');
  await stagehand.act('Click on the first element of the table that appears as a result of the search');
  await stagehand.act('Click on the "Seleccionar" button to confirm the selected provider');
  await stagehand.act('In the form field with the placeholder "Nombre Completo", enter the value "PRUEBAS QA AUT EC"');
  await stagehand.act('In the form field with the placeholder "ejemplo@gmail.com", enter the value "pruebasaut@activa-it.net"');
  await stagehand.act('In the form field "Correos eléctronicos para notificación de pagos", enter the value "pruebasaut@activa-it.net"');
  await stagehand.act('In the form field with the placeholder "310 333 3333", enter the value "1234567890"');
  await stagehand.act('Click on the "Número de Teléfono (Con indicativo)" field to open the dropdown list');
  await stagehand.act('From the dropdown list, click the option "1"');
  await stagehand.act('In the form field with the placeholder "555 5555", enter the value "4445555"');
  await stagehand.act('In the form field "Cantidad de Facturas", enter the value "1"');
  await stagehand.act('Click on the "Rips" field to open the dropdown list');
  await stagehand.act('From the dropdown list, click the option "No requiere"');
  await stagehand.act('In the form field "Valor total de las facturas", enter the value "200000"');
  await stagehand.act('Click on the "Continuar" button');
  await stagehand.act('Click on the Button that opens file selection area labeled "Seleccione un archivo o arrástrelo a este cuadro"');
  await page.locator('input[type="file"]').setInputFiles('D:/Stagehand_Pruebas/Archivos/STAHEGANDFACT.pdf');
  await stagehand.act('Click on the "Cargar Archivos" button when is enabled');
  await stagehand.act('Click on the Button that opens file selection area labeled "Seleccione un archivo o arrástrelo a este cuadro"');
  await page.locator('input[type="file"]').setInputFiles('D:/Stagehand_Pruebas/Archivos/STAHEGANDFACT_SOP_1.pdf');
  await stagehand.act('Click on the "Cargar Archivos" button when is enabled');
  await stagehand.act('Click on the checkbox in the colum called "Asociar"');
  await stagehand.act('Click on the "Generar acta" button');






  














  // await stagehand.close()
});