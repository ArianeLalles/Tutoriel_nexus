# Marker Set Generator

## References

- [ISB - Part I: ankle, hip, and spine](https://www.sciencedirect.com/science/article/abs/pii/S0021929001002226?via%3Dihub)
- [ISB - Part II: shoulder, elbow, wrist and hand](https://www.sciencedirect.com/science/article/abs/pii/S002192900400301X?via%3Dihub)
- [Dumas - Original paper](https://www.sciencedirect.com/science/article/abs/pii/S0021929006000728?via%3Dihub)
- [Dumas - Corrigendum](https://www.sciencedirect.com/science/article/pii/S0021929006002740)


## Model builder

<span style="color:red">Bien lire les références au préalable, les points présentés concernent ceux où les marqueurs sont positionnés</span>

- Renommer les marqueurs **Edit** - *a faire un par un, cocher la case correspondante*
- Ajouter des marqueurs - **cliquer sur la figure à l'emplacement du marqueur** - *nommage auto M1 à Mx, en bleu*
- Rafraichir la page pour recommencer - *CTRL + F5*

<div style="color:blue; font-size:0.85em;">

Pour tout ajout de marqueurs ou d'un modèle spécifique dans l'interface, exporter le CSV puis remplir/modifier **uniquement** les colonnes suivantes (**en anglais**) :

- **Name** : nom du marqueur (ex. *HV*) si le nom n'a pas déjà été modifié dans l'interface

- **Segment** : segment de rattachement

- **Location** : descriptif permettant de positionner le marqueur

- **Side** : *unilateral* ou *bilateral*

- **PlacementTips** : si applicable, conseils pour identifier le point plus facilement

</div>

<div id="model-selection"></div>

<div id="segment-selection"></div>

<div id="marker-selection"></div>

<div id="figure-container"
    style="
            padding:50px;
            background:white;">

    <div style="display:flex; gap:30px;">

        <div id="front-container"
             style="position:relative;">

            <img id="frontImage"
                 src="images/front_model.png"
                 width="300">

        </div>

        <div id="back-container"
             style="position:relative;">

            <img id="backImage"
                 src="images/back_model.png"
                 width="300">

        </div>

    </div>

</div>

<p id="coords"></p>

<div id="results-table"></div>



<script src="https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js"></script>
<script src="https://html2canvas.hertzen.com/dist/html2canvas.min.js"></script>