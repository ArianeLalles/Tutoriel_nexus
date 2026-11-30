# Traitement des acquisitions dynamiques

Ouvrir marche3_5 (ou n'importe quel enregistrement dynamique)

<span style="color:red">**Le modèle du sujet doit avoir été effectué au préalable**</span>

- Il n'y a pas de modèle (c'est le premier sujet de l'étude), voir [Création d'un VST](nouveau_VST.md)

- Il y a un modèle mais je n'ai pas traité la statique, voir [Utilisation d'un VST pour un nouveau sujet](utiliser_VST.md)

## 1. Faire apparaitre et labelliser les marqueurs

Cliquer sur <span translate="no">**reconstruct and label**<span> (boules bleues).
<figure>
<img src="images/Reconstruct_label.png" width="250">
</figure>

## 2. Qualité des données et bouchage des trous

Onglet <span translate="no">**Quality**<span>, on peut voir la qualité, marqueurs labelisés, les trous, … Survoler les bulles des marqueurs pour afficher les pourcentages de labellisation. 
<figure>
<img src="images/Quality.png" width="800">
</figure>

Afficher le graphique des marqueurs. Vérifier qu’il n’y a pas de pic absurde, bruit, … et identifier les marqueurs avec des trous.
<figure>
<img src="images/display_graph.png" width="250">
</figure>

Clic droit + faire glisser la souris vers la droite pour zoomer sur le graphique. Utiliser les icones pour choisir les axes à afficher, et ajuster les axes en automatique. 
<figure>
<img src="images/gaps_full_screen.png" width="800">
</figure>

S’il y a un pic absurde, sélectionner la zone à effacer en déplaçant la barre bleue et les curseurs orange. Clic droit sur le marqueur et <span translate="no">**delete range in trajectory**</span>. 
<figure>
<img src="images/delete_range.png" width="450">
</figure>

Dans <span translate="no">**Tools** > **label**<span>, on peut voir la taille des trous. Et naviguer d’un trou à l’autre en cliquant sur <span translate="no">**Prev** / **Next gap**<span>. 
<figure>
<img src="images/Tools_label.png" width="450">
<img src="images/prev_gap.png" width="450">
</figure>

[Voir la vidéo YouTube pour plus d'informations](https://www.youtube.com/watch?v=KeM1K6PuanA)

- Trous **< 10 frames** : **spline fill** – dans maximum gap length indiquer 10. Cliquer sur all

- Trous <span translate="no">**10-20 frames**<span> : possible d’utiliser le spline fill. **Bien vérifier**, à faire trou par trou

- Trous <span translate="no">**> 10 frames**<span> : si c’est possible, privilégier le <span translate="no">**Rigid body** + **pick sources**<span> en sélectionnant 3 marqueurs sur le <span style="color:red">**même segment**</span>

<figure>
<figcaption>
Exemple 1. Création d’un pic absurde = je ne remplis pas
</figcaption>
<img src="images/pic_trou.png" width="450">
</figure>

<figure>
<figcaption>
Exemple 2. Données cohérentes = OK
</figcaption>
<img src="images/remplissage_trou.png" width="450">
</figure>