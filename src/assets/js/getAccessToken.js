import axios from 'axios';
import { apiBackendUrl } from '../../env';
import { checkAuthVar } from './authState';

// Fungsi untuk mendapatkan access token
const getAccessToken = async  () =>{
    const data = JSON.parse(localStorage.getItem("usrdat"))

    try {
        const response = await axios.post(`${apiBackendUrl}/api/v1/auth/refresh-token`,{refresh_token: data?.refresh_token});
        
        console.log(response);
        const newAccessToken = response.data.data.access_token;
        const expired_at = response.data.data.expired_at;
        
        // Simpan data yang diperbarui dalam localStorage
        localStorage.setItem('usrdat', JSON.stringify({ ...data, access_token: newAccessToken, expired_at }));

        // Update checkAuthVar dengan data yang diperbarui
        checkAuthVar({ ...data, access_token: newAccessToken, expired_at });

        return newAccessToken;
    } catch (error) {
        // Handle error jika terjadi masalah dalam permintaan token
        console.error('Gagal mendapatkan access token:', error);
        throw error; // Anda dapat menangani error sesuai kebutuhan aplikasi Anda
    }
}

export { getAccessToken };
