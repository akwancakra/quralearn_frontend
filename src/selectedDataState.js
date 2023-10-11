import { makeVar } from '@apollo/client';

// Inisialisasi nilai awal data surah atau juz
const initialData = JSON.parse(localStorage.getItem('selectedData'));

export const selectedDataVar = makeVar(initialData);

// Mendengarkan perubahan pada localStorage
window.addEventListener('storage', (event) => {
    if (event.key === 'selectedData') {
        const newData = JSON.parse(event.newValue);
        selectedDataVar(newData);
    }
});