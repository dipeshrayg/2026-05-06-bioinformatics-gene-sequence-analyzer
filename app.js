document.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
    const analyzeButton = document.getElementById('analyze-button');
    const resetButton = document.getElementById('reset-button');
    const geneInput = document.getElementById('gene-input');

    // Event listener for Analyze button
    analyzeButton.addEventListener('click', () => {
        analyzeCurrentSequence();
    });

    // Event listener for input in textarea
    geneInput.addEventListener('input', () => {
        updateVisualization();
    });

    // Event listener for Reset button
    resetButton.addEventListener('click', () => {
        geneInput.value = '';
        document.getElementById('gc-content').textContent = '-';
        document.getElementById('mutations-list').innerHTML = '<li>No data yet.</li>';
        updateChart(''); // Clear the chart
    });

    // Load any previously saved sequences
    loadData();
}

function analyzeCurrentSequence() {
    const sequence = document.getElementById('gene-input').value.trim();
    if (sequence.length === 0) {
        alert('Please enter a valid gene sequence.');
        return;
    }
    if (validateSequence(sequence)) {
        analyzeSequence(sequence);
    } else {
        alert('Invalid gene sequence. Please enter a valid DNA sequence containing only A, T, C, and G.');
    }
}

function validateSequence(sequence) {
    const validChars = /^[ATCG]*$/i;
    return validChars.test(sequence);
}

async function analyzeSequence(sequence) {
    // Perform analysis
    const gcContent = computeGCContent(sequence);
    const mutations = detectMutations(sequence);

    // Update results section
    document.getElementById('gc-content').textContent = `${gcContent}%`;
    const mutationsList = document.getElementById('mutations-list');
    mutationsList.innerHTML = '';

    if (mutations.length > 0) {
        mutations.forEach(mutation => {
            const li = document.createElement('li');
            li.textContent = mutation;
            mutationsList.appendChild(li);
        });
    } else {
        const li = document.createElement('li');
        li.textContent = 'No mutations detected.';
        mutationsList.appendChild(li);
    }

    // Update visualization
    updateChart(sequence);

    // Save the sequence to persistent storage only if it is not empty
    if (sequence.length > 0) {
        await saveData(sequence);
    }
}

async function loadData() {
    // Retrieve saved sequences from IndexedDB
    const sequences = await retrieveSequences();

    if (sequences.length > 0) {
        const lastSequence = sequences[sequences.length - 1];
        if (validateSequence(lastSequence)) {
            document.getElementById('gene-input').value = lastSequence;
            analyzeSequence(lastSequence);
        }
    }
}

async function saveData(sequence) {
    // Store the sequence in IndexedDB
    try {
        await storeSequence(sequence);
    } catch (error) {
        console.error('Error saving sequence:', error);
    }
}

function updateVisualization() {
    const sequence = document.getElementById('gene-input').value.trim();
    if (validateSequence(sequence)) {
        updateChart(sequence);
    }
}