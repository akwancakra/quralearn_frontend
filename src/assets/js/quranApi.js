// // quranApi.js
// import axios from 'axios';

// const BASE_URL = 'https://api.quran.gading.dev/surah';

// const fetchData = async (surahId, ayatId) => {
//   let apiUrl = BASE_URL;

//   if (surahId) {
//     apiUrl += `/${surahId}`;
//     if (ayatId) {
//       apiUrl += `/${ayatId}`;
//     }
//   }

//   try {
//     const response = await axios.get(apiUrl);
//     return response.data;
//   } catch (error) {
//     console.log(error);
//     throw new Error(`Terjadi kesalahan: ${error.message}`);
//   }
// };

// export { fetchData };

// quranApi.js
import axios from 'axios';
import { apiQuranAPi } from '../../env';

const BASE_URL = `${apiQuranAPi}/surah`;

const fetchData = async (surahId, ayatId) => {
  let apiUrl = BASE_URL;

  if (surahId) {
    apiUrl += `/${surahId}`;
    if (ayatId) {
      apiUrl += `/${ayatId}`;
    }
  }

  const MAX_RETRIES = 3; // Jumlah maksimal percobaan refetch
  let retries = 0;

  while (retries < MAX_RETRIES) {
    try {
      const response = await axios.get(apiUrl);
      return response.data;
    } catch (error) {
      console.log(`Percobaan ke-${retries + 1} gagal: ${error}`);
      retries++;

      if (retries < MAX_RETRIES) {
        console.log(`Mencoba lagi dalam 1 detik...`);
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Tunggu 1 detik sebelum refetch
      }
    }
  }

  throw new Error(`Gagal mendapatkan data setelah ${MAX_RETRIES} percobaan`);
};

export { fetchData };
