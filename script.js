const infoPenulis = document.getElementById('infoPenulis');
const laporanContent = document.getElementById('laporanContent');

infoPenulis.addEventListener('click', function() {
    const konfirmasi = confirm('Apakah Anda ingin menyembunyikan konten laporan?');
    
    if (konfirmasi) {
        laporanContent.style.display = 'none';
    }
});

const toggleModeBtn = document.getElementById('toggleModeBtn');

toggleModeBtn.addEventListener('click', function() {
    document.body.classList.toggle('mode-berantakan');
    
    if (document.body.classList.contains('mode-berantakan')) {
        toggleModeBtn.textContent = 'Kembali Rapi';
    } else {
        toggleModeBtn.textContent = 'Ganti Mode';
    }
});