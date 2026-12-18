import numpy as np, cv2
from PIL import Image
def load(f): return np.asarray(Image.open(f).convert('RGB').resize((1024,1024),Image.LANCZOS))
def save(a,f): Image.fromarray(a).save(f,'WEBP',quality=80,method=6)
def retro(a, hue, sat_boost, accent=None, vb=1.08):
    hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV_FULL).astype(np.float32)/255
    h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
    skin=(h>0.01)&(h<0.11)&(v>0.55)&(s>0.18)&(s<0.6)
    cloth=(s>0.12)&~skin
    # light neutral linen stays linen; saturated cloth gets the new hue
    nh=np.where(cloth, hue, h)
    if accent is not None:
        # darker leathers (low v) get the accent (copper)
        leather=cloth&(h>0.02)&(h<0.14)
        nh=np.where(leather, accent, nh)
    ns=np.where(cloth, np.clip(s*sat_boost+0.12,0,1), s)
    nv=np.where(cloth, np.clip(v*vb,0,1), v)
    out=np.stack([nh,ns,nv],-1)
    return cv2.cvtColor((out*255).astype(np.uint8),cv2.COLOR_HSV2RGB_FULL)
import sys
R=load('T_Ranger_BaseColor.png'); P=load('T_Peasant_BaseColor.png'); P2=load('T_Peasant_2_BaseColor.png')
d='/home/claude/qasr/dist/skins/'
save(R,d+'ranger_azur.webp'); save(load('T_Ranger_2_BaseColor.png'),d+'ranger_nuit.webp'); save(load('T_Ranger_3_BaseColor.png'),d+'ranger_sable.webp')
save(P,d+'peasant_lin.webp'); save(P2,d+'peasant_olive.webp'); P3=load('T_Peasant_3_BaseColor.png'); save(P3,d+'peasant_indigo.webp')
# retro-SF : cyan + cuivre, magenta + cuivre, cuivre
save(retro(R,0.50,1.6,0.07,1.2),d+'ranger_cyan.webp'); save(retro(R,0.86,1.6,0.07,1.2),d+'ranger_magenta.webp'); save(retro(R,0.075,1.25),d+'ranger_cuivre.webp')
save(retro(P3,0.50,1.9,0.07,1.35),d+'peasant_cyan.webp'); save(retro(P3,0.86,1.9,0.07,1.3),d+'peasant_magenta.webp'); save(retro(P3,0.075,1.25),d+'peasant_cuivre.webp')
