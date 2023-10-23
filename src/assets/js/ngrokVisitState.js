import { makeVar } from '@apollo/client';

// Inisialisasi nilai awal isLoggedIn
let initialData = JSON.parse(localStorage.getItem('ngrokVisit'));
if (!initialData) {
    initialData = {
        visited: false,
        url: null,
    };
}
export const ngrokVisitVar = makeVar(initialData);

// Mendengarkan perubahan pada localStorage
window.addEventListener('storage', (event) => {
    if (event.key === 'ngrokVisit') {
        const newData = JSON.parse(event.newValue);
        ngrokVisitVar(newData);
    }
});