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
