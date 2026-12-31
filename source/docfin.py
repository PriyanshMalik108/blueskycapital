import json,subprocess,os
from pypdf import PdfReader,PdfWriter
D='/home/claude/bsc/';O=D+'site/assets/pdf/';os.makedirs(O,exist_ok=True)
for n,f in(('brochure','Bluesky-Capital-ACS-Brochure'),('profile','Bluesky-Capital-ACS-Company-Profile')):
    w=PdfWriter(clone_from=D+f'docsrc/{n}.pdf');par=None
    for i,t,h in json.load(open(D+f'docsrc/{n}.json')):
        x=w.add_outline_item(t.replace('&amp;','&'),i,parent=None if h else par)
        if h:par=x
    w.add_metadata({'/Title':'Bluesky Capital ACS | '+('Corporate Brochure' if n=='brochure' else 'Company Profile'),'/Author':'Bluesky Capital ACS'});w.write('/tmp/x.pdf')
    subprocess.run(['qpdf','--linearize','--object-streams=generate','/tmp/x.pdf',O+f+'.pdf'],check=True);print(f,os.path.getsize(O+f+'.pdf')//1024,'KB')
