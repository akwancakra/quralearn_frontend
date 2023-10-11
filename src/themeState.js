import { makeVar } from '@apollo/client';

// Inisialisasi nilai awal isLoggedIn
let initialData = localStorage.getItem('theme');
if (!initialData) {
    initialData = 'light';
}
export const themeVar = makeVar(initialData);

// Mendengarkan perubahan pada localStorage
window.addEventListener('storage', (event) => {
    if (event.key === 'theme') {
        const newData = JSON.parse(event.newValue);
        themeVar(newData);
    }
});