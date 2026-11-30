# Marker Set Generator

<div style="display:flex; gap:30px; align-items:flex-start;">

    <div style="min-width:300px;">

        <div id="model-selection"></div>

        <div id="segment-selection"></div>

        <div id="marker-selection"></div>

    </div>

    <div>

        <div id="figure-container">

            <div style="display:flex; gap:20px;">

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

    </div>

</div>

<p id="coords"></p>

<div id="results-table"></div>

<script src="https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js"></script>
<script src="https://html2canvas.hertzen.com/dist/html2canvas.min.js"></script>
