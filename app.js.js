// Peptide dose data
const peptideDoses = {
    'Tirzepatide': [2.5, 5, 7.5, 10, 12.5, 15],
    'Semaglutide': [0.25, 0.5, 1, 1.7, 2.4],
    'Retatrutide': [4, 6, 8, 10, 12],
    'HGH': [1, 2, 3, 4, 5, 6],
    'BPC-157': [0.25, 0.5, 0.75, 1],
    'TB-500': [2, 2.5, 3, 4, 5],
    'GHK-Cu': [1, 1.5, 2, 2.5, 3],
    'MT2': [0.25, 0.5, 0.75, 1],
    'MT1': [0.5, 0.75, 1],
    'PT-141': [0.5, 1, 1.5, 2],
    'DSIP': [0.1, 0.2, 0.3],
    'Glow': [50, 100, 150, 200, 250],
    'Ipamorelin': [0.2, 0.25, 0.3],
    'CJC-1295': [1, 1.5, 2],
    'Sermorelin': [0.2, 0.3, 0.4, 0.5],
    'Tesamorelin': [2],
    'AOD-9604': [0.3],
    'MOTS-c': [5, 7.5, 10],
    'Epitalon': [5, 7.5, 10],
    'Thymosin Alpha-1': [1.6, 2, 2.5, 3],
    'Selank': [0.25, 0.5],
    'Semax': [0.3, 0.4, 0.5, 0.6],
    'Glutathione': [200, 400, 600],
    'NAD+': [50, 100, 150, 200, 250]
};

const peptideUnits = {
    'HGH': 'IU'
};

// Tab switching
function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// Update dose options based on selected peptide
function updateDoseOptions() {
    const peptideSelect = document.getElementById('dosingPeptideName');
    const doseSelect = document.getElementById('desiredDose');
    const customInput = document.getElementById('customDoseInput');
    const selectedPeptide = peptideSelect.value;

    doseSelect.innerHTML = '<option value="">Select dose...</option>';
    customInput.style.display = 'none';
    customInput.value = '';

    if (selectedPeptide && peptideDoses[selectedPeptide]) {
        const doses = peptideDoses[selectedPeptide];
        const unit = peptideUnits[selectedPeptide] || 'mg';

        doses.forEach(dose => {
            const option = document.createElement('option');
            option.value = dose;
            option.textContent = `${dose} ${unit}`;
            doseSelect.appendChild(option);
        });

        const customOption = document.createElement('option');
        customOption.value = 'custom';
        customOption.textContent = 'Custom dose...';
        doseSelect.appendChild(customOption);

        customInput.placeholder = `Or enter custom dose (${unit})...`;
    }
}

// Handle dose selection
function handleDoseSelection() {
    const doseSelect = document.getElementById('desiredDose');
    const customInput = document.getElementById('customDoseInput');

    if (doseSelect.value === 'custom') {
        customInput.style.display = 'block';
        customInput.focus();
    } else {
        customInput.style.display = 'none';
        customInput.value = '';
    }
}

// Calculate reconstitution
function calculateReconstitution() {
    const vialSize = parseFloat(document.getElementById('vialSize').value);
    const bacWater = parseFloat(document.getElementById('bacWater').value);
    const peptideName = document.getElementById('peptideName').value;

    if (!vialSize || !bacWater) {
        alert('Please enter vial size and bacteriostatic water volume');
        return;
    }

    const concentration = vialSize / bacWater;
    const dose01ml = concentration * 0.1;
    const dose05ml = concentration * 0.5;
    const dose1ml = concentration * 1.0;

    document.getElementById('reconResults').innerHTML = `
        <div class="results">
            <h3>Results for ${peptideName || 'Peptide'}</h3>
            <div class="result-grid">
                <div class="result-item" style="background: linear-gradient(135deg, #38B2AC 0%, #2C7A7B 100%); color: white; grid-column: span 2;">
                    <div class="result-label" style="color: rgba(255,255,255,0.9);">Final Concentration</div>
                    <div class="result-value" style="color: white; font-size: 2rem;">${concentration.toFixed(2)}<span class="result-unit">mg/mL</span></div>
                </div>
                <div class="result-item">
                    <div class="result-label">Dose per 0.1mL</div>
                    <div class="result-value">${dose01ml.toFixed(3)}<span class="result-unit">mg</span></div>
                </div>
                <div class="result-item">
                    <div class="result-label">Dose per 0.5mL</div>
                    <div class="result-value">${dose05ml.toFixed(2)}<span class="result-unit">mg</span></div>
                </div>
                <div class="result-item">
                    <div class="result-label">Dose per 1.0mL</div>
                    <div class="result-value">${dose1ml.toFixed(2)}<span class="result-unit">mg</span></div>
                </div>
            </div>
        </div>
    `;
}

// Calculate dosing
function calculateDosing() {
    const concentration = parseFloat(document.getElementById('concentration').value);
    const doseSelect = document.getElementById('desiredDose');
    const customInput = document.getElementById('customDoseInput');
    const frequency = parseFloat(document.getElementById('frequency').value);
    const peptideName = document.getElementById('dosingPeptideName').value;
    const unit = peptideUnits[peptideName] || 'mg';

    let desiredDose = null;

    if (customInput.value && customInput.style.display !== 'none') {
        desiredDose = parseFloat(customInput.value);
    } else if (doseSelect.value && doseSelect.value !== 'custom') {
        desiredDose = parseFloat(doseSelect.value);
    }

    if (!concentration || !desiredDose || !frequency) {
        alert('Please fill in all fields');
        return;
    }

    const volumeToInject = desiredDose / concentration;
    const weeklyTotal = desiredDose * frequency;
    const units = volumeToInject * 100;
    const liquidWidth = Math.min((260 * volumeToInject), 260);

    document.getElementById('dosingResults').innerHTML = `
        <div class="results">
            <h3>${peptideName || 'Peptide'} Dosing Results</h3>
            <div class="result-grid" style="grid-template-columns: repeat(2, 1fr);">
                <div class="result-item">
                    <div class="result-label">Volume to Inject</div>
                    <div class="result-value">${volumeToInject.toFixed(3)}<span class="result-unit">mL</span></div>
                    <div style="font-size: 0.875rem; color: var(--text-mid); margin-top: 0.25rem;">${units.toFixed(0)} units</div>
                </div>
                <div class="result-item">
                    <div class="result-label">Weekly Total</div>
                    <div class="result-value">${weeklyTotal.toFixed(2)}<span class="result-unit">${unit}</span></div>
                    <div style="font-size: 0.875rem; color: var(--text-mid); margin-top: 0.25rem;">${frequency}x per week</div>
                </div>
            </div>

            <div class="syringe-container">
                <div class="syringe-title">💉 Fill to ${volumeToInject.toFixed(3)} mL (${units.toFixed(0)} units)</div>
                <div class="syringe">
                    <div class="syringe-body"></div>
                    <div class="syringe-liquid" style="width: ${liquidWidth}px;"></div>
                    <div class="syringe-markings">
                        <div class="marking">0</div>
                        <div class="marking">0.5</div>
                        <div class="marking">1.0</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Register service worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => console.log('ServiceWorker registered'))
            .catch(err => console.log('ServiceWorker registration failed'));
    });
}