// Renk seçici: renk eklemek veya çıkarmak için RENKLER ve PARCALAR listelerini düzenleyin.
const RENKLER = {
  'kırmızı': '#C8142F', 'turuncu': '#EE7A2B', 'hardal': '#E3A21A', 'sarı': '#F7D84A',
  'yeşil': '#1F8A62', 'turkuaz': '#2BB5B0', 'mavi': '#2E8FC4', 'lacivert': '#2F4699',
  'mor': '#7A4FA8', 'pembe': '#E0538A', 'kahve': '#A9743F', 'krem': '#FBF6EA'
};

// Her parça bütün renklerde örülebilir. "ilk", sayfa açıldığında seçili gelen renktir.
const PARCALAR = [
  { ad: 'Şapka', degisken: '--cap', ilk: 'kırmızı' },
  { ad: 'Kapı', degisken: '--door', ilk: 'kahve' },
  { ad: 'Askı', degisken: '--strap', ilk: 'krem' }
];

const canta = document.getElementById('canta');
const notAlani = document.getElementById('renk-notu');
const kopyala = document.getElementById('kopyala');
const secim = PARCALAR.map((p) => p.ilk);

function notMetni() {
  return PARCALAR.map((p, i) => p.ad.toLocaleLowerCase('tr') + ' ' + secim[i]).join(', ');
}

function guncelle() {
  PARCALAR.forEach((p, i) => canta.style.setProperty(p.degisken, RENKLER[secim[i]]));
  // Açık renkli şapkada beyaz benekler görünmez, kırmızıya döner
  canta.style.setProperty('--dots', ['krem', 'sarı'].includes(secim[0]) ? RENKLER['kırmızı'] : '#FFFFFF');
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
  Object.keys(RENKLER).forEach((renk) => {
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
