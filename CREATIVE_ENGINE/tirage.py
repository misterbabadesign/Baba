import random

METAPHORES = ["une porte qui s'ouvre", "un puzzle qui s'assemble", "une graine qui pousse",
              "une carte qui se déplie", "une balance qui bascule", "un fil qu'on tire"]
STYLES = ["papier découpé", "néon sur nuit", "maquette miniature",
          "affiche sérigraphiée", "verre et lumière", "collage photo"]
TRANSITIONS = ["zoom dans une lettre", "volet de matière", "gravité inversée",
               "glissé avec flou", "morphing d'objet", "page qui se tourne"]

print("Métaphore  :", random.choice(METAPHORES))
print("Style      :", random.choice(STYLES))
print("Transition :", random.choice(TRANSITIONS))
