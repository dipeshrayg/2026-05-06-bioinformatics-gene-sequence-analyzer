/* Utility functions for data handling and processing */

/**
 * Computes the GC content of a DNA sequence.
 * @param {string} sequence - DNA sequence consisting of characters A, T, C, and G.
 * @returns {number} - GC content as a percentage of the total sequence.
 */
function computeGCContent(sequence) {
    const upperSequence = sequence.toUpperCase();
    const gCount = (upperSequence.match(/G/g) || []).length;
    const cCount = (upperSequence.match(/C/g) || []).length;
    const totalLength = upperSequence.length;

    if (totalLength === 0) return 0;

    const gcContent = ((gCount + cCount) / totalLength) * 100;
    return parseFloat(gcContent.toFixed(2));
}

/**
 * Detects mutations in the given DNA sequence compared to a reference sequence.
 * A mutation is considered as a mismatch between the input sequence and the reference.
 * @param {string} sequence - Input DNA sequence to be analyzed.
 * @param {string} reference - Reference DNA sequence for comparison.
 * @returns {string[]} - Array of mutation descriptions (e.g., "Mutation at position 5: A -> T").
 */
function detectMutations(sequence, reference = "ATCGATCGATCG") {
    const mutations = [];
    const upperSequence = sequence.toUpperCase();

    const minLength = Math.min(upperSequence.length, reference.length);

    for (let i = 0; i < minLength; i++) {
        if (upperSequence[i] !== reference[i]) {
            mutations.push(`Mutation at position ${i + 1}: ${reference[i]} -> ${upperSequence[i]}`);
        }
    }

    // If the input sequence is longer than the reference, note additional bases
    if (upperSequence.length > reference.length) {
        mutations.push(`Extra bases detected starting at position ${reference.length + 1}: ${upperSequence.slice(reference.length)}`);
    }

    return mutations;
}

// Export functions
if (typeof module !== 'undefined') {
    module.exports = { computeGCContent, detectMutations };
}