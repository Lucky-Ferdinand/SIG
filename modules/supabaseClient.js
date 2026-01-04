// modules/supabaseClient.js

// --- KONFIGURASI SUPABASE ---
// Ganti dengan URL dan ANON KEY dari Project Settings > API di Supabase Anda
const SUPABASE_URL = 'https://lloumwlfdnzlxuciexrt.supabase.co'; 
const SUPABASE_KEY = 'sb_publishable_zuqoA-xGq-Rkl-ZV-qRgYA_mX30HyG_';

// Inisialisasi Client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

/**
 * Mengambil data dari tabel "Sampah" dan mengubahnya menjadi GeoJSON
 * yang kompatibel dengan kode map.js dan dashboard.js yang sudah ada.
 */
export async function fetchSampahGeoJSON() {
    console.log("Mengambil data dari Supabase...");

    // 1. Query ke tabel Sampah
    const { data, error } = await supabase
        .from('Sampah')
        .select('*');

    if (error) {
        console.error('Error fetching data Supabase:', error);
        return null;
    }

    if (!data || data.length === 0) {
        console.warn('Data kosong dari Supabase.');
        return { type: "FeatureCollection", features: [] };
    }

    // 2. Mapping Data SQL ke GeoJSON
    const features = data.map(row => {
        // Validasi koordinat (jika null, default ke 0 atau skip)
        const x = row.Titik_Koordinat_X ? parseFloat(row.Titik_Koordinat_X) : 0;
        const y = row.Titik_Koordinat_Y ? parseFloat(row.Titik_Koordinat_Y) : 0;

        return {
            type: "Feature",
            geometry: {
                type: "Point",
                coordinates: [x, y] // [Longitude, Latitude]
            },
            properties: {
                // Kita samakan key properties ini dengan yang dipakai di map.js lama
                id: row.id,
                Kecamatan: row.Kecamatan,
                Jalan: row.Jalan,
                'Jenis Sampah': row.Jenis_Sampah, // Map column 'Jenis_Sampah' ke 'Jenis Sampah'
                Volume: row['Volume/Luas_area'],  // Map column 'Volume/Luas_area' ke 'Volume'
                Kondisi: row['Kondisi_Lingkungan_sekitar(Jarak_Ke_Pemukiman)'],
                Waktu: row.Waktu_Temuan
            }
        };
    });

    console.log(`Berhasil memuat ${features.length} titik sampah.`);

    return {
        type: "FeatureCollection",
        features: features
    };
}