let chart;

function createChart(canvasElement, sequence) {
    const data = generateDataForChart(sequence);

    chart = new Chart(canvasElement, {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Nucleotide Frequencies',
                data: data.values,
                backgroundColor: ['#2a9d8f', '#e63946', '#ffb703', '#1d3557'],
                borderColor: ['#1a6f5c', '#a0222f', '#b98302', '#112b3c'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Nucleotide Composition'
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Nucleotide'
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Frequency'
                    }
                }
            },
            animation: {
                duration: 500,
                easing: 'easeInOutQuad'
            }
        }
    });
}

function updateChart(sequence) {
    if (!chart) {
        const canvas = document.getElementById('visualization-canvas');
        if (canvas) {
            createChart(canvas, sequence);
        }
        return;
    }

    const data = generateDataForChart(sequence);

    chart.data.labels = data.labels;
    chart.data.datasets[0].data = data.values;
    chart.update();
}

function generateDataForChart(sequence) {
    const nucleotideCounts = { A: 0, T: 0, C: 0, G: 0 };

    if (!sequence) {
        return { labels: Object.keys(nucleotideCounts), values: Object.values(nucleotideCounts) };
    }

    for (const nucleotide of sequence.toUpperCase()) {
        if (nucleotideCounts.hasOwnProperty(nucleotide)) {
            nucleotideCounts[nucleotide]++;
        }
    }

    return {
        labels: Object.keys(nucleotideCounts),
        values: Object.values(nucleotideCounts)
    };
}