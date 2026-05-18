const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = 'C:/Users/User/screenshots';
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

const BASE = 'http://localhost:3001';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    locale: 'ja-JP',
  });
  const page = await ctx.newPage();

  // --- 1. ホーム画面 ---
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT, '01_home.png'), fullPage: false });
  console.log('01_home.png');

  // --- 2. マップ画面（初期ノード） ---
  await page.goto(`${BASE}/map`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(OUT, '02_map.png') });
  console.log('02_map.png');

  // --- 3. ノード追加モーダル ---
  await page.goto(`${BASE}/map`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  // 左サイドの「+」ボタンをクリック
  await page.locator('button[title="声を置く"]').click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, '03_node_modal.png') });
  console.log('03_node_modal.png');

  // モーダルに入力
  await page.locator('input[placeholder*="頑張りたい"]').fill('今日は楽しかった');
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, '03b_node_modal_filled.png') });
  console.log('03b_node_modal_filled.png');

  // Escape で閉じる
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // --- 4. イマここ診断 ---
  await page.goto(`${BASE}/map`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.locator('button[title="イマここ診断"]').click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, '04_diagnosis.png') });
  console.log('04_diagnosis.png');

  // Escape で閉じる
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // --- 5. 混ざらないまま、隣にいるモード（ノード選択） ---
  await page.goto(`${BASE}/map`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  // 選択モードON
  await page.locator('button[title*="混ざらないまま"]').click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT, '05_select_mode.png') });
  console.log('05_select_mode.png');

  // ノードをクリックして選択（最初のノードを選択）
  const nodes = page.locator('.react-flow__node');
  const count = await nodes.count();
  if (count >= 2) {
    await nodes.nth(0).click();
    await page.waitForTimeout(300);
    await nodes.nth(1).click();
    await page.waitForTimeout(300);
  }
  await page.screenshot({ path: path.join(OUT, '05b_nodes_selected.png') });
  console.log('05b_nodes_selected.png');

  // モードを起動（ボタンタイトルが変わっているので別のセレクターで）
  const mixBtn = page.locator('button[title*="混ざらないまま"], button[title*="選択中"]').first();
  await mixBtn.click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(OUT, '06_mixed_mode.png') });
  console.log('06_mixed_mode.png');

  // Escape
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // --- 7. エッジのラベル（マップ画面） ---
  await page.goto(`${BASE}/map`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  // エッジラベルをクリック
  const edgeLabel = page.locator('.react-flow__edge').first();
  if (await edgeLabel.count() > 0) {
    // エッジ上のボタンを探す
    const edgeBtn = page.locator('.react-flow__edges button').first();
    if (await edgeBtn.count() > 0) {
      await edgeBtn.click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, '07_edge_menu.png') });
      console.log('07_edge_menu.png');
      await page.keyboard.press('Escape');
    }
  }

  // --- 8. ログ画面 ---
  await page.goto(`${BASE}/logs`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT, '08_logs.png') });
  console.log('08_logs.png');

  await browser.close();
  console.log('All screenshots done!');
})();
