from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
from PIL import Image
import json
from urllib.parse import parse_qs,urlparse
root=Path(__file__).resolve().parent.parent
shots=root/'shots'
shots.mkdir(exist_ok=True)
class Host(SimpleHTTPRequestHandler):
    def translate_path(self,path):
        path=path.split('?')[0]
        assert path.startswith('/god-killmate/')
        sub=path[14:] or 'index.html'
        dest=(root/'docs'/sub).resolve()
        assert (root/'docs') in dest.parents
        return str(dest)
    def log_message(self,*args): pass
http=ThreadingHTTPServer(('127.0.0.1',0),Host)
Thread(target=http.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{http.server_port}/god-killmate/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.on('console',lambda m:print('console',m.text[:200]) if m.type=='error' else None)
    page.set_default_timeout(5500)
    rows=[]
    requests=[]
    def route_handler(route):
        req=route.request
        if req.url.startswith(url) or req.url.startswith('file:'):
            route.continue_()
        elif req.url.startswith('https://api.github.com/repos/qinxuedong/god-killmate/issues?') and req.method=='GET':
            requests.append(req.url)
            route.fulfill(json=rows)
        else:
            errors.append(req.url)
            route.abort()
    page.route('**/*',route_handler)
    page.add_init_script("""let queue=new Map(),seq=0,time=100;
window.requestAnimationFrame=f=>{queue.set(++seq,f);return seq};
window.cancelAnimationFrame=id=>queue.delete(id);
window.framesFor=n=>{while(n>0){const step=Math.min(n,4);time+=step*50;
const q=[...queue.values()];queue.clear();q.forEach(f=>f(time));n-=step}};""")
    dev=page.context.new_cdp_session(page)
    def touch(event,x=0,y=0):
        dev.send('Input.dispatchTouchEvent',{'type':'touch'+event,'touchPoints':[] if event=='End' else [{'x':x,'y':y}]})
    def snap(name):
        page.screenshot(path=shots/(name+'.png'))
    def ticks(n):
        page.evaluate('n=>window.framesFor(n)',n)
    def pos(selector,dx=0,dy=0):
        b=page.locator(selector).bounding_box()
        return b['x']+b['width']/2+dx*b['height']/440,b['y']+b['height']/2+dy*b['height']/440
    page.goto(url+'?seed=LAN94')
    print('errors',errors,'2d',page.is_visible('#fallback'),page.inner_text('#identity'))
    x,y=pos('#scene',81,-141)
    touch('Start',x,y);touch('Move',x,y-26)
    print('hair',page.input_value('#hair0'))
    snap('mirror')
    touch('End')
    page.evaluate("document.querySelector('#go').click()")
    touch('Start',*pos('#boost'))
    ticks(1);ticks(70)
    page.keyboard.down('f');ticks(1);page.keyboard.up('f')
    ticks(29);snap('before')
    ticks(3)
    assert '卷帘门' in page.inner_text('#status')
    print('ride',page.inner_text('#time'),page.inner_text('#status'))
    snap('gate')
    ticks(220);touch('End')
    print('end',page.inner_text('#score'),page.inner_text('#logs'),errors)
    snap('end')
    trio=Image.new('RGB',(1170,844))
    for i,name in enumerate(['mirror','gate','end']):
        trio.paste(Image.open(shots/(name+'.png')),(390*i,0))
    trio.save(shots/'LAN94.png')
    assert page.inner_text('#score')=='72 / 100'
    assert page.input_value('#hair0')=='112' and not page.is_visible('#fallback')
    def click(selector):
        page.locator(selector).evaluate('(b)=>b.click()')
    with page.expect_download() as event:
        click('#download')
    event.value.save_as(shots/'strip.png')
    assert Image.open(shots/'strip.png').size==(960,620)
    post=parse_qs(urlparse(page.get_attribute('#submit','href')).query)
    assert post['body'][0].startswith('KM2:')
    def issue(no,body):
        return dict(number=no,user=dict(login='test-'+str(no)),state='open',title=post['title'][0],body=body)
    rows.extend(issue(n,post['body'][0]) for n in range(1,25))
    legacy=dict(theme=0,route=0,h=[89,80,60,40,20],color=[1,1,3,3,3],locks=0)
    rows.append(issue(25,'KM1:'+json.dumps(dict(v=1,c=legacy,z='001'))))
    page.set_viewport_size({'width':1280,'height':900})
    page.goto(url+'?seed=WEI94')
    assert '小韦' in page.inner_text('#identity')
    page.wait_for_selector('#rank article')
    assert page.locator('#rank article').count()==1
    page.select_option('#wallTheme','2')
    assert page.locator('#rank article').count()==20
    assert page.locator('#rank canvas').count()==40
    assert '72 分' in page.inner_text('#rank')
    snap('desktop')
    click('#go')
    page.keyboard.down('ArrowRight');ticks(1);ticks(45)
    snap('rail')
    page.keyboard.down('ArrowDown');ticks(10)
    assert page.inner_text('#pace')=='低头'
    page.keyboard.up('ArrowDown')
    page.keyboard.down('ArrowLeft');ticks(2)
    assert page.inner_text('#pace')=='轻刹'
    page.keyboard.up('ArrowLeft')
    page.set_viewport_size({'width':412,'height':810})
    ticks(15);snap('resize')
    ticks(310)
    page.keyboard.up('ArrowRight')
    assert page.is_visible('#submit')
    print('WEI94',page.inner_text('#score'))
    page.select_option('#wallTheme','0')
    click('#rank button')
    click('#go')
    assert not page.is_visible('#horn')
    page.keyboard.down('d');ticks(1);ticks(260);page.keyboard.up('d')
    assert 'KM1%3A' in page.get_attribute('#submit','href')
    print('KM1',page.inner_text('#score'))
    for seed,name in [('9','street'),('4','dorm'),('5','cut2'),('7','cut5'),('8','cut1'),('C','cut0')]:
        page.goto(url+'?seed='+seed)
        snap(name+'-shop')
        if name in ['street','dorm']:
            click('#go');ticks(8);snap(name)
    offline=len(requests)
    page.add_init_script("""const get=HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl2'?null:get.call(this,type,...args)}""")
    page.goto((root/'preview.html').as_uri()+'?seed=LAN94')
    assert page.is_visible('#fallback') and '阿兰' in page.inner_text('#identity')
    click('#go');page.keyboard.down('d');ticks(1);ticks(46);snap('fallback')
    ticks(300);page.keyboard.up('d')
    assert page.is_visible('#submit')
    print('file fallback',page.inner_text('#score'),'requests',len(requests)-offline)
    assert len(requests)==offline and not errors,errors
    montage=Image.new('RGB',(1236,1620))
    for i,name in enumerate(['street-shop','street','resize','dorm','cut1-shop','cut5-shop']):
        montage.paste(Image.open(shots/(name+'.png')),((i%3)*412,(i//3)*810))
    montage.resize((927,1215)).save(shots/'routes.png')
    # Run the single-file preview on the browser's native animation clock as well.
    real=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    real.on('pageerror',lambda e:errors.append(str(e)))
    real.route('**/*',route_handler)
    real.goto((root/'preview.html').as_uri())
    assert '阿兰' in real.inner_text('#identity') and not real.is_visible('#fallback')
    real.tap('#go')
    real.keyboard.down('ArrowRight')
    real.wait_for_selector('#score',timeout=30000)
    real.keyboard.up('ArrowRight')
    print('Native clock WebGL',real.inner_text('#score'),real.inner_text('#logs'))
    assert real.is_visible('#submit') and len(requests)==offline and not errors,errors
    browser.close()
http.shutdown()
