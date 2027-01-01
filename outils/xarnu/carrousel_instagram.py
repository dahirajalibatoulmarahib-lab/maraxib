import json, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps, ImageEnhance, features
R='/home/claude/maraxib/'; F='/home/user/fonts2/'; OUT=sys.argv[1]
os.makedirs(OUT, exist_ok=True)
W,H=1080,1350; BG=(12,24,22); OR=(199,172,115); OR2=(227,211,170); PERLE=(246,241,228); PALE=(221,230,228); DOUX=(195,210,208); MUET=(127,153,147)
def cg(size, w='SemiBold', it=False):
    f=ImageFont.truetype(F+('CormorantGaramond-Italic_wght.ttf' if it else 'CormorantGaramond_wght.ttf'), size)
    try: f.set_variation_by_name(w if not it else (w+' Italic' if w!='Regular' else 'Italic'))
    except Exception as e:
        try: f.set_variation_by_name(w)
        except Exception: pass
    return f
def pp(size, w='Light'): return ImageFont.truetype(F+f'Poppins-{w}.ttf', size)
CH=json.load(open('/home/user/scripts/ch.json'))
def photo(path, box_h, pos=0.3):
    im=Image.open(R+path).convert('L'); im=ImageEnhance.Contrast(im).enhance(1.06); im=ImageEnhance.Brightness(im).enhance(.93)
    s=max(W/im.width, box_h/im.height); im=im.resize((round(im.width*s), round(im.height*s)), Image.LANCZOS)
    x=(im.width-W)//2; y=int((im.height-box_h)*pos); im=im.crop((x,y,x+W,y+box_h))
    return Image.merge('RGB',(im,im,im))
def fade(base, y0, y1):
    ov=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
    for y in range(y0, H):
        a = 255 if y>=y1 else int(255*((y-y0)/(y1-y0))**1.4)
        d.line([(0,y),(W,y)], fill=BG+(a,))
    top=Image.new('RGBA',(W,H),(0,0,0,0)); d2=ImageDraw.Draw(top)
    for y in range(0,280): d2.line([(0,y),(W,y)], fill=BG+(int(200*(1-y/280)**1.2),))
    can=Image.new('RGBA',(W,H),BG+(255,)); can.paste(base.convert('RGBA'),(0,0))
    return Image.alpha_composite(Image.alpha_composite(can, ov), top)
def grad_text(img, xy, text, font, anchor='ls', c1=(239,226,191), c2=(159,129,65)):
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).text(xy, text, font=font, fill=255, anchor=anchor, features=['lnum'])
    bb=m.getbbox()
    if not bb: return
    g=Image.new('RGB',(W,H),c1); gd=ImageDraw.Draw(g)
    for y in range(bb[1], bb[3]+1):
        t=(y-bb[1])/max(1,bb[3]-bb[1]); c=tuple(int(c1[i]+(c2[i]-c1[i])*min(1,t*1.15)) for i in range(3)); gd.line([(0,y),(W,y)], fill=c)
    img.paste(g,(0,0),m)
def track(d, xy, text, font, fill, sp, anchor='l'):
    x,y=xy; tot=sum(d.textlength(ch,font=font) for ch in text)+sp*(len(text)-1)
    if anchor=='m': x-=tot/2
    elif anchor=='r': x-=tot
    for ch in text:
        d.text((x,y), ch, font=font, fill=fill, anchor='ls'); x+=d.textlength(ch,font=font)+sp
    return tot
def wrap(d, text, font, maxw):
    out=[]; line=''
    for w in text.split():
        t=(line+' '+w).strip()
        if d.textlength(t,font=font)<=maxw: line=t
        else: out.append(line); line=w
    if line: out.append(line)
    return out
LOGO=Image.open(R+'assets/logo_maraxib_blanc.png').convert('RGBA'); lh=44; LOGO=LOGO.resize((int(LOGO.width*lh/LOGO.height), lh), Image.LANCZOS)
def pied(img, d, k, n):
    d.line([(80,1262),(W-80,1262)], fill=(199,172,115,70) if False else (40,60,55), width=1)
    img.alpha_composite(LOGO,(80,1284))
    d.text((80+LOGO.width+16,1316), 'Dahira Jalibatoul Marahib', font=pp(21,'Medium'), fill=DOUX, anchor='ls')
    if k is None: return
    if k: d.text((W-80,1318), f'{k:02d}  ·  {n:02d}', font=cg(34,'Medium'), fill=OR2, anchor='rs', features=['lnum'])
    else:
        d.line([(W-118,1309),(W-80,1309)],fill=OR,width=2); d.line([(W-90,1302),(W-80,1309),(W-90,1316)],fill=OR,width=2)
        track(d,(W-136,1316),'GLISSE',pp(19,'Medium'),OR,4,'r')
def entete(d):
    track(d,(80,96),'XARNU BI  ·  1927 — 2027',pp(19,'Medium'),OR,5)
N=len(CH)-1
def slide_cover(c):
    img=fade(photo(c['i'], 1020, .42), 560, 1010); d=ImageDraw.Draw(img)
    entete(d)
    grad_text(img,(W//2,1000),'100',cg(330,'SemiBold'),'ms')
    track(d,(W//2,1052),'AT',pp(24,'Medium'),OR,18,'m')
    d.text((W//2,1150),'Cheikhul Khadim',font=cg(104,'SemiBold'),fill=PERLE,anchor='ms')
    track(d,(W//2,1206),'SERIGNE TOUBA  ·  KHADIMOU RASSOUL',pp(20,'Regular'),DOUX,5,'m')
    pied(img,d,0,N); return img
def slide_ch(c,k):
    img=fade(photo(c['i'], 820, float(c.get('o','50% 30%').split()[1].rstrip('%'))/100), 430, 800); d=ImageDraw.Draw(img)
    entete(d)
    y=735
    grad_text(img,(80,y),str(c['a']),cg(150 if len(str(c['a']))<=5 else 118,'SemiBold'),'ls')
    y+=52
    if c.get('j'):
        d.line([(80,y-8),(112,y-8)], fill=OR, width=2); track(d,(126,y),c['j'].upper(),pp(20,'Medium'),OR,5)
        y+=20
    y+=70
    tf=cg(76,'SemiBold'); tl=wrap(d,c['t'],tf,W-160)
    for l in tl: d.text((80,y),l,font=tf,fill=PERLE,anchor='ls'); y+=78
    y+=4
    paras=[p for p in c['p'] if p!='§J']
    for size in (31,29,27,25):
        bf=pp(size,'Light'); lines=[]
        for p in paras: lines+=wrap(d,p,bf,W-160)+['']
        lines=lines[:-1]; lhgt=int(size*1.6)
        if y+len(lines)*lhgt<=1235: break
    for l in lines:
        if l: d.text((80,y),l,font=bf,fill=PALE,anchor='ls')
        y+= lhgt if l else int(lhgt*.55)
    pied(img,d,k,N); return img
HER=[("1888 · 2023","1 359 757","habitants dans le département de Mbacké, où se trouve Touba, le plus peuplé du Sénégal","ANSD, recensement 2023 (provisoire)"),
     ("1949 · 2025","6 583 278","personnes au Grand Magal de Touba en 2025","Comité d'organisation du Grand Magal"),
     ("2019","30 000","fidèles à Massalikul Jinaan, à Dakar, la plus grande mosquée d'Afrique de l'Ouest selon ses bâtisseurs","VOA, septembre 2019"),
     ("2027","28","pays et plus célèbrent le centenaire, sur les cinq continents","Le Soleil, décembre 2026")]
def slide_her(c,k):
    img=Image.new('RGBA',(W,H),BG+(255,)); band=fade(photo(c['i'],430,.5),150,430); img.alpha_composite(band.crop((0,0,W,430)),(0,0))
    d=ImageDraw.Draw(img); entete(d)
    grad_text(img,(80,400),'Ndono',cg(120,'SemiBold'),'ls')
    d.line([(80,438),(112,438)], fill=OR, width=2); track(d,(126,446),"L'HÉRITAGE",pp(20,'Medium'),OR,5)
    d.text((80,505),'Cent ans après, ce qui est resté.',font=cg(44,'Medium',True),fill=OR2,anchor='ls')
    y=560
    for a,n,t,src in HER:
        grad_text(img,(80,y+58),n,cg(76,'SemiBold'),'ls')
        nw=d.textlength(n,font=cg(76,'SemiBold'),features=['lnum'])
        track(d,(80+nw+24,y+22),a,pp(17,'Medium'),OR,4)
        tl=wrap(d,t,pp(23,'Light'),W-160)
        yy=y+96
        for l in tl[:2]: d.text((80,yy),l,font=pp(23,'Light'),fill=PALE,anchor='ls'); yy+=32
        d.text((80,yy+2),src,font=pp(16,'Regular'),fill=MUET,anchor='ls')
        y=yy+30
    pied(img,d,k,N); return img
def slide_fin():
    img=Image.new('RGBA',(W,H),BG+(255,)); d=ImageDraw.Draw(img); entete(d)
    B=json.load(open(R+'assets/xassidas/52.json'))['b'][0]
    af=ImageFont.truetype(R+'assets/fonts/aalmaghribi-v2.ttf',64)
    y=430
    for h in B['a']:
        d.text((W//2,y),h,font=af,fill=OR2,anchor='ms',direction='rtl',language='ar'); y+=118
    d.text((W//2,y+10),' · '.join(B['tr']),font=pp(22,'Light'),fill=DOUX,anchor='ms'); y+=80
    for l in wrap(d,B['fr'],cg(42,'Medium'),W-220): d.text((W//2,y),l,font=cg(42,'Medium'),fill=PERLE,anchor='ms'); y+=52
    track(d,(W//2,y+30),'JALIBATUL MARAGHIBI  ·  BEUYIT 1',pp(18,'Medium'),OR,5,'m')
    d.line([(W//2-40,y+110),(W//2+40,y+110)], fill=OR, width=1)
    d.text((W//2,y+200),"Qu'Allah agrée Cheikhul Khadim",font=cg(58,'SemiBold',True),fill=OR2,anchor='ms')
    pied(img,d,None,N); return img
slides=[]
for k,c in enumerate(CH):
    if k==0: slides.append(slide_cover(c))
    elif c['t']=="L'héritage": slides.append(slide_her(c,k))
    else: slides.append(slide_ch(c,k))
N2=len(CH)
fin=slide_fin()
for i,s in enumerate(slides+[fin],1):
    s.convert('RGB').save(f'{OUT}/xarnu-{i:02d}.jpg','JPEG',quality=93,subsampling=0)
print(len(slides)+1)
