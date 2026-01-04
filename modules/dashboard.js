// modules/dashboard.js
import { fetchSampahGeoJSON } from './supabaseClient.js';

export function initDashboard() {
    // Panggil fungsi dari supabaseClient
    fetchSampahGeoJSON()
        .then(geoJSON => {
            if (geoJSON && geoJSON.features) {
                processData(geoJSON.features);
            }
        })
        .catch(err => console.error("Error loading dashboard:", err));
}

function processData(features) {
    if (!features) return;

    let totalVol = 0;
    let byKec = {};
    let byJenis = {};

    features.forEach(f => {
        const p = f.properties;
        const vol = parseFloat(p.Volume) || 0;
        totalVol += vol;
        const kec = p.Kecamatan || 'Lainnya';
        const jenis = p['Jenis Sampah'] || 'Umum';

        byKec[kec] = (byKec[kec] || 0) + vol;
        byJenis[jenis] = (byJenis[jenis] || 0) + 1;
    });

    animateValue("stat-volume", 0, totalVol, 2000);
    animateValue("stat-lokasi", 0, features.length, 2000);
    animateValue("stat-kecamatan", 0, Object.keys(byKec).length, 2000);

    const kecKeys = Object.keys(byKec);
    if(kecKeys.length > 0) {
        const maxKec = kecKeys.reduce((a, b) => byKec[a] > byKec[b] ? a : b);
        document.getElementById('stat-max').innerText = maxKec;
    }

    renderCharts(byKec, byJenis);
}

function renderCharts(byKec, byJenis) {
    if (typeof Chart === 'undefined') return;

    // Reset Canvas jika perlu (untuk mencegah overlap saat hot reload)
    const resetCanvas = (id) => {
        const chartStatus = Chart.getChart(id);
        if (chartStatus != undefined) chartStatus.destroy();
    }

    // Bar Chart
    resetCanvas('barChart');
    const ctxBar = document.getElementById('barChart');
    if (ctxBar) {
        new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: Object.keys(byKec),
                datasets: [{
                    label: 'Volume (m³)',
                    data: Object.values(byKec),
                    backgroundColor: 'rgba(67, 97, 238, 0.6)',
                    borderColor: 'rgba(67, 97, 238, 1)',
                    borderWidth: 1,
                    borderRadius: 8
                }]
            },
            options: { responsive: true, scales: { y: { beginAtZero: true } }, plugins: { legend: { display: false } } }
        });
    }

    // Pie Chart
    resetCanvas('pieChart');
    const ctxPie = document.getElementById('pieChart');
    if (ctxPie) {
        new Chart(ctxPie, {
            type: 'doughnut',
            data: {
                labels: Object.keys(byJenis),
                datasets: [{
                    data: Object.values(byJenis),
                    backgroundColor: ['#4cc9f0', '#f72585', '#7209b7', '#4361ee', '#38ef7d'],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right' } } }
        });
    }
}

function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    if (!obj) return;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start).toFixed(0);
        if (progress < 1) window.requestAnimationFrame(step);
        else if (end % 1 !== 0) obj.innerHTML = end.toFixed(1);
    };
    window.requestAnimationFrame(step);
}