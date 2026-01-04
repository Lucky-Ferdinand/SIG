// modules/education.js

function renderEducationHTML() {
    return `
    <div id="education-panel" class="sidebar-panel">
        <div class="sidebar-header">
            <h5 class="m-0 fw-bold"><i class="fa-solid fa-graduation-cap me-2"></i> Pusat Edukasi</h5>
            <button id="close-education" class="btn btn-sm text-white"><i class="fa-solid fa-xmark fa-lg"></i></button>
        </div>
        
        <div class="sidebar-content">
            <div class="accordion accordion-flush" id="accordionEdu">
                
                <div class="accordion-item bg-transparent mb-2 border-0">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#c1">
                            <i class="fa-solid fa-earth-asia me-2 text-primary"></i> 1. Pengantar Sampah
                        </button>
                    </h2>
                    <div id="c1" class="accordion-collapse collapse" data-bs-parent="#accordionEdu">
                        <div class="accordion-body bg-white rounded-3 mt-1 small shadow-sm">
                            <h6 class="fw-bold">Apa itu Sampah?</h6>
                            <p class="text-muted">Sampah adalah material sisa yang tidak lagi digunakan setelah aktivitas konsumsi maupun produksi. Sampah dapat berupa benda padat, cair, atau gas yang keberadaannya dianggap mengganggu jika tidak dikelola.</p>
                            <h6 class="fw-bold mt-2">Dampak Buruk:</h6>
                            <ul class="text-muted ps-3 mb-0">
                                <li><strong>Lingkungan:</strong> Banjir, pencemaran air/tanah.</li>
                                <li><strong>Kesehatan:</strong> Sarang nyamuk (DBD), diare.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="accordion-item bg-transparent mb-2 border-0">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#c2">
                             <i class="fa-solid fa-trash-can me-2 text-danger"></i> 2. Jenis-Jenis Sampah
                        </button>
                    </h2>
                    <div id="c2" class="accordion-collapse collapse" data-bs-parent="#accordionEdu">
                        <div class="accordion-body bg-white rounded-3 mt-1 small shadow-sm">
                            <div class="mb-2"><strong class="text-success">1. Organik:</strong> Sisa makanan, daun kering. Bisa jadi kompos.</div>
                            <div class="mb-2"><strong class="text-primary">2. Anorganik:</strong> Plastik, botol, kertas. Bisa didaur ulang.</div>
                            <div class="mb-2"><strong class="text-danger">3. B3:</strong> Baterai, obat, limbah elektronik. Berbahaya.</div>
                            <div><strong class="text-secondary">4. Residu:</strong> Pembalut, popok, puntung rokok. Harus ke TPA.</div>
                        </div>
                    </div>
                </div>

                <div class="accordion-item bg-transparent mb-2 border-0">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#c3">
                             <i class="fa-solid fa-recycle me-2 text-success"></i> 3. Konsep 3R
                        </button>
                    </h2>
                    <div id="c3" class="accordion-collapse collapse" data-bs-parent="#accordionEdu">
                        <div class="accordion-body bg-white rounded-3 mt-1 small shadow-sm">
                            <ul class="list-unstyled mb-0">
                                <li class="mb-2"><span class="badge bg-success mb-1">Reduce</span> Kurangi sampah (bawa botol sendiri).</li>
                                <li class="mb-2"><span class="badge bg-warning mb-1">Reuse</span> Gunakan kembali (kaleng bekas untuk pot).</li>
                                <li><span class="badge bg-primary mb-1">Recycle</span> Daur ulang (kompos, bijih plastik).</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="accordion-item bg-transparent mb-2 border-0">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#c4">
                             <i class="fa-solid fa-piggy-bank me-2 text-warning"></i> 4. Bank Sampah
                        </button>
                    </h2>
                    <div id="c4" class="accordion-collapse collapse" data-bs-parent="#accordionEdu">
                        <div class="accordion-body bg-white rounded-3 mt-1 small shadow-sm">
                            <p class="text-muted">Tempat pemilahan sampah yang memiliki nilai ekonomi. Warga membawa sampah terpilah, ditimbang, dan uangnya dicatat di buku tabungan.</p>
                        </div>
                    </div>
                </div>

                <div class="accordion-item bg-transparent mb-2 border-0">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#c5">
                             <i class="fa-solid fa-dumpster me-2 text-dark"></i> 5. TPA (Tempat Akhir)
                        </button>
                    </h2>
                    <div id="c5" class="accordion-collapse collapse" data-bs-parent="#accordionEdu">
                        <div class="accordion-body bg-white rounded-3 mt-1 small shadow-sm">
                            <strong class="d-block text-danger">Open Dumping:</strong>
                            <p class="text-muted mb-2 small">Sampah dibuang terbuka. Bau & rawan penyakit.</p>
                            <strong class="d-block text-success">Sanitary Landfill:</strong>
                            <p class="text-muted mb-0 small">Sampah dipadatkan dan ditutup tanah. Dilengkapi pipa gas & air lindi.</p>
                        </div>
                    </div>
                </div>

                <div class="accordion-item bg-transparent mb-2 border-0">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#cQA">
                             <i class="fa-solid fa-circle-question me-2 text-info"></i> Tanya Jawab (Q&A)
                        </button>
                    </h2>
                    <div id="cQA" class="accordion-collapse collapse" data-bs-parent="#accordionEdu">
                        <div class="accordion-body bg-white rounded-3 mt-1 small shadow-sm">
                            <div class="mb-3">
                                <h6 class="fw-bold mb-1">1. Kenapa harus pilah sampah?</h6>
                                <p class="text-muted m-0">Agar sampah berguna tidak tercampur kotoran & mengurangi beban TPA.</p>
                            </div>
                            <div class="mb-3">
                                <h6 class="fw-bold mb-1">2. Beda Organik & Anorganik?</h6>
                                <p class="text-muted m-0">Organik mudah busuk (alami), Anorganik sulit terurai (plastik/buatan).</p>
                            </div>
                            <div class="mb-3">
                                <h6 class="fw-bold mb-1">3. Buang baterai kemana?</h6>
                                <p class="text-muted m-0">Pisahkan! Serahkan ke pengelola B3 / dropbox e-waste.</p>
                            </div>
                            <div class="mb-3">
                                <h6 class="fw-bold mb-1">4. Berapa lama plastik terurai?</h6>
                                <p class="text-muted m-0">50 - 400 tahun. Styrofoam hampir tidak bisa terurai.</p>
                            </div>
                            <div class="mb-3">
                                <h6 class="fw-bold mb-1">5. Apa itu Air Lindi?</h6>
                                <p class="text-muted m-0">Cairan beracun dari tumpukan sampah basah.</p>
                            </div>
                            <div class="mb-3">
                                <h6 class="fw-bold mb-1">6. Boleh bakar sampah?</h6>
                                <p class="text-muted m-0"><strong>Dilarang!</strong> Asapnya mengandung racun dioksin pemicu kanker.</p>
                            </div>
                            <div class="mb-3">
                                <h6 class="fw-bold mb-1">7. Apa itu Eco-Enzyme?</h6>
                                <p class="text-muted m-0">Cairan fermentasi kulit buah untuk pembersih & pupuk.</p>
                            </div>
                            <div class="mb-3">
                                <h6 class="fw-bold mb-1">8. Cara atasi bau sampah?</h6>
                                <p class="text-muted m-0">Tiriskan airnya, tabur baking soda, buang rutin.</p>
                            </div>
                            <div class="mb-3">
                                <h6 class="fw-bold mb-1">9. Semua plastik bisa didaur ulang?</h6>
                                <p class="text-muted m-0">Tidak. Sachet/bungkus kopi (multilayer) sulit didaur ulang.</p>
                            </div>
                            <div class="mb-0">
                                <h6 class="fw-bold mb-1">10. Buang popok bayi?</h6>
                                <p class="text-muted m-0">Itu residu. Bungkus rapat, buang ke tong sampah akhir.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            
            <div class="alert alert-success mt-4 border-0 shadow-sm" style="background: #d1fae5; color: #065f46;">
                <i class="fa-solid fa-lightbulb me-2"></i> <strong>Tips:</strong>
                <br>Kurangi plastik dengan membawa Tas Belanja sendiri!
            </div>
        </div>
    </div>
    `;
}

export function initEducation() {
    const container = document.getElementById('education-container');
    if (container) container.innerHTML = renderEducationHTML();
}