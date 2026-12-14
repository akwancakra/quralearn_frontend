import { makeVar } from '@apollo/client';
import { safeJsonParse } from './storage';

const initialData = safeJsonParse(localStorage.getItem('usrdat'));
export const checkAuthVar = makeVar(initialData);

window.addEventListener('storage', (event) => {
    if (event.key === 'usrdat') {
        checkAuthVar(safeJsonParse(event.newValue));
    }
});
