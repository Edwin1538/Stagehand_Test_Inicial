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
  await stagehand.act('Locate the button on the right corner labeled "Ingreso Usuarios" and click it');
  await stagehand.act('In the login form, fill the input field with placeholder "Usuario" with the value "EDCASALLAS"');
  await stagehand.act('In the login form, fill the input field with placeholder "Contraseña" with the value "Tempora02"');
  await stagehand.act('Click the button labeled "Inicio de sesión" to submit the login form');
  await stagehand.act('Wait until the user is logged in and the main application header is visible');
  await stagehand.act('Click on the logged-in username displayed in the top right corner of the page');
  await stagehand.act('From the user menu, click the option labeled "Salir" to log out');

  await stagehand.close()
});