let markers = [];
let models = [];
let showLabels = true;
let customNames = {};
let customMarkers = [];
let customMarkerCounter = 1;
let leftOffsetCounter = 0;
let rightOffsetCounter = 0;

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

    const modelNames = [
        ...new Set(
            models
                .map(m => m.Model)
                .filter(m => m && m.trim() !== "")
        ),
        "Manual"
    ];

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

    let markerNames;
    if (selectedModel === 'Manual') {
        markerNames = markers.map(m => m.Name);
    }
    else {
        markerNames = models
            .filter(row => row.Model === selectedModel)
            .map(row => row.Name);
    }

    const segments = [...new Set(
        markers
            .filter(marker => markerNames.includes(marker.Name))
            .map(marker => marker.Segment)
    )];

    let html = `
    <h3>Segments</h3>

    <div style="
        column-count:4;
        column-gap:10px;
    ">
    `;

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

    html += `
    </div>
    `;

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

    let markerNames;
    if (selectedModel === 'Manual') {
        markerNames = markers.map(m => m.Name);
    }
    else {
        markerNames = models
            .filter(row => row.Model === selectedModel)
            .map(row => row.Name);
    }

    const filteredMarkers = [
        ...markers.filter(marker =>
            markerNames.includes(marker.Name) &&
            selectedSegments.includes(marker.Segment)
        ),
        ...customMarkers
    ];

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

    <button id="eraseManualMarkers"
            style="
                background-color:#D9D9D9;
                color:black;
                border:none;
                padding:10px 20px;
                border-radius:6px;
                cursor:pointer;
                font-weight:bold;">
        Erase Manual Markers
    </button>

    <button id="toggleLabels"
        style="
            background-color:#FFFFFF;
            color:black;
            border:none;
            padding:10px 20px;
            border-radius:6px;
            cursor:pointer;
            font-weight:bold;">
        Hide Labels
    </button>

    <button id="exportFigure"
        style="
            background-color:#99CCFF;
            color:black;
            border:none;
            padding:10px 20px;
            border-radius:6px;
            cursor:pointer;
            font-weight:bold;">
        Export Figure
    </button>

    <br><br>
    `;

    html += `
    <div style="
        column-count:3;
        column-gap:30px;
    ">
    `;

    filteredMarkers.forEach(marker => {
        html += `
        <label>

            <input type="checkbox"
                class="marker-checkbox"
                value="${marker.Name}">

            ${customNames[marker.Name] || marker.Name}

        </label>

        <button
            class="edit-marker"
            data-marker="${marker.Name}"
            style="
            margin-left:4px;
            font-size:10px;
            padding:2px 6px;">
            Edit
        </button>

        <br>
        `;
    });

    html += `
    </div>
    `;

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

    document.getElementById('toggleLabels').addEventListener('click', () => {

        showLabels = !showLabels;

        document.getElementById('toggleLabels').textContent =
            showLabels ? 'Hide Labels' : 'Show Labels';

        drawSelectedMarkers();
    });

    document.getElementById('exportFigure')
    .addEventListener('click', exportFigure);

    document
        .querySelectorAll('.marker-checkbox')
        .forEach(cb => {
            cb.addEventListener('change', updateTable);
        });

    document
        .querySelectorAll('.edit-marker')
        .forEach(btn => {
            btn.addEventListener('click', e => {
                const markerName =
                    e.target.dataset.marker;
                const newName =
                    prompt(
                        'New marker name:',
                        customNames[markerName] || markerName
                    );
                if (newName === null)
                    return;
                if (newName.trim() === '') {
                    delete customNames[markerName];
                } else {
                    customNames[markerName] =
                        newName.trim();
                }
                createMarkerSelector(
                    document.getElementById('modelSelect').value
                );
            });
        });
    
    document.getElementById('eraseManualMarkers')
        .addEventListener('click', () => {
            customMarkers = [];
            customMarkerCounter = 1;
            customNames = Object.fromEntries(
                Object.entries(customNames)
                    .filter(([key]) => !key.startsWith('M'))
            );
            createMarkerSelector(
                document.getElementById('modelSelect').value
            );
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

    const allMarkers = [
            ...selectedMarkers,
            ...customMarkers
    ];

    const nbMarkers = allMarkers.reduce((count, marker) => {
        if (marker.Side === 'bilateral') {
            return count + 2;
        }
        return count + 1;
    }, 0);

    let html = `
    <h3>Selected Markers</h3>

    <p><b>Total markers:</b> ${nbMarkers}</p>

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

    allMarkers.forEach(marker => {

        html += `
        <tr>
            <td>${customNames[marker.Name] || marker.Name}</td>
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

    drawSelectedMarkers();
}

function exportSelectedMarkers() {

    const selectedMarkerNames = Array.from(
        document.querySelectorAll('.marker-checkbox:checked')
    ).map(cb => cb.value);

    const selectedMarkers = markers.filter(marker =>
        selectedMarkerNames.includes(marker.Name)
    );

    let csv =
        "Name;Segment;Location;Side;BodyView;PlacementTips;X;Y\n";

    const exportedMarkers = [
        ...selectedMarkers,
        ...customMarkers
    ];

    exportedMarkers.forEach(marker => {

        csv += [
            customNames[marker.Name] || marker.Name,
            marker.Segment,
            marker.Location,
            marker.Side,
            marker.BodyView,
            marker.PlacementTips,
            marker.X,
            marker.Y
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

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const newMarkerName = "M" + customMarkerCounter++;
            customMarkers.push({
                Name: newMarkerName,
                Segment: "manual",
                Location: "User created",
                Side: "unilateral",
                BodyView:
                    img.id === "frontImage"
                        ? "front"
                        : "back",
                X: x,
                Y: y,
                IsManual: true
            });

            createMarkerSelector(
                document.getElementById('modelSelect').value
            );

            document.getElementById('coords').innerText =
                `${img.id} : X=${x} ; Y=${y}`;

            console.log(`${img.id} : X=${x}; Y=${y}`);

            const dot = document.createElement('div');

            dot.style.position = 'absolute';
            dot.style.left = (rect.left - container.getBoundingClientRect().left + x) + 'px';
            dot.style.top = (rect.top - container.getBoundingClientRect().top + y) + 'px';

            dot.style.width = '14px';
            dot.style.height = '14px';
            dot.style.backgroundColor = 'red';
            dot.style.borderRadius = '50%';
            dot.style.transform = 'translate(-50%, -50%)';

            container.appendChild(dot);
        });

    });

});

function drawSelectedMarkers() {

    leftOffsetCounter = 0;
    rightOffsetCounter = 0;

    const frontContainer =
        document.getElementById('front-container');

    const backContainer =
        document.getElementById('back-container');

    document
        .querySelectorAll('.generated-marker')
        .forEach(e => e.remove());

    const selectedMarkerNames = Array.from(
        document.querySelectorAll('.marker-checkbox:checked')
    ).map(cb => cb.value);

    const selectedMarkers = markers.filter(marker =>
        selectedMarkerNames.includes(marker.Name)
    );

    const allMarkers = [
        ...selectedMarkers,
        ...customMarkers
    ];

    const img = document.getElementById('frontImage');

    console.log(img.width);
    console.log(img.height);

    allMarkers.forEach(marker => {

        const x = parseFloat(marker.X) * img.width;
        const y = parseFloat(marker.Y) * img.height;

        if (isNaN(x) || isNaN(y))
            return;

        const img =
            marker.BodyView === 'back'
            ? document.getElementById('backImage')
            : document.getElementById('frontImage');

        const container =
            marker.BodyView === 'back'
            ? backContainer
            : frontContainer;

        let labelName;
        
        const displayName = customNames[marker.Name] || marker.Name;

        if (marker.Side === 'bilateral') {

            if (marker.BodyView === 'front') {
                labelName = 'R' + displayName;
            }
            else {
                labelName = 'L' + displayName;
            }
        }
        else {
            labelName = displayName;
        }

        addMarker(
            container,
            img,
            x,
            y,
            labelName,
            marker.IsManual
        );

        if (marker.Side === 'bilateral') {

            const mirrorX = img.width - x;

            const displayName = customNames[marker.Name] || marker.Name;

            let mirrorLabel;

            if (marker.BodyView === 'front') {
                mirrorLabel = 'L' + displayName;
            }
            else {
                mirrorLabel = 'R' + displayName;
            }

            addMarker(
                container,
                img,
                mirrorX,
                y,
                mirrorLabel,
                marker.IsManual
            );

        }
    });
}

function addMarker(
    container,
    img,
    x,
    y,
    markerName,
    isManual = false
) {
    const dot = document.createElement('div');
    dot.className = 'generated-marker';
    dot.style.position = 'absolute';
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    dot.style.width = '16px';
    dot.style.height = '16px';
    dot.style.backgroundColor = isManual ? 'blue' : 'red';
    dot.style.border = '2px solid white';
    dot.style.borderRadius = '50%';
    dot.style.transform = 'translate(-50%, -50%)';
    container.appendChild(dot);

    const isLeftSide = x < img.width / 2;

    let offset;
    let angle;

    if (isLeftSide) {
        const idx = leftOffsetCounter++;
        offset = 40 + (leftOffsetCounter % 3) * 20;
        const leftAngles = [-110, -140, -170, -190, -220, -250];
        angle = leftAngles[idx % leftAngles.length];
    } else {
        const idx = rightOffsetCounter++;
        offset = 40 + (rightOffsetCounter % 3) * 20
        const rightAngles = [-70, -40, -10, 10, 40, 70];
        angle = rightAngles[idx % rightAngles.length];
    }

    if (showLabels) {
        const line = document.createElement('div');
        line.className = 'generated-marker';
        line.style.position = 'absolute';
        line.style.top = y + 'px';
        line.style.width = offset + 'px';
        line.style.height = '1px';
        line.style.transformOrigin = 'left center';
        line.style.backgroundColor = 'black';
        line.style.left = x + 'px';
        line.style.transform = `rotate(${angle}deg)`;

        container.appendChild(line);
    }

    const label = document.createElement('div');
    if (showLabels) {
        let labelX;
        let labelY;

        label.className = 'generated-marker';
        label.innerText = markerName;
        label.style.position = 'absolute';

        labelX = x + offset * Math.cos(angle * Math.PI / 180);
        labelY = y + offset * Math.sin(angle * Math.PI / 180);
        if (isLeftSide) {
            label.style.transform = 'translate(-100%, -50%)';
        } else {
            label.style.transform = 'translate(0, -50%)';
        }

        label.style.left = labelX + 'px';
        label.style.top = labelY + 'px';
        label.style.fontSize = '12px';
        label.style.fontWeight = 'bold';
        container.appendChild(label);
    }
}

function exportFigure() {

    html2canvas(
        document.getElementById('figure-container')
    ).then(canvas => {

        const link =
            document.createElement('a');

        link.download =
            'marker_set.png';

        link.href =
            canvas.toDataURL('image/png');

        link.click();
    });

}