# Marker Set Generator

## References

- [ISB - Part I: ankle, hip, and spine](https://www.sciencedirect.com/science/article/abs/pii/S0021929001002226?via%3Dihub)
- [ISB - Part II: shoulder, elbow, wrist and hand](https://www.sciencedirect.com/science/article/abs/pii/S002192900400301X?via%3Dihub)
- [Dumas - Original paper](https://www.sciencedirect.com/science/article/abs/pii/S0021929006000728?via%3Dihub)
- [Dumas - Corrigendum](https://www.sciencedirect.com/science/article/pii/S0021929006002740)


## Model builder

<span style="color:red">Bien lire les références au préalable, les points présentés concernent ceux où les marqueurs sont positionnés</span>

- *Il est possible de renommer les marqueurs grâce au bouton rename - cliquer pour ajouter chaque lettre*

- *Il est possible d'ajouter des marker supplémentaires - cliquer sur la figure à l'emplacement du marqueur - nommage auto M1 à Mx, en bleu*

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