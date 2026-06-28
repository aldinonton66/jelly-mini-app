let tg = window.Telegram.WebApp;
tg.expand();
tg.ready();

const form = document.getElementById('settings-form');
const btnSave = document.getElementById('btn-save');
const toast = document.getElementById('toast');

function showToast(message, type) {
    toast.textContent = message;
    toast.className = 'toast ' + type;
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 2500);
}

form.addEventListener('submit', function (e) {
    e.preventDefault();
    btnSave.disabled = true;
    btnSave.textContent = 'Menyimpan...';

    const persona_style = document.getElementById('persona_style').value;
    const boundaries = document.getElementById('boundaries').value.trim();

    const data = {
        persona_style: persona_style,
        boundaries: boundaries,
    };

    try {
        tg.sendData(JSON.stringify(data));
        showToast('Settings berhasil dikirim! ✅', 'success');
    } catch (err) {
        showToast('Gagal menyimpan. Coba lagi.', 'error');
        btnSave.disabled = false;
        btnSave.textContent = 'Simpan Pengaturan';
    }
});

tg.onEvent('mainButtonClicked', function () {
    form.dispatchEvent(new Event('submit'));
});
