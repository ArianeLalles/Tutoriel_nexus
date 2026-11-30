# Utiliser un VST existant

[Voir la vidéo YouTube](https://www.youtube.com/watch?v=yLwKPWTrPjU&list=PLxtdgDam3USUSIeuO6UloG3ogPsFNtEJS&index=26)

## 1. Choisir le VST

Dans <code>**Ressources**, **create a new subject from a labelling skeleton**<code>. Choisir le template à utiliser.

<figure>
<img src="images/use_vst.png" width="250">
</figure>

## 2. Appliquer le modèle au nouveau sujet

Dans <code>**Tools** > **Pipeline** > **Current pipeline**<code>, sélectionner <code>**auto initialize labeling**<code>. Clic droit + <code>**run selected operation**<code> à faire ligne par ligne

- Autolabel = labellisation automatique, <span style="color:red">**bien vérifier que les marqueurs sont ok après cette étape**</span>. Corriger manuellement si besoin

- Scale = mise à l’échelle du sujet

- Marker-only calibration

Ajouter <code>**Update skeleton parameters**<code> pour que le modèle prenne en compte le nouveau sujet et s'améliore pour les suivants.


<figure>
<img src="images/auto_initialize_labeling.png" width="400">
</figure>

Une fois la statique enregistrée, passer aux enregistrements dynamiques et se référer au point [Traitement des enregistrements dynamiques](traitement_marches.md)