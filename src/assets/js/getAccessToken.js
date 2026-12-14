import axios from 'axios';
import { apiBackendUrl } from '../../env';
import { checkAuthVar } from './authState';
import { safeJsonParse } from './storage';

/**
 * Refresh the user's access token using the stored refresh token.
 */
const getAccessToken = async () => {
    const data = safeJsonParse(localStorage.getItem('usrdat'));
    if (!data?.refresh_token) {
        throw new Error('Refresh token tidak tersedia');
    }

    try {
        const response = await axios.post(`${apiBackendUrl}/api/v1/auth/refresh-token`, {
            refresh_token: data.refresh_token,
        });

        const newAccessToken = response.data.data.access_token;
        const expired_at = response.data.data.expired_at;
        const updatedUser = { ...data, access_token: newAccessToken, expired_at };

        localStorage.setItem('usrdat', JSON.stringify(updatedUser));
        checkAuthVar(updatedUser);

        return newAccessToken;
    } catch (error) {
        console.error('Gagal mendapatkan access token:', error);
        throw error;
    }
};

export { getAccessToken };
