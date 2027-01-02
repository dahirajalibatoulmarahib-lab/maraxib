import json, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
R='/home/claude/maraxib/'; F='/home/user/fonts2/'; OUT=sys.argv[1]; os.makedirs(OUT, exist_ok=True)
W,H=1080,1350; BG=(10,21,19); OR=(199,172,115); OR2=(227,211,170); PERLE=(246,241,228); PALE=(214,224,221); DOUX=(176,196,192); MUET=(122,146,140)
M=96
def cg(size,w='SemiBold',it=False):
    f=ImageFont.truetype(F+('CormorantGaramond-Italic_wght.ttf' if it else 'CormorantGaramond_wght.ttf'),size)
    for n in ([w+' Italic','Italic'] if it else [w]):
        try: f.set_variation_by_name(n); break
        except Exception: pass
    return f
def pp(size,w='Light'): return ImageFont.truetype(F+f'Poppins-{w}.ttf',size)
LN=['lnum']
CH=json.load(open('/home/user/scripts/ch.json'))
# une phrase forte par chapitre, coupée dans le texte du chapitre (rien d'inventé)
Q={"Sa naissance":"Né à Mbacké Baol, il est surnommé Khadimou Rassoul, « le serviteur du Prophète ».",
 "Ses études":"Il apprend le Coran auprès de son père.",
 "Le pacte":"Il fait le pacte de servir le Prophète ﷺ : c'est la naissance du mouridisme.",
 "Mame Cheikh Ibrahima Fall":"Par sa soumission totale, il a montré aux gens qui était Serigne Touba.",
 "Touba":"Il fonde Touba dans une forêt du Baol. « Touba » signifie la félicité.",
 "L'exil au Gabon":"Jugé sans preuve, il signe la sentence par la sourate al-Ikhlas, puis part pour plus de sept ans d'exil.",
 "« Je suis le captif d'Allah »":"Sa réponse au gouverneur, à Saint-Louis, avant son second exil.",
 "Diourbel":"Jamais libéré : en résidence surveillée à Diourbel, il prie, médite et écrit jusqu'à son rappel à Dieu.",
 "Son œuvre":"Sept dromadaires auraient peine à porter ses écrits, disait Serigne Fallou.",
 "Son rappel à Dieu":"Rappelé à Dieu à Diourbel, toujours sous surveillance, il est inhumé à Touba.",
 "La grande mosquée":"Première pierre posée le 4 mars 1932. Serigne Fallou l'inaugure le 7 juin 1963.",
 "Ses khalifes":"Huit khalifes depuis 1927. Aujourd'hui, Serigne Mountakha Mbacké.",
 "Cent ans après":"Toute l'année 2027, son centenaire est célébré dans plus de 28 pays."}
def plein(path,pos=.3,dark=1.0):
    im=Image.open(R+path).convert('L'); im=ImageEnhance.Contrast(im).enhance(1.08); im=ImageEnhance.Brightness(im).enhance(.9*dark)
    s=max(W/im.width,H/im.height); im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    x=(im.width-W)//2; y=int((im.height-H)*pos); im=im.crop((x,y,x+W,y+H))
    # teinte très légère vers le vert de l'appli dans les ombres
    rgb=Image.merge('RGB',(im,im,im)); tint=Image.new('RGB',(W,H),(10,24,21)); rgb=Image.blend(rgb,tint,.12)
    can=rgb.convert('RGBA'); ov=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
    for y in range(H):
        t=y/H; a=0
        if t<.22: a=int(225*(1-t/.22)**1.2)
        if t>.34: a=max(a,int(252*min(1,((t-.34)/.42))**1.15))
        d.line([(0,y),(W,y)],fill=BG+(a,))
    return Image.alpha_composite(can,ov)
def grad(img,xy,text,font,anchor='ls',c1=(241,229,196),c2=(164,134,70)):
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).text(xy,text,font=font,fill=255,anchor=anchor,features=LN); bb=m.getbbox()
    if not bb: return bb
    g=Image.new('RGB',(W,H),c1); gd=ImageDraw.Draw(g)
    for y in range(bb[1],bb[3]+1):
        t=(y-bb[1])/max(1,bb[3]-bb[1]); gd.line([(0,y),(W,y)],fill=tuple(int(c1[i]+(c2[i]-c1[i])*t) for i in range(3)))
    img.paste(g,(0,0),m); return bb
def track(d,xy,text,font,fill,sp,anchor='l'):
    x,y=xy; tot=sum(d.textlength(c,font=font) for c in text)+sp*(len(text)-1)
    if anchor=='m': x-=tot/2
    elif anchor=='r': x-=tot
    for c in text: d.text((x,y),c,font=font,fill=fill,anchor='ls'); x+=d.textlength(c,font=font)+sp
def wrap(d,text,font,maxw):
    out=[];line=''
    for w in text.split():
        t=(line+' '+w).strip()
        if d.textlength(t,font=font)<=maxw: line=t
        else: out.append(line); line=w
    if line: out.append(line)
    return out
LOGO=Image.open(R+'assets/logo_maraxib_blanc.png').convert('RGBA'); LOGO=LOGO.resize((int(LOGO.width*38/LOGO.height),38),Image.LANCZOS)
N=len(CH)-1
def cadre(img,d,k):
    track(d,(M,110),'CENTENAIRE DE SERIGNE TOUBA',pp(18,'Medium'),OR,7)
    track(d,(M,140),'1927 — 2027',pp(18,'Regular'),DOUX,5)
    if k: d.text((W-M,124),f'{k:02d}',font=cg(60,'Medium'),fill=OR2,anchor='rs',features=LN); d.text((W-M,152),f'/ {N:02d}',font=cg(26,'Medium'),fill=DOUX,anchor='rs',features=LN)
    img.alpha_composite(LOGO,(M,H-86)); d.text((M+LOGO.width+14,H-58),'Dahira Jalibatoul Marahib',font=pp(18,'Regular'),fill=DOUX,anchor='ls')
def chapitre(c,k):
    pos=float(c.get('o','50% 30%').split()[1].rstrip('%'))/100
    img=plein(c['i'],pos); d=ImageDraw.Draw(img); cadre(img,d,k)
    q=Q.get(c['t'],''); qf=pp(36,'Light'); ql=wrap(d,q,qf,W-2*M)
    tf=cg(96,'SemiBold'); tl=wrap(d,c['t'],tf,W-2*M)
    # on construit de bas en haut
    y=H-150
    yq=y-(len(ql)-1)*54
    for i,l in enumerate(ql): d.text((M,yq+i*54),l,font=qf,fill=PALE,anchor='ls')
    yr=yq-70; d.line([(M,yr),(M+64,yr)],fill=OR,width=2)
    yt=yr-44-(len(tl)-1)*92
    for i,l in enumerate(tl): d.text((M,yt+i*92),l,font=tf,fill=PERLE,anchor='ls')
    ya=yt-128
    an=str(c['a']); af=cg(210 if len(an)<=4 else 150,'SemiBold'); bb=grad(img,(M-6,ya),an,af)
    if c.get('j') and bb: track(d,(bb[2]+28,ya-14),c['j'].upper(),pp(19,'Medium'),OR,5)
    return img
def couverture(c):
    img=plein(c['i'],.42); d=ImageDraw.Draw(img); cadre(img,d,0)
    grad(img,(W//2,930),'100',cg(360,'SemiBold'),'ms')
    track(d,(W//2,990),'ANS',pp(22,'Medium'),OR,22,'m')
    d.text((W//2,1110),'Cheikhul Khadim',font=cg(112,'SemiBold'),fill=PERLE,anchor='ms')
    track(d,(W//2,1168),'SERIGNE TOUBA  ·  KHADIMOU RASSOUL',pp(19,'Regular'),DOUX,6,'m')
    d.line([(W-M-38,H-66),(W-M,H-66)],fill=OR,width=2); d.line([(W-M-10,H-74),(W-M,H-66),(W-M-10,H-58)],fill=OR,width=2)
    track(d,(W-M-52,H-58),'GLISSE',pp(18,'Medium'),OR,5,'r')
    return img
VIE=[("32 ans","d'exils et de résidences surveillées, de 1895 à 1927, sans jamais prendre les armes","Dates : Le Soleil, SenePlus"),
     ("7 ans","d'exil au Gabon, de septembre 1895 à novembre 1902, à Mayumba puis à Lambaréné","Le Soleil · Moustapha Samb, Éditions UCAD"),
     ("7 tonnes","et demie d'écrits, que personne n'a jamais pesés, de 1868 à 1927","TRADITION ORALE · jamais pesés")]
HER=[("6 583 278","personnes au Grand Magal 2025, qui commémore son départ en exil","Comité d'organisation du Grand Magal"),
     ("Chaque jour","ses xassidas sont chantées par les kourels des dahiras, au Sénégal et dans la diaspora","Dahiras et kourels"),
     ("1 359 757","habitants dans le département de Mbacké, où se trouve Touba : le plus peuplé du Sénégal","ANSD · recensement 2023, provisoire")]
def heritage(c,k,titre='Ndono',sous='Cent ans après, ce qui est resté.',L=None):
    L=L or HER
    img=plein(c['i'],.5,.55); d=ImageDraw.Draw(img)
    ov=Image.new('RGBA',(W,H),BG+(150,)); img.alpha_composite(ov); d=ImageDraw.Draw(img); cadre(img,d,k)
    grad(img,(M-4,360),titre,cg(150 if len(titre)<8 else 112,'SemiBold'))
    d.text((M,430),sous,font=cg(48,'Medium',True),fill=OR2,anchor='ls')
    y=500
    for n,t,src in L:
        d.line([(M,y),(W-M,y)],fill=(60,80,74),width=1)
        grad(img,(M-4,y+96),n,cg(92,'SemiBold'))
        yy=y+140
        for l in wrap(d,t,pp(26,'Light'),W-2*M)[:2]: d.text((M,yy),l,font=pp(26,'Light'),fill=PALE,anchor='ls'); yy+=36
        d.text((M,yy+4),src,font=pp(16,'Medium' if src.startswith('TRADITION') else 'Regular'),fill=OR if src.startswith('TRADITION') else MUET,anchor='ls'); y=yy+26
    return img
def fin():
    img=Image.new('RGBA',(W,H),BG+(255,)); d=ImageDraw.Draw(img); cadre(img,d,0)
    B=json.load(open(R+'assets/xassidas/52.json'))['b'][0]
    af=ImageFont.truetype(R+'assets/fonts/aalmaghribi-v2.ttf',70); y=440
    for h in B['a']: d.text((W//2,y),h,font=af,fill=OR2,anchor='ms',direction='rtl',language='ar'); y+=124
    d.text((W//2,y),' · '.join(B['tr']),font=pp(21,'Light'),fill=DOUX,anchor='ms'); y+=78
    for l in wrap(d,B['fr'],cg(44,'Medium'),W-2*M-40): d.text((W//2,y),l,font=cg(44,'Medium'),fill=PERLE,anchor='ms'); y+=54
    track(d,(W//2,y+26),'JALIBATUL MARAGHIBI  ·  BEUYIT 1',pp(17,'Medium'),OR,6,'m')
    d.line([(W//2-32,y+100),(W//2+32,y+100)],fill=OR,width=2)
    d.text((W//2,y+190),"Qu'Allah agrée Cheikhul Khadim",font=cg(60,'SemiBold',True),fill=OR2,anchor='ms')
    return img
S=[]
for k,c in enumerate(CH):
    if c['t']=="L'héritage": S.append(heritage(c,0,'Ce qu\'il a vécu','Trente-deux ans d\'épreuves, une œuvre immense.',VIE))
    S.append(couverture(c) if k==0 else heritage(c,k) if c['t']=="L'héritage" else chapitre(c,k))
S.append(fin())
for i,s in enumerate(S,1): s.convert('RGB').save(f'{OUT}/xarnu-{i:02d}.jpg','JPEG',quality=93,subsampling=0)
print(len(S))
