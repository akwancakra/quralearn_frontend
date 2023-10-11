
import { makeVar } from '@apollo/client';

// Inisialisasi nilai awal isLoggedIn
const initialData = JSON.parse(localStorage.getItem('usrdat'));
// console.log("Initial Data:", initialData);
export const checkAuthVar = makeVar(initialData);

// Mendengarkan perubahan pada localStorage
window.addEventListener('storage', (event) => {
    if (event.key === 'usrdat') {
        const newData = JSON.parse(event.newValue);
        checkAuthVar(newData);
    }
});
