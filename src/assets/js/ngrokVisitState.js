import { makeVar } from '@apollo/client';
import { safeJsonParse } from './storage';

const DEFAULT_NGROK_VISIT = { visited: false, url: null };

const initialData = safeJsonParse(localStorage.getItem('ngrokVisit'), DEFAULT_NGROK_VISIT);
export const ngrokVisitVar = makeVar(initialData);

window.addEventListener('storage', (event) => {
    if (event.key === 'ngrokVisit') {
        ngrokVisitVar(safeJsonParse(event.newValue, DEFAULT_NGROK_VISIT));
    }
});
