import { makeVar } from '@apollo/client';
import { safeJsonParse } from './storage';

const initialData = safeJsonParse(localStorage.getItem('selectedData'));
export const selectedDataVar = makeVar(initialData);

window.addEventListener('storage', (event) => {
    if (event.key === 'selectedData') {
        selectedDataVar(safeJsonParse(event.newValue));
    }
});
