# Pour aller plus loin

## Précisions sur le bouchage de trous

<span style="color:red">**Dans tous les cas, vérifier visuellement la continuité et la cohérence de la trajectoire reconstruite** :</span>

### Description

| Méthode | Description | Comment l'utiliser ? | Avantages | Limites / Précautions |
|---|---|---|---|---|
| **Spline Fill** | Interpolation polynomiale d'ordre 5 à partir des positions connues avant et après le trou. | Sélectionner le trou, puis appliquer *Spline Fill*. | Simple et rapide. Adapté aux **petits trous**. Ne nécessite aucun autre marqueur. | Grands trous et mouvements brusques. Besoin de suffisamment de données valides autour du trou. |
| **Pattern Fill** | Reconstruction à partir du mouvement d'un autre marqueur. Les variations de sa trajectoire sont utilisées pour reconstruire celle du marqueur manquant. | Sélectionner le trou, puis un marqueur de référence présentant un mouvement similaire. | Reconstruction des mouvements complexes si le marqueur de référence présente une trajectoire similaire. | Dépend fortement du choix du marqueur de référence. |
| **Rigid Body Fill** | Reconstruction à partir du mouvement d'un ensemble de marqueurs appartenant à un même solide rigide. | Sélectionner le trou et **3 marqueurs de référence** appartenant au **même segment**. | Reconstruction des trajectoires complexes en tenant compte des translations et rotations du segment. | Nécessite au moins 3 marqueurs de référence. Sensible aux **mouvements relatifs entre marqueurs** et aux **artefacts des tissus mous**. |
| **Kinematic Fill** | Reconstruction à partir de la position et de l'orientation d'un segment calculées par le modèle biomécanique. | Exécuter préalablement le *Kinematic Fit*, puis sélectionner le marqueur et appliquer *Kinematic Fill*. | Utile lorsque plusieurs marqueurs d'un même segment sont manquants. | Dépend de la qualité du modèle et du *Kinematic Fit*. |
| **Cyclic Fill** | Reconstruction à partir du caractère périodique de la trajectoire du marqueur. | Sélectionner un trou dans une trajectoire présentant un mouvement répétitif, puis appliquer *Cyclic Fill*. | Adapté aux **mouvements cycliques**. | Peu adapté aux mouvements non périodiques, aux changements de vitesse ou aux perturbations. |

### Automatisation

Dans **Tools** > **Pipeline** > **Fill gaps - Woltring** (= *Spline fill*)

- **Max gap length** : longueur maximale des trous (idéalement pas plus de 20 frames) - 5 frames par défaut

- **Max gap unit** : unité de la longueur maximale des trous - "frames" par défaut. Ne pas toucher si on fonctionne en frames.

- **First frame** : préciser la première image à prendre en compte.
    - first full frame : première image de l'essai contenant tous les marqueurs
    - first frame : première image de l'essai
    - selected start : image indiquée par le curseur (AJOUT PHOTO)
    - current frame : image en cours (AJOUT PHOTO)

*On peut automatiser le rigid body ????*

## Traitement de plusieurs acquisitions à  la fois

## Construction et utilisation de pipelines