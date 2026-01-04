import { fetchSampahGeoJSON } from './supabaseClient.js';

export async function initMap() {
    // Cek library OpenLayers
    if (typeof ol === 'undefined') {
        console.error("OpenLayers library not found!");
        return;
    }

    // --- 1. SETUP POPUP OVERLAY ---
    const container = document.getElementById('popup');
    const content = document.getElementById('popup-content');
    const closer = document.getElementById('popup-closer');

    const overlay = new ol.Overlay({
        element: container,
        autoPan: {
            animation: {
                duration: 250
            },
        },
        // PERBAIKAN POSISI:
        // Agar popup muncul tepat DI ATAS titik (tidak menutupi titiknya)
        positioning: 'bottom-center',
        stopEvent: false,
        offset: [0, -15] 
    });

    // Fungsi tutup popup
    closer.onclick = () => {
        overlay.setPosition(undefined);
        closer.blur();
        return false;
    };

    // --- 2. DATA SOURCES ---
    
    // Polygon Riau (Lokal)
    const riauSource = new ol.source.Vector({
        format: new ol.format.GeoJSON(),
        url: 'data/polygon_riau.json' 
    });

    // Sampah Source (Nanti diisi dari Supabase)
    const sampahSource = new ol.source.Vector({
        features: [] 
    });

    // --- FETCH DATA SUPABASE ---
    try {
        const geoJSON = await fetchSampahGeoJSON();
        
        if (geoJSON && geoJSON.features) {
            const features = new ol.format.GeoJSON().readFeatures(geoJSON, {
                dataProjection: 'EPSG:4326',
                featureProjection: 'EPSG:3857'
            });
            sampahSource.addFeatures(features);
        }
    } catch (err) {
        console.error("Gagal load data peta:", err);
    }

    // --- 3. STYLING (GLOW EFFECT) ---
    const stylePoly = new ol.style.Style({
        stroke: new ol.style.Stroke({ color: '#4361ee', width: 2 }),
        fill: new ol.style.Fill({ color: 'rgba(67, 97, 238, 0.05)' }),
    });

    const stylePoint = (feature) => {
        const vol = feature.get('Volume') || 0;
        
        let color = [56, 239, 125, 1]; // Hijau
        let glowColor = [56, 239, 125, 0.4];
        let radius = 6;

        if (vol > 2) { 
            color = [246, 211, 101, 1]; // Kuning
            glowColor = [246, 211, 101, 0.4];
            radius = 8; 
        } 
        if (vol > 5) { 
            color = [255, 154, 158, 1]; // Merah
            glowColor = [255, 154, 158, 0.4];
            radius = 10; 
        }

        return [
            new ol.style.Style({
                image: new ol.style.Circle({
                    radius: radius + 5,
                    fill: new ol.style.Fill({ color: glowColor })
                })
            }),
            new ol.style.Style({
                image: new ol.style.Circle({
                    radius: radius,
                    fill: new ol.style.Fill({ color: color }),
                    stroke: new ol.style.Stroke({ color: '#ffffff', width: 2 }),
                })
            })
        ];
    };

    // --- 4. LAYERS ---
    const riauLayer = new ol.layer.Vector({ source: riauSource, style: stylePoly, visible: true });
    const sampahLayer = new ol.layer.Vector({ source: sampahSource, style: stylePoint, visible: true });
    const heatmapLayer = new ol.layer.Heatmap({
        source: sampahSource,
        blur: 20,
        radius: 15,
        weight: (feature) => {
            const vol = feature.get('Volume') || 0;
            return Math.min(vol / 10, 1);
        },
        visible: false 
    });

    // --- 5. MAP INITIALIZATION ---
    const view = new ol.View({
        center: ol.proj.fromLonLat([101.4478, 0.5071]),
        zoom: 8 
    });

    const map = new ol.Map({
        target: 'map',
        layers: [
            new ol.layer.Tile({ source: new ol.source.OSM() }),
            riauLayer,
            heatmapLayer,
            sampahLayer
        ],
        view: view,
        overlays: [overlay]
    });

    setTimeout(() => {
        view.animate({ zoom: 12, duration: 2000, easing: ol.easing.easeOut });
    }, 800);

    // --- 6. INTERAKSI (CLICK POPUP - REVISI DESAIN) ---
    map.on('singleclick', function (evt) {
        const feature = map.forEachFeatureAtPixel(evt.pixel, (feat) => feat);

        if (feature && feature.get('Volume') !== undefined) {
            const props = feature.getProperties();
            const coords = feature.getGeometry().getCoordinates();
            
            // Logika Warna Badge Berdasarkan Volume
            let badgeClass = 'bg-success';
            let statusText = 'Aman';
            if(props.Volume > 2) { badgeClass = 'bg-warning text-dark'; statusText = 'Waspada'; }
            if(props.Volume > 5) { badgeClass = 'bg-danger'; statusText = 'Kritis'; }

            // PERBAIKAN DESAIN HTML POPUP
            content.innerHTML = `
                <div style="min-width: 220px;">
                    <div class="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                        <h6 class="fw-bold text-primary m-0 d-flex align-items-center">
                             <i class="fa-solid fa-map-pin me-2"></i> ${props.Kecamatan || 'Area'}
                        </h6>
                        <span class="badge ${badgeClass} rounded-pill" style="font-size: 0.7rem;">${statusText}</span>
                    </div>

                    <div class="row g-2 mb-2">
                        <div class="col-12">
                            <div class="bg-light p-2 rounded-3 border border-light-subtle">
                                <small class="text-muted d-block text-uppercase fw-bold" style="font-size: 0.65rem;">Lokasi / Jalan</small>
                                <div class="fw-semibold text-dark text-truncate" style="max-width: 200px;" title="${props.Jalan}">${props.Jalan || '-'}</div>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="bg-light p-2 rounded-3 border border-light-subtle h-100">
                                <small class="text-muted d-block text-uppercase fw-bold" style="font-size: 0.65rem;">Jenis</small>
                                <span class="fw-bold text-secondary" style="font-size: 0.85rem;">${props['Jenis Sampah']}</span>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="bg-light p-2 rounded-3 border border-light-subtle h-100">
                                <small class="text-muted d-block text-uppercase fw-bold" style="font-size: 0.65rem;">Volume</small>
                                <span class="fw-black text-primary" style="font-size: 0.9rem;">${props.Volume} m³</span>
                            </div>
                        </div>
                    </div>

                    <div class="d-flex align-items-start gap-2 mt-2 pt-2 border-top border-light-subtle">
                        <i class="fa-solid fa-circle-info text-muted mt-1" style="font-size: 0.8rem;"></i>
                        <small class="text-muted lh-sm" style="font-size: 0.75rem;">
                            Lingkungan: <span class="text-dark">${props.Kondisi || 'Tidak ada data'}</span>
                        </small>
                    </div>
                </div>
            `;
            
            overlay.setPosition(coords);
            
            // Auto center dengan sedikit offset ke atas agar popup terlihat full
            view.animate({
                center: coords,
                duration: 500
            });

        } else {
            overlay.setPosition(undefined);
            closer.blur();
        }
    });

    map.on('pointermove', function (evt) {
        if (evt.dragging) return;
        const pixel = map.getEventPixel(evt.originalEvent);
        const hit = map.hasFeatureAtPixel(pixel);
        map.getTargetElement().style.cursor = hit ? 'pointer' : '';
    });

    // --- 7. CONTROLS ---
    const togglePoly = document.getElementById('toggle-polygon');
    if (togglePoly) togglePoly.addEventListener('change', (e) => riauLayer.setVisible(e.target.checked));

    const togglePoint = document.getElementById('toggle-point');
    if (togglePoint) togglePoint.addEventListener('change', (e) => sampahLayer.setVisible(e.target.checked));

    const toggleHeat = document.getElementById('toggle-heatmap');
    if (toggleHeat) {
        toggleHeat.addEventListener('change', (e) => {
            heatmapLayer.setVisible(e.target.checked);
            if(e.target.checked) {
                sampahLayer.setVisible(false);
                if(togglePoint) togglePoint.checked = false;
            } else {
                sampahLayer.setVisible(true);
                if(togglePoint) togglePoint.checked = true;
            }
        });
    }
}