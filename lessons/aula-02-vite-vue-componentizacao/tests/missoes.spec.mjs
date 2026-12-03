import { test, expect } from '@playwright/test';
test('missões 03 e 04: fluxo integrado', async ({page}) => {
  await page.goto('http://127.0.0.1:5173/');
  const q = id => page.getByTestId(id);
  const submit = () => q('submit-suggestion').click();
  const fill = async (t,d) => {await q('title-input').fill(t);await q('description-input').fill(d)};
  const total = n => expect(q('suggestion-total')).toHaveText(String(n));
  const cards = page.locator('.project-card button');
  await expect(cards).toHaveCount(2);
  await cards.nth(0).click();
  await expect(cards.nth(0)).toBeDisabled();
  await expect(q('interest-total')).toHaveText('1');
  await submit();
  await expect(q('title-error')).not.toBeEmpty();
  await expect(q('description-error')).not.toBeEmpty();
  await total(0);
  await fill('   ','   ');await submit();await total(0);
  for(const n of [4,61]) {await fill('x'.repeat(n),'Descrição de exemplo válida');await submit();await total(0);await expect(q('title-error')).not.toBeEmpty();}
  for(const n of [14,301]) {await fill('Título válido','x'.repeat(n));await submit();await total(0);await expect(q('description-error')).not.toBeEmpty();}
  await fill('  abcde  ','  texto  interno válido  ');await submit();await total(1);
  await expect(q('suggestion-last-title')).toHaveText('abcde');
  await expect(q('suggestion-last-description')).toHaveText('texto  interno válido',{useInnerText:false});
  await expect(q('title-input')).toHaveValue('');
  await expect(q('suggestion-success')).not.toBeEmpty();
  await submit();await total(1);
  await fill('x'.repeat(60),'y'.repeat(300));
  await q('title-input').press('Enter');await total(2);
  await fill('Título novo','Descrição válida novamente');
  await q('description-input').press('End');await q('description-input').press('Enter');await total(2);
  await q('clear-suggestion').click();await total(2);
  await expect(q('description-input')).toHaveValue('');
  await cards.nth(1).click();await expect(q('interest-total')).toHaveText('2');await total(2);
  await page.reload();await total(0);await expect(q('interest-total')).toHaveText('0');
});


import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

test('aula 01: HTTP, recursos separados, DOM e console', async ({page}) => {
  const root = new URL('../../aula-01-primeira-pagina-web/', import.meta.url);
  const files = {
    '/': ['index.html','text/html; charset=utf-8'],
    '/css/style.css': ['css/style.css','text/css'],
    '/js/app.js': ['js/app.js','text/javascript']
  };
  const server = createServer(async (req,res) => {
    const entry = files[req.url];
    if (!entry) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
    try {
      const body = await readFile(fileURLToPath(new URL(entry[0],root)));
      res.writeHead(200,{'Content-Type':entry[1]});res.end(body);
    } catch {res.writeHead(500);res.end();}
  });
  await new Promise((resolve,reject) => {server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  try {
    const errors = [], responses = new Map();
    page.on('pageerror',error => errors.push(error.message));
    page.on('console',msg => {if(msg.type()==='error')errors.push(msg.text());});
    page.on('response',response => responses.set(new URL(response.url()).pathname,response.status()));
    const url = 'http://127.0.0.1:'+server.address().port;
    await page.goto(url);
    await expect(page.locator('h1')).toHaveText('Leitura em Comunidade');
    await expect(page.locator('#status')).toHaveText('Próximo encontro em planejamento.');
    for (const name of Object.keys(files)) expect(responses.get(name)).toBe(200);
    await page.locator('#acao').click();
    await expect(page.locator('#status')).toContainText('Obrigado pelo interesse');
    expect(await readFile(fileURLToPath(new URL('index.html',root)),'utf8')).toContain('Próximo encontro em planejamento.');
    expect(errors).toEqual([]);
  } finally {await new Promise(resolve=>server.close(resolve));}
});

test('aula 02: componentes renderizados e console sem erros', async ({page}) => {
  const errors = [];
  page.on('pageerror',error => errors.push(error.message));
  page.on('console',msg => {if(msg.type()==='error')errors.push(msg.text());});
  await page.goto('http://127.0.0.1:5173/');
  await expect(page.locator('header')).toBeVisible();
  await expect(page.locator('.project-card')).toHaveCount(2);
  await expect(page.locator('footer')).toBeVisible();
  expect(errors).toEqual([]);
});
