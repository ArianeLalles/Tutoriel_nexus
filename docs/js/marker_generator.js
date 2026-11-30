let markers = [];
let models = [];

Promise.all([
    fetch('markers.csv').then(r => r.text()),
    fetch('models.csv').then(r => r.text())
]).then(([markersCsv, modelsCsv]) => {

    markers = Papa.parse(markersCsv, {
        header: true,
        delimiter: ";"
    }).data;

    models = Papa.parse(modelsCsv, {
        header: true,
        delimiter: ";"
    }).data;

    createModelSelector();
});

function createModelSelector() {

    const modelNames = [...new Set(models.map(m => m.Model))];

    let html = '<label><b>Model :</b></label> ';
    html += '<select id="modelSelect">';

    modelNames.forEach(model => {
        html += `<option value="${model}">${model}</option>`;
    });

    html += '</select>';

    document.getElementById('model-selection').innerHTML = html;

    const select = document.getElementById('modelSelect');

    createSegmentSelector(select.value);

    select.addEventListener('change', () => {
        createSegmentSelector(select.value);
    });
}

function createSegmentSelector(selectedModel) {

    const markerNames = models
        .filter(row => row.Model === selectedModel)
        .map(row => row.Name);

    const segments = [...new Set(
        markers
            .filter(marker => markerNames.includes(marker.Name))
            .map(marker => marker.Segment)
    )];

    let html = '<h3>Segments</h3>';

    segments.forEach(segment => {

        html += `
        <label>
            <input type="checkbox"
                   value="${segment}"
                   checked>
            ${segment}
        </label><br>
        `;
    });

    document.getElementById('segment-selection').innerHTML = html;

    document
        .querySelectorAll('#segment-selection input')
        .forEach(cb => {
            cb.addEventListener('change', () => {
                createMarkerSelector(selectedModel);
            });
        });

    createMarkerSelector(selectedModel);
}

function createMarkerSelector(selectedModel) {

    const selectedSegments = Array.from(
        document.querySelectorAll('#segment-selection input:checked')
    ).map(cb => cb.value);

    const markerNames = models
        .filter(row => row.Model === selectedModel)
        .map(row => row.Name);

    const filteredMarkers = markers.filter(marker =>
        markerNames.includes(marker.Name) &&
        selectedSegments.includes(marker.Segment)
    );

    let html = `
    <h3>Markers</h3>

    <button id="selectAllMarkers"
            style="
                background-color:#99FFC2;
                color:black;
                border:none;
                padding:10px 20px;
                border-radius:6px;
                cursor:pointer;
                font-weight:bold;">
        Select All
    </button>

    <button id="unselectAllMarkers"
            style="
                background-color:#FF9999;
                color:black;
                border:none;
                padding:10px 20px;
                border-radius:6px;
                cursor:pointer;
                font-weight:bold;">
        Unselect All
    </button>

    <br><br>
    `;


    filteredMarkers.forEach(marker => {

        html += `
        <label>
            <input type="checkbox"
                   class="marker-checkbox"
                   value="${marker.Name}">
            ${marker.Name}
        </label><br>
        `;
    });

    document.getElementById('marker-selection').innerHTML = html;

    document.getElementById('selectAllMarkers').addEventListener('click', () => {

        document
            .querySelectorAll('.marker-checkbox')
            .forEach(cb => cb.checked = true);

        updateTable();
    });

    document.getElementById('unselectAllMarkers').addEventListener('click', () => {

        document
            .querySelectorAll('.marker-checkbox')
            .forEach(cb => cb.checked = false);

        updateTable();
    });


    document
        .querySelectorAll('.marker-checkbox')
        .forEach(cb => {
            cb.addEventListener('change', updateTable);
        });

    updateTable();
}

function updateTable() {

    const selectedMarkerNames = Array.from(
        document.querySelectorAll('.marker-checkbox:checked')
    ).map(cb => cb.value);

    const selectedMarkers = markers.filter(marker =>
        selectedMarkerNames.includes(marker.Name)
    );

    let html = `
    <h3>Selected Markers</h3>

    <button id="exportCsv"
            style="
                background-color:#99CCFF;
                color:black;
                border:none;
                padding:10px 20px;
                border-radius:6px;
                cursor:pointer;
                font-weight:bold;">
        Export CSV
    </button>

    <br><br>

    <table border="1" cellpadding="5">
        <thead>
            <tr>
                <th>Name</th>
                <th>Segment</th>
                <th>Location</th>
                <th>Side</th>
                <th>Body View</th>
            </tr>
        </thead>
        <tbody>
    `;

    selectedMarkers.forEach(marker => {

        html += `
        <tr>
            <td>${marker.Name}</td>
            <td>${marker.Segment}</td>
            <td>${marker.Location}</td>
            <td>${marker.Side}</td>
            <td>${marker.BodyView}</td>
        </tr>
        `;
    });

    html += `
        </tbody>
    </table>
    `;

    document.getElementById('results-table').innerHTML = html;

    const exportButton = document.getElementById('exportCsv');

    if (exportButton) {

        exportButton.addEventListener('click', exportSelectedMarkers);
    }
}

function exportSelectedMarkers() {

    const selectedMarkerNames = Array.from(
        document.querySelectorAll('.marker-checkbox:checked')
    ).map(cb => cb.value);

    const selectedMarkers = markers.filter(marker =>
        selectedMarkerNames.includes(marker.Name)
    );

    let csv =
        "Name;Segment;Location;Side;BodyView\n";

    selectedMarkers.forEach(marker => {

        csv += [
            marker.Name,
            marker.Segment,
            marker.Location,
            marker.Side,
            marker.BodyView
        ].join(";") + "\n";
    });

    const blob = new Blob(
        [csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "selected_markers.csv";

    link.click();
}

window.addEventListener('load', () => {

    const container = document.getElementById('image-container');

    const images = [
        document.getElementById('frontImage'),
        document.getElementById('backImage')
    ];

    images.forEach(img => {

        if (!img) return;

        img.addEventListener('click', function(event) {

            const rect = img.getBoundingClientRect();

            const x = Math.round(event.clientX - rect.left);
            const y = Math.round(event.clientY - rect.top);

            document.getElementById('coords').innerText =
                `${img.id} : X=${x} ; Y=${y}`;

            console.log(`${img.id} : X=${x}; Y=${y}`);

            const dot = document.createElement('div');

            dot.style.position = 'absolute';
            dot.style.left = (rect.left - container.getBoundingClientRect().left + x) + 'px';
            dot.style.top = (rect.top - container.getBoundingClientRect().top + y) + 'px';

            dot.style.width = '8px';
            dot.style.height = '8px';
            dot.style.backgroundColor = 'red';
            dot.style.borderRadius = '50%';
            dot.style.transform = 'translate(-50%, -50%)';

            container.appendChild(dot);
        });

    });

});