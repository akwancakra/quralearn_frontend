import { makeVar } from '@apollo/client';

const initialData = localStorage.getItem('theme') || 'light';
export const themeVar = makeVar(initialData);

window.addEventListener('storage', (event) => {
    if (event.key === 'theme') {
        themeVar(event.newValue || 'light');
    }
});
