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

    let html = '<label>Model:</label> ';
    html += '<select id="modelSelect">';

    modelNames.forEach(model => {
        html += `<option value="${model}">${model}</option>`;
    });

    html += '</select>';

    document.getElementById('model-selection').innerHTML = html;
}