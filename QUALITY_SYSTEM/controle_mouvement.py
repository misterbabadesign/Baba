#!/usr/bin/env python3
"""R-MOUV / R-VARIE : contrôle du mouvement d'un MP4 et de la répétition entre productions.
usage : python3 QUALITY_SYSTEM/controle_mouvement.py video.mp4 [fiche.json] [--fin 6]
Sortie 0 = conforme, 1 = blocage. Dépendances : FFmpeg, NumPy.
Mesure le changement d'image, pas la qualité ni la viralité."""
import argparse,json,subprocess,sys
from pathlib import Path
import numpy as np

# seuils de départ, calibrés sur UNE vidéo (E004) : à ajuster avec les retours
CALME=0.02   # part des pixels qui changent en 0,1 s sous laquelle l'image est quasi fixe
FORT=0.12    # part au-dessus de laquelle le changement est fort
MAX_CALME=1.5
MAX_SANS_FORT=3.0

ap=argparse.ArgumentParser();ap.add_argument('video');ap.add_argument('fiche',nargs='?');ap.add_argument('--fin',type=float,default=6.0,help="durée de l'écran final, exclue")
a=ap.parse_args()
raw=subprocess.run(['ffmpeg','-v','error','-i',a.video,'-vf','fps=10,scale=108:192,format=gray','-f','rawvideo','-'],capture_output=True,check=True).stdout
img=np.frombuffer(raw,np.uint8).reshape(-1,192,108).astype(np.int16)[:,28:]  # bande de signature exclue
part=(np.abs(np.diff(img,axis=0))>12).mean((1,2))
utile=part[:max(1,len(part)-int(a.fin*10))]
erreurs=[]
def suites(masque,mini):
    debut=None
    for i,v in enumerate(list(masque)+[False]):
        if v and debut is None: debut=i
        if not v and debut is not None:
            if (i-debut)/10>mini: yield debut/10,i/10
            debut=None
if not (utile[:3]>CALME).any(): erreurs.append("accroche : aucun mouvement net dans les 0,3 première seconde")
for d,f in suites(utile<CALME,MAX_CALME): erreurs.append(f"image quasi fixe de {d:.1f} s à {f:.1f} s")
for d,f in suites(utile<=FORT,MAX_SANS_FORT): erreurs.append(f"aucun changement fort de {d:.1f} s à {f:.1f} s")

if a.fiche:
    p=Path(a.fiche).resolve();f=json.loads(p.read_text(encoding='utf-8'))
    for k in ('production','accroche','transitions','moment_signature','technique_nouvelle'):
        if not f.get(k): erreurs.append(f"fiche : champ « {k} » vide")
    if len(set(f.get('transitions',[])))<3: erreurs.append("fiche : moins de 3 types de transitions")
    avant=sorted(x for x in p.parent.glob('*.json') if x.name<p.name)
    if avant:
        g=json.loads(avant[-1].read_text(encoding='utf-8'))
        change=sum([f.get('accroche')!=g.get('accroche'),set(f.get('transitions',[]))!=set(g.get('transitions',[])),f.get('moment_signature')!=g.get('moment_signature')])
        if change<2: erreurs.append(f"répétition : moins de 2 éléments changés depuis {avant[-1].name}")
else: erreurs.append("fiche créative absente (R-VARIE)")

print(f"{len(part)/10:.1f} s analysées ; {len(erreurs)} blocage(s)")
for e in erreurs: print(" -",e)
sys.exit(1 if erreurs else 0)
