import sys,subprocess,time
from playwright.sync_api import sync_playwright
W=sys.argv[1:] or ['brochure','profile']
with sync_playwright() as p:
    s=subprocess.Popen(['python3','-m','http.server','8533','-d','/home/claude/bsc/docsrc'],stdout=-3,stderr=-3);time.sleep(1);b=p.chromium.launch(channel='chrome')
    for n in W:
        g=b.new_page(viewport={'width':1123,'height':794});er=[];g.on('response',lambda r:er.append(r.url) if r.status>=400 else 0);g.goto(f'http://localhost:8533/{n}.html');g.evaluate('document.fonts.ready');g.wait_for_selector('body[data-ok]');g.wait_for_timeout(800);print('fit',g.evaluate("[...document.querySelectorAll('[data-fit]')].map(a=>([...document.querySelectorAll('.p')].indexOf(a.closest('.p'))+1)+':'+a.dataset.z).join(' ')"))
        # overflow: anything past the footer line, past the page, or text boxes that collide
        r=g.evaluate("""()=>{const mm=96/25.4,o=[];document.querySelectorAll('.p').forEach((p,i)=>{const P=p.getBoundingClientRect(),ft=p.querySelector('.ft');const lim=ft?199.2:210;
          const T=[];p.querySelectorAll('.a').forEach(a=>{const w=document.createTreeWalker(a,4);let n,B=null;while(n=w.nextNode()){if(!n.data.trim())continue;const q=document.createRange();q.selectNodeContents(n);for(const c of q.getClientRects()){if(c.width<1)continue;const b=(c.bottom-P.top)/mm,r=(c.right-P.left)/mm,t=(c.top-P.top)/mm,l=(c.left-P.left)/mm;if(b>lim||r>297-9||l<9)o.push([i+1,'edge',n.data.trim().slice(0,40),+b.toFixed(1),+r.toFixed(1)]);B=B?[Math.min(B[0],l),Math.min(B[1],t),Math.max(B[2],r),Math.max(B[3],b)]:[l,t,r,b]}}
            if(B)T.push([B,a.innerText.slice(0,25)]);const h=a.style.height?parseFloat(a.style.height):0;if(h&&B&&B[3]>parseFloat(a.style.top)+h+.5)o.push([i+1,'box',a.innerText.slice(0,30),+(B[3]-parseFloat(a.style.top)-h).toFixed(1)])});
          for(let x=0;x<T.length;x++)for(let y=x+1;y<T.length;y++){const A=T[x][0],C=T[y][0];if(A[0]<C[2]-.5&&C[0]<A[2]-.5&&A[1]<C[3]-.8&&C[1]<A[3]-.8)o.push([i+1,'clash',T[x][1],T[y][1]])}
          p.querySelectorAll('[style*="height:"]').forEach(e=>{if(e.innerText.trim()&&getComputedStyle(e).position=='static'&&!/^H/.test(e.tagName)&&e.scrollHeight>e.clientHeight+10&&e.clientHeight>20)o.push([i+1,'inner',e.innerText.slice(0,30),e.scrollHeight-e.clientHeight])})});return o}""")
        print(n,'missing',er);[print('  ',x) for x in r]
        g.pdf(path=f'/home/claude/bsc/docsrc/{n}.pdf',prefer_css_page_size=True,print_background=True,tagged=True,outline=False);g.close()
        print(subprocess.run(f'pdfinfo docsrc/{n}.pdf | grep -E "Pages|size"; pdffonts docsrc/{n}.pdf | head -12',shell=True,capture_output=True,text=True,cwd='/home/claude/bsc').stdout)
    s.kill()
