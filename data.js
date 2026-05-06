/**
 * Data management module for handling gene sequences using IndexedDB.
 */

const DB_NAME = 'GeneSequenceDB';
const DB_VERSION = 1;
const STORE_NAME = 'sequences';

/**
 * Opens a connection to the IndexedDB database.
 * @returns {Promise<IDBDatabase>} A promise that resolves to the database connection.
 */
function openDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { autoIncrement: true });
            }
        };

        request.onsuccess = (event) => {
            resolve(event.target.result);
        };

        request.onerror = (event) => {
            reject(`Database error: ${event.target.errorCode}`);
        };
    });
}

/**
 * Stores a gene sequence in the database.
 * @param {string} sequence - The gene sequence to be stored.
 * @returns {Promise<void>} A promise that resolves once the data is stored.
 */
async function storeSequence(sequence) {
    if (!sequence) {
        throw new Error('Cannot store an empty sequence.');
    }

    const db = await openDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readwrite');
        const store = transaction.objectStore(STORE_NAME);

        const request = store.add(sequence);

        request.onsuccess = () => {
            resolve();
        };

        request.onerror = (event) => {
            reject(`Failed to store sequence: ${event.target.errorCode}`);
        };
    });
}

/**
 * Retrieves all stored gene sequences from the database.
 * @returns {Promise<string[]>} A promise that resolves to an array of stored sequences.
 */
async function retrieveSequences() {
    const db = await openDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readonly');
        const store = transaction.objectStore(STORE_NAME);

        const request = store.getAll();

        request.onsuccess = (event) => {
            resolve(event.target.result || []);
        };

        request.onerror = (event) => {
            reject(`Failed to retrieve sequences: ${event.target.errorCode}`);
        };
    });
}

// Export functions for external use
if (typeof module !== 'undefined') {
    module.exports = { storeSequence, retrieveSequences };
}