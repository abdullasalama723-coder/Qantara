"""اختبار شامل بمتصفح حقيقي. بيحط سؤالين تجريبيين في نسخة مؤقتة بس، ومبيلمسش ملفات المشروع."""
import os,shutil,subprocess,sys,tempfile,time
from playwright.sync_api import sync_playwright
src=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
site=os.path.join(tempfile.mkdtemp(),'site');shutil.copytree(src,site,ignore=shutil.ignore_patterns('tests'))
open(os.path.join(site,'data','physics.js'),'w',encoding='utf-8').write("Q.defineSubject('physics',{parts:[{id:'p1',ar:'كولوم',questions:[{id:'t1',q:'وحدة الشحنة؟\\nQ = I * t',opts:['كولوم','فولت'],a:[0],why:'كولوم.'},{id:'t2',q:'سؤال تاني',opts:['أ','ب'],a:[0]}]}]});")
srv=subprocess.Popen([sys.executable,'-m','http.server','8765','-d',site],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
B='http://localhost:8765/';errs=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(accept_downloads=True)
  pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.on('console',lambda m:m.type=='error' and '404' not in m.text and errs.append(m.text))
  pg.goto(B);pg.wait_for_selector('.card.soon');assert pg.locator('.card.soon').count()==3
  pg.click('a[href="#/s/physics"]');pg.click('text=تدريب على الجسر كله')
  pg.wait_for_selector('.eq');assert pg.locator('.eq').count()==1
  pg.locator('.opt').nth(1).click();assert pg.locator('.opt.no').count()==1 and pg.locator('.opt.ok').count()==1
  pg.click('button:has-text("ثبّت")');pg.click('button:has-text("التالي")')
  pg.locator('.opt').nth(0).click();pg.click('button:has-text("التالي")');assert pg.locator('h2:has-text("النتيجة")').count()==1
  pg.goto(B+'#/');assert pg.inner_text('a[href="#/run/stress"] .num')=='1' and pg.inner_text('a[href="#/run/pins"] .num')=='1'
  time.sleep(.5);pg.reload();pg.wait_for_selector('.card.soon');assert pg.inner_text('a[href="#/run/stress"] .num')=='1'
  pg.goto(B+'#/settings')
  with pg.expect_download() as d: pg.click('button:has-text("تصدير")')
  assert d.value.suggested_filename=='qantara-backup.json'
  pg.click('button:has-text("داكن")');assert pg.evaluate("document.documentElement.dataset.theme")=='dark'
  assert not errs,errs;print('OK')
finally: srv.terminate()
