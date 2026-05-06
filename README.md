# Gene Sequence Analyzer

## Overview
The Gene Sequence Analyzer is a web-based application designed to help users analyze and visualize DNA sequences interactively. It provides real-time feedback as users input gene sequences, computes important genetic metrics, and visualizes the information dynamically. This project is perfect for bioinformatics enthusiasts, students, and researchers who want to perform basic genetic computations and visualize the data.

## Features
- **Real-time Analysis:** As users input a DNA sequence, the application computes metrics and updates the visualization instantly.
- **GC Content Calculation:** Displays the percentage of guanine (G) and cytosine (C) in the input sequence.
- **Mutation Detection:** Identifies mismatches compared to a reference sequence, highlighting potential mutations.
- **Interactive Visualization:** A bar chart represents nucleotide composition (A, T, C, G) for the input sequence.
- **Data Persistence:** Saves input sequences to the browser's storage (IndexedDB) for later retrieval.
- **Responsive Design:** Works seamlessly on desktop and mobile devices.

## How It Works
1. **Input Gene Sequence:** Users can type or paste a DNA sequence (composed of the characters A, T, C, G) into the input field.
2. **Analyze the Sequence:** Upon pressing the "Analyze Sequence" button, the application validates the input and computes the following:
   - GC Content: A percentage of G and C nucleotides in the sequence.
   - Mutations: Differences between the input sequence and a predefined reference sequence.
3. **View Results:** Analysis results are displayed in the results section.
4. **Visualize Data:** A bar chart dynamically updates to show the nucleotide frequencies in the sequence.
5. **Save and Retrieve Data:** Input sequences are stored in the browser using IndexedDB, allowing users to reload their past work.

## Controls
- **Input Field:** Enter a DNA sequence containing only the characters A, T, C, and G. Invalid characters will trigger a warning.
- **Analyze Sequence Button:** Triggers the analysis and visualization updates.
- **Results Section:** Displays computed GC content and any detected mutations, alongside a list of differences from the reference sequence.
- **Interactive Chart:** Graphical representation of nucleotide composition, which updates based on the input sequence.

## Technical Notes
- **Core Technologies:**
  - HTML5, CSS3, and JavaScript.
  - Chart.js for dynamic charting.
  - IndexedDB for persistent data storage within the browser.
- **Key Algorithms:**
  - Mutation detection algorithm analyzes potential differences between the input sequence and a predefined reference sequence.
  - GC content calculator determines the percentage of guanine and cytosine nucleotides in the DNA.
- **Responsive Design:** The layout adapts to different screen sizes, ensuring usability on both desktop and mobile devices.
- **External Libraries:**
  - [Chart.js v3.5.1](https://cdn.jsdelivr.net/npm/chart.js@3.5.1/dist/chart.min.js) for chart visualization.
  - [Font Awesome v5.15.4](https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@5.15.4/css/all.min.css) for icons.

## Safety Statement
This application is designed for educational and informational purposes only. All data is processed locally in the user's browser for privacy and security. No sensitive or personal data is collected, transmitted, or stored on external servers. Uploaded sequences are saved locally in IndexedDB, which can be cleared by the user via their browser settings.

## Installation and Usage
1. Clone or download this repository to your local machine.
2. Open `index.html` in a web browser to access the application.
3. Start analyzing and visualizing DNA sequences by following the controls described above.

Alternatively, you can access the application online using GitHub Pages or any static file server.

## File Structure
Below is an overview of the project's file structure:

```
bioinformatics-gene-sequence-analyzer/
│
├── index.html        # Main HTML file for the app's layout
├── style.css         # CSS file for styling
├── app.js            # Contains core logic for analysis and user interactions
├── visualization.js  # Handles Chart.js integration for data visualization
├── utils.js          # Utility functions for DNA sequence analysis
├── data.js           # Data management module using IndexedDB
├── README.md         # Project documentation (this file)
```

## License
This project is licensed under the MIT License.

---

Thank you for using the Gene Sequence Analyzer! If you encounter any issues or have suggestions for improvements, feel free to open an issue or submit a pull request.