// Renk seçici: renk eklemek veya çıkarmak için RENKLER ve PARCALAR listelerini düzenleyin.
const RENKLER = {
  'kırmızı': '#C8142F', 'hardal': '#E3A21A', 'mor': '#7A4FA8', 'yeşil': '#1F8A62',
  'pembe': '#E0538A', 'mavi': '#2E8FC4', 'kahve': '#A9743F', 'krem': '#FBF6EA'
};

const PARCALAR = [
  { ad: 'Şapka', degisken: '--cap', renkler: ['kırmızı', 'hardal', 'mor', 'yeşil', 'pembe', 'krem'] },
  { ad: 'Kapı', degisken: '--door', renkler: ['kahve', 'kırmızı', 'mor', 'mavi', 'pembe', 'hardal'] },
  { ad: 'Askı', degisken: '--strap', renkler: ['krem', 'kırmızı', 'mavi', 'pembe', 'hardal', 'yeşil'] }
];

const canta = document.getElementById('canta');
const notAlani = document.getElementById('renk-notu');
const kopyala = document.getElementById('kopyala');
const secim = PARCALAR.map((p) => p.renkler[0]);

function notMetni() {
  return PARCALAR.map((p, i) => p.ad.toLocaleLowerCase('tr') + ' ' + secim[i]).join(', ');
}

function guncelle() {
  PARCALAR.forEach((p, i) => canta.style.setProperty(p.degisken, RENKLER[secim[i]]));
  // Krem şapkada beyaz benekler görünmez, kırmızıya döner
  canta.style.setProperty('--dots', secim[0] === 'krem' ? RENKLER['kırmızı'] : '#FFFFFF');
  notAlani.textContent = notMetni();
  kopyala.textContent = 'Notu kopyala';
}

PARCALAR.forEach((parca, i) => {
  const grup = document.createElement('div');
  grup.className = 'group';
  grup.setAttribute('role', 'group');
  grup.setAttribute('aria-label', parca.ad + ' rengi');

  const etiket = document.createElement('div');
  etiket.className = 'group-label';
  const secili = document.createElement('span');
  secili.textContent = secim[i];
  etiket.append(parca.ad + ': ', secili);

  const kutu = document.createElement('div');
  kutu.className = 'swatches';
  parca.renkler.forEach((renk) => {
    const dugme = document.createElement('button');
    dugme.type = 'button';
    dugme.className = 'swatch';
    dugme.style.background = RENKLER[renk];
    dugme.setAttribute('aria-label', parca.ad + ' rengi: ' + renk);
    dugme.setAttribute('aria-pressed', String(renk === secim[i]));
    dugme.addEventListener('click', () => {
      secim[i] = renk;
      secili.textContent = renk;
      kutu.querySelectorAll('.swatch').forEach((d) => d.setAttribute('aria-pressed', String(d === dugme)));
      guncelle();
    });
    kutu.append(dugme);
  });

  grup.append(etiket, kutu);
  document.getElementById('gruplar').append(grup);
});
guncelle();

kopyala.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('Mantar ev çanta: ' + notMetni());
    kopyala.textContent = 'Kopyalandı';
  } catch {
    kopyala.textContent = 'Kopyalanamadı, metni elle seç';
  }
});

// YAPILACAK: e-posta servisi bağlanana kadar form hiçbir veri göndermez.
document.getElementById('haber-ver').addEventListener('submit', (olay) => {
  olay.preventDefault();
  document.getElementById('form-durum').textContent = 'Kayıt sistemi henüz açılmadı. Şimdilik Instagram\'dan takip edebilirsin.';
});
