/* DataNusa app — hash router and one view per page.
   No network: every figure comes from data.js, every chart from charts.js. */
'use strict';

var view = document.getElementById('view');

function kpiCards(list) {
  return '<div class="kpis">' + list.map(function (k) {
    return '<div class="kpi"><div class="label">' + esc(k.label) + '</div>' +
      '<div class="value">' + esc(k.value) + (k.unit ? ' <small>' + esc(k.unit) + '</small>' : '') + '</div>' +
      '<div class="sub">' + esc(k.sub) + (k.delta ? ' · <span class="up">' + esc(k.delta) + '</span>' : '') + '</div></div>';
  }).join('') + '</div>';
}

function yearOptions(selected) {
  return DATA.years.map(function (y) {
    return '<option value="' + y + '"' + (y === selected ? ' selected' : '') + '>' + y + '</option>';
  }).join('');
}

function sourceLine(text) {
  return '<p class="src">' + text + '</p>';
}

/* ---------------- Beranda ---------------- */
function renderHome() {
  var gdp = lineChart(DATA.years.map(String), DATA.gdpGrowth, { title: 'Pertumbuhan PDB 2015–2024', decimals: 2, unit: '%', color: '#11606e' });
  var pop = lineChart(DATA.years.map(String), DATA.population, { title: 'Jumlah penduduk 2015–2024', decimals: 1, unit: 'juta jiwa', color: '#0c3b47' });
  view.innerHTML =
    '<div class="page-head"><span class="kicker">Indonesia · Data resmi 2024</span>' +
    '<h1>Indonesia dalam angka</h1>' +
    '<p>Delapan angka utama yang paling sering dicari — penduduk, ekonomi, harga, pekerjaan, dan perdagangan — lengkap dengan sumber dan tahunnya. Pilih topik di atas untuk menggali lebih dalam.</p></div>' +
    kpiCards(DATA.kpi) +
    '<div class="grid-2">' +
    '<section class="card"><h2>Pertumbuhan ekonomi</h2><p class="lede">PDB riil tumbuh 5,03% pada 2024, tahun keempat beruntun di atas 5%.</p>' + gdp +
    '<p class="legend"><span><i style="background:#11606e"></i>Pertumbuhan PDB (% y-on-y)</span></p>' + sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.gdpGrowthNote)) + '</section>' +
    '<section class="card"><h2>Penduduk terus bertambah</h2><p class="lede">283,5 juta jiwa pada pertengahan 2024 — negara berpenduduk terbesar keempat di dunia.</p>' + pop +
    '<p class="legend"><span><i style="background:#0c3b47"></i>Penduduk (juta jiwa)</span></p>' + sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.populationNote)) + '</section>' +
    '</div>' +
    '<section class="card"><h2>Rilis terbaru</h2><p class="lede">Publikasi resmi terakhir yang diringkas di situs ini.</p>' +
    '<ul class="release-list">' + DATA.releases.map(function (r) {
      return '<li><span class="date">' + esc(r.date) + '</span>' + esc(r.text) + '</li>';
    }).join('') + '</ul></section>' +
    '<div class="callout"><p><b>Cari satu angka?</b> Buka <a href="#/data">Data &amp; Metode</a> — semua 20 indikator bisa dicari, diurutkan, dan diunduh sebagai CSV.</p></div>';
}

/* ---------------- Penduduk ---------------- */
function renderPenduduk(year) {
  year = year || 2024;
  var i = DATA.years.indexOf(year);
  var pop = DATA.population[i];
  var prev = i > 0 ? DATA.population[i - 1] : null;
  var growth = prev ? ((pop - prev) / prev * 100) : 0;
  var density = Math.round(pop * 1e6 / 1904569);
  var line = lineChart(DATA.years.map(String), DATA.population, { title: 'Jumlah penduduk 2015–2024', decimals: 1, unit: 'juta jiwa', showValues: false, color: '#0c3b47' });
  var donut = donutChart(DATA.ageStructure, { title: 'Struktur umur 2024', center: '69,3%', centerSub: 'usia produktif' });
  var provBars = shareBars(DATA.provinces.slice(0, 5).map(function (p) {
    return { label: p.name, value: p.pop, color: '#11606e' };
  }), 'juta');
  view.innerHTML =
    '<div class="page-head"><span class="kicker">Topik · Penduduk</span>' +
    '<h1>Penduduk Indonesia</h1>' +
    '<p>Jumlah, pertumbuhan, struktur umur, dan sebaran menurut provinsi. Pilih tahun untuk melihat angka tahun itu.</p></div>' +
    '<div class="controls"><label for="yearSel">Tahun</label>' +
    '<select id="yearSel">' + yearOptions(year) + '</select>' +
    '<span class="muted small" id="yearNote"></span></div>' +
    '<div class="kpis">' +
    '<div class="kpi"><div class="label">Penduduk</div><div class="value" id="kPop">' + fmtNum(pop, 1) + ' <small>juta jiwa</small></div><div class="sub">Pertengahan ' + year + ' · BPS</div></div>' +
    '<div class="kpi"><div class="label">Pertumbuhan</div><div class="value" id="kGrowth">' + fmtNum(growth, 1) + ' <small>%</small></div><div class="sub">dari tahun sebelumnya</div></div>' +
    '<div class="kpi"><div class="label">Kepadatan</div><div class="value" id="kDens">' + fmtNum(density, 0) + ' <small>jiwa/km²</small></div><div class="sub">Luas daratan 1,9 juta km²</div></div>' +
    '<div class="kpi"><div class="label">Usia produktif (15–64)</div><div class="value">69,3 <small>%</small></div><div class="sub">2024 · bonus demografi</div></div>' +
    '</div>' +
    '<div class="grid-2">' +
    '<section class="card"><h2>Sepuluh tahun terakhir</h2><p class="lede">Penduduk naik dari 255,5 juta (2015) menjadi 283,5 juta (2024).</p>' + line + sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.populationNote)) + '</section>' +
    '<section class="card"><h2>Struktur umur 2024</h2><p class="lede">Hampir tujuh dari sepuluh penduduk berada pada usia produktif.</p>' + donut +
    '<p class="legend">' + DATA.ageStructure.map(function (a) { return '<span><i style="background:' + a.color + '"></i>' + esc(a.label) + ' ' + fmtNum(a.value, 1) + '%</span>'; }).join('') + '</p>' +
    sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.ageNote)) + '</section>' +
    '</div>' +
    '<section class="card"><h2>Lima provinsi terpadat penduduknya</h2><p class="lede">Jawa Barat, Jawa Timur, dan Jawa Tengah menampung 45% penduduk Indonesia.</p>' + provBars +
    '<p class="chart-note">Penuhnya: lihat <a href="#/daerah">halaman Daerah</a> untuk sepuluh provinsi teratas dan angka kemiskinannya.</p>' + sourceLine('<b>Sumber:</b> BPS, 2024.') + '</section>';
  var sel = document.getElementById('yearSel');
  sel.addEventListener('change', function () { renderPenduduk(parseInt(sel.value, 10)); });
}

/* ---------------- Ekonomi ---------------- */
function renderEkonomi(mode) {
  mode = mode || 'growth';
  var isGrowth = mode === 'growth';
  var chart = isGrowth
    ? lineChart(DATA.years.map(String), DATA.gdpGrowth, { title: 'Pertumbuhan PDB 2015–2024', decimals: 2, unit: '%', color: '#11606e' })
    : lineChart(DATA.years.map(String), DATA.gdpPerCapita, { title: 'PDB per kapita 2015–2024', decimals: 1, unit: 'Rp juta', color: '#0c3b47' });
  var note = isGrowth ? DATA.gdpGrowthNote : DATA.gdpPerCapitaNote;
  var rows = DATA.years.map(function (y, i) {
    return '<tr><td>' + y + '</td><td class="num">' + fmtNum(DATA.gdpGrowth[i], 2) + '%</td><td class="num">Rp' + fmtNum(DATA.gdpPerCapita[i], 1) + ' juta</td></tr>';
  }).join('');
  view.innerHTML =
    '<div class="page-head"><span class="kicker">Topik · Ekonomi</span>' +
    '<h1>Ekonomi Indonesia</h1>' +
    '<p>PDB Rp22.139 triliun pada 2024 dengan pertumbuhan 5,03%. Beralih antara pertumbuhan dan PDB per kapita pada grafik di bawah.</p></div>' +
    kpiCards([
      { label: 'PDB 2024', value: 'Rp22.139', unit: 'triliun', sub: 'Harga berlaku · BPS', delta: '+5,03% riil' },
      { label: 'PDB per kapita', value: 'Rp78,6', unit: 'juta', sub: '2024 · BPS', delta: '≈ US$4.960' },
      { label: 'IPM', value: '75,02', unit: '', sub: '2024 · BPS', delta: 'kategori tinggi' },
      { label: 'BI-Rate', value: '6,00', unit: '%', sub: 'Akhir 2024 · Bank Indonesia', delta: 'suku bunga acuan' }
    ]) +
    '<section class="card"><h2>' + (isGrowth ? 'Pertumbuhan PDB, 2015–2024' : 'PDB per kapita, 2015–2024') + '</h2>' +
    '<div class="controls"><span class="seg" role="group" aria-label="Pilih grafik">' +
    '<button type="button" data-mode="growth" aria-pressed="' + isGrowth + '">Pertumbuhan</button>' +
    '<button type="button" data-mode="capita" aria-pressed="' + (!isGrowth) + '">PDB per kapita</button></span></div>' +
    chart + sourceLine('<b>Sumber:</b> BPS. ' + esc(note)) + '</section>' +
    '<div class="grid-2">' +
    '<section class="card"><h2>PDB menurut lapangan usaha</h2><p class="lede">Industri pengolahan tetap penyumbang terbesar, 18,7% dari PDB 2024.</p>' +
    shareBars(DATA.gdpBySector, '%') + sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.gdpBySectorNote)) + '</section>' +
    '<section class="card"><h2>Tabel tahunan</h2><p class="lede">Pertumbuhan dan PDB per kapita, 2015–2024.</p>' +
    '<div class="table-wrap"><table><thead><tr><th>Tahun</th><th class="num">Pertumbuhan</th><th class="num">PDB per kapita</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    sourceLine('<b>Sumber:</b> BPS.') + '</section>' +
    '</div>';
  view.querySelectorAll('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () { renderEkonomi(b.getAttribute('data-mode')); });
  });
}

/* ---------------- Ketenagakerjaan ---------------- */
function renderKerja() {
  var tpt = lineChart(DATA.years.map(String), DATA.unemployment, { title: 'Pengangguran 2015–2024', decimals: 2, unit: '%', color: '#b3372f' });
  var donut = donutChart(DATA.employmentBySector, { title: 'Pekerja menurut lapangan usaha', center: '27,5%', centerSub: 'di pertanian' });
  var rows = DATA.years.map(function (y, i) {
    return '<tr><td>' + y + '</td><td class="num">' + fmtNum(DATA.unemployment[i], 2) + '%</td></tr>';
  }).join('');
  view.innerHTML =
    '<div class="page-head"><span class="kicker">Topik · Ketenagakerjaan</span>' +
    '<h1>Ketenagakerjaan</h1>' +
    '<p>144,6 juta penduduk bekerja pada Agustus 2024. Pengangguran 4,91% — terendah sejak 2019 — tapi 59,1% pekerja masih informal.</p></div>' +
    kpiCards([
      { label: 'Penduduk bekerja', value: '144,6', unit: 'juta orang', sub: 'Agustus 2024 · BPS', delta: 'dari 149,4 juta angkatan kerja' },
      { label: 'Pengangguran (TPT)', value: '4,91', unit: '%', sub: 'Agustus 2024 · BPS', delta: 'turun 0,41 poin setahun' },
      { label: 'Pekerja informal', value: '59,1', unit: '%', sub: 'Agustus 2024 · BPS', delta: '85,4 juta orang' },
      { label: 'Kemiskinan', value: '8,57', unit: '%', sub: 'September 2024 · BPS', delta: '24,06 juta jiwa' }
    ]) +
    '<div class="grid-2">' +
    '<section class="card"><h2>Pengangguran, 2015–2024</h2><p class="lede">Melonjak ke 7,07% pada 2020, lalu turun lima tahun beruntun.</p>' + tpt + sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.unemploymentNote)) + '</section>' +
    '<section class="card"><h2>Di mana orang bekerja</h2><p class="lede">Pertanian masih lapangan kerja terbesar, diikuti perdagangan dan jasa.</p>' + donut +
    '<p class="legend">' + DATA.employmentBySector.map(function (a) { return '<span><i style="background:' + a.color + '"></i>' + esc(a.label) + ' ' + fmtNum(a.value, 1) + '%</span>'; }).join('') + '</p>' +
    sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.employmentNote)) + '</section>' +
    '</div>' +
    '<div class="grid-2">' +
    '<section class="card"><h2>Formal vs informal</h2><p class="lede">Enam dari sepuluh pekerja tidak punya hubungan kerja formal.</p>' +
    shareBars([
      { label: 'Informal', value: 59.1, color: '#e8a317' },
      { label: 'Formal', value: 40.9, color: '#11606e' }
    ], '%') + sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.formalNote)) + '</section>' +
    '<section class="card"><h2>TPT per tahun</h2><p class="lede">Tingkat pengangguran terbuka, Agustus tiap tahun.</p>' +
    '<div class="table-wrap"><table><thead><tr><th>Tahun</th><th class="num">TPT</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    sourceLine('<b>Sumber:</b> BPS, Sakernas.') + '</section>' +
    '</div>';
}

/* ---------------- Harga ---------------- */
function renderHarga() {
  var line = lineChart(DATA.years.map(String), DATA.inflation, { title: 'Inflasi 2015–2024', decimals: 2, unit: '%', color: '#11606e' });
  var bars = barChart(DATA.inflationMonthly2024.map(function (d) { return { label: d.m, value: d.v }; }), { title: 'Inflasi bulanan 2024', decimals: 2, unit: '%' });
  var rows = DATA.inflationMonthly2024.map(function (d) {
    return '<tr><td>' + esc(d.m) + ' 2024</td><td class="num">' + fmtNum(d.v, 2) + '%</td></tr>';
  }).join('');
  view.innerHTML =
    '<div class="page-head"><span class="kicker">Topik · Harga</span>' +
    '<h1>Harga &amp; Inflasi</h1>' +
    '<p>Inflasi 2024 hanya 1,57% — di bawah sasaran Bank Indonesia — setelah sempat 5,51% pada 2022. Lihat pola bulanannya di bawah.</p></div>' +
    kpiCards([
      { label: 'Inflasi 2024', value: '1,57', unit: '%', sub: 'Desember 2024 y-on-y · BPS', delta: 'sasaran 2,5% ±1%' },
      { label: 'Tertinggi 2024', value: '3,05', unit: '%', sub: 'Maret 2024 · BPS', delta: 'dipicu harga pangan' },
      { label: 'Terendah 2024', value: '1,55', unit: '%', sub: 'November 2024 · BPS', delta: 'deflasi pangan' },
      { label: 'Inflasi 2022', value: '5,51', unit: '%', sub: 'Desember 2022 · BPS', delta: 'naiknya harga BBM' }
    ]) +
    '<section class="card"><h2>Inflasi tahunan, 2015–2024</h2><p class="lede">Setelah guncangan 2022, inflasi kembali ke kisaran sasaran dalam dua tahun.</p>' + line + sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.inflationNote)) + '</section>' +
    '<div class="grid-2">' +
    '<section class="card"><h2>Inflasi bulanan 2024</h2><p class="lede">Tertinggi pada Maret, terendah pada November — harga pangan yang menentukan.</p>' + bars + sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.inflationMonthlyNote)) + '</section>' +
    '<section class="card"><h2>Tabel bulanan 2024</h2><p class="lede">Inflasi y-on-y tiap bulan, 2024.</p>' +
    '<div class="table-wrap"><table><thead><tr><th>Bulan</th><th class="num">Inflasi y-on-y</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    sourceLine('<b>Sumber:</b> BPS.') + '</section>' +
    '</div>';
}

/* ---------------- Perdagangan ---------------- */
function renderTrade() {
  var grouped = groupedBarChart(DATA.years.map(String), DATA.exports, DATA.imports, { title: 'Ekspor dan impor 2015–2024', labelA: 'Ekspor', labelB: 'Impor', colorA: '#0c3b47', colorB: '#e8a317' });
  var rows = DATA.years.map(function (y, i) {
    var bal = DATA.exports[i] - DATA.imports[i];
    return '<tr><td>' + y + '</td><td class="num">US$' + fmtNum(DATA.exports[i], 1) + ' M</td><td class="num">US$' + fmtNum(DATA.imports[i], 1) + ' M</td><td class="num">' + (bal >= 0 ? '+' : '') + 'US$' + fmtNum(bal, 1) + ' M</td></tr>';
  }).join('');
  view.innerHTML =
    '<div class="page-head"><span class="kicker">Topik · Perdagangan</span>' +
    '<h1>Perdagangan Luar Negeri</h1>' +
    '<p>Ekspor US$264,7 miliar pada 2024 — surplus US$31,0 miliar, tahun kelima beruntun neraca dagang surplus.</p></div>' +
    kpiCards([
      { label: 'Ekspor 2024', value: 'US$264,7', unit: 'miliar', sub: '2024 · BPS', delta: '+2,3% dari 2023' },
      { label: 'Impor 2024', value: 'US$233,7', unit: 'miliar', sub: '2024 · BPS', delta: '+5,3% dari 2023' },
      { label: 'Surplus 2024', value: 'US$31,0', unit: 'miliar', sub: '2024 · BPS', delta: 'surplus 56 bulan beruntun' },
      { label: 'Ekspor industri', value: 'US$196,4', unit: 'miliar', sub: '2024 · BPS', delta: '74% dari total ekspor' }
    ]) +
    '<section class="card"><h2>Ekspor vs impor, 2015–2024</h2><p class="lede">Ekspor melesat pada 2021–2022 saat harga komoditas tinggi, lalu menetap di atas US$260 miliar.</p>' + grouped +
    '<p class="legend"><span><i style="background:#0c3b47"></i>Ekspor (US$ miliar)</span><span><i style="background:#e8a317"></i>Impor (US$ miliar)</span></p>' +
    sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.tradeNote)) + '</section>' +
    '<div class="grid-2">' +
    '<section class="card"><h2>Ekspor menurut sektor</h2><p class="lede">Industri pengolahan mendominasi: hampir tiga perempat nilai ekspor.</p>' +
    shareBars(DATA.exportsBySector, 'US$ M') + sourceLine('<b>Sumber:</b> BPS. ' + esc(DATA.exportsBySectorNote)) + '</section>' +
    '<section class="card"><h2>Tabel tahunan</h2><p class="lede">Ekspor, impor, dan neraca, 2015–2024 (US$ miliar).</p>' +
    '<div class="table-wrap"><table><thead><tr><th>Tahun</th><th class="num">Ekspor</th><th class="num">Impor</th><th class="num">Neraca</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    sourceLine('<b>Sumber:</b> BPS.') + '</section>' +
    '</div>';
}

/* ---------------- Daerah ---------------- */
function renderDaerah(query, sortKey, sortDir) {
  query = (query || '').toLowerCase();
  sortKey = sortKey || 'pop';
  sortDir = sortDir || -1;
  var rows = DATA.provinces.slice();
  if (query) rows = rows.filter(function (p) { return p.name.toLowerCase().indexOf(query) !== -1; });
  rows.sort(function (a, b) {
    function val(p) {
      if (sortKey === 'name') return p.name;
      if (sortKey === 'density') return p.pop * 1e6 / p.area;
      if (sortKey === 'share') return p.pop / 283.5;
      return p[sortKey];
    }
    var va = val(a), vb = val(b);
    if (va < vb) return -1 * sortDir;
    if (va > vb) return 1 * sortDir;
    return 0;
  });
  function th(label, key) {
    var arrow = sortKey === key ? (sortDir === 1 ? ' ▲' : ' ▼') : '';
    return '<th class="num"><button type="button" class="sort" data-sort="' + key + '">' + label + arrow + '</button></th>';
  }
  var body = rows.map(function (p) {
    var density = Math.round(p.pop * 1e6 / p.area);
    var share = (p.pop / 283.5 * 100);
    return '<tr data-prov="' + esc(p.name) + '"><td>' + esc(p.name) + '</td><td class="num">' + fmtNum(p.pop, 1) + '</td><td class="num">' + fmtNum(share, 1) + '%</td><td class="num">' + fmtNum(density, 0) + '</td><td class="num">' + fmtNum(p.poverty, 1) + '%</td></tr>';
  }).join('');
  view.innerHTML =
    '<div class="page-head"><span class="kicker">Topik · Daerah</span>' +
    '<h1>Provinsi</h1>' +
    '<p>Sepuluh provinsi berpenduduk terbanyak. Cari nama provinsi, urutkan kolomnya, atau klik baris untuk melihat rinciannya.</p></div>' +
    '<div class="controls"><label for="provSearch">Cari provinsi</label>' +
    '<input type="search" id="provSearch" placeholder="mis. Jawa Barat" value="' + esc(query) + '">' +
    '<span class="muted small">' + rows.length + ' dari 10 provinsi ditampilkan</span></div>' +
    '<section class="card"><div class="table-wrap"><table>' +
    '<thead><tr><th><button type="button" class="sort" data-sort="name">Provinsi' + (sortKey === 'name' ? (sortDir === 1 ? ' ▲' : ' ▼') : '') + '</button></th>' + th('Penduduk (juta)', 'pop') + th('Pangsa', 'share') + th('Kepadatan (/km²)', 'density') + th('Kemiskinan (%)', 'poverty') + '</tr></thead>' +
    '<tbody>' + (body || '<tr><td colspan="5">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>') + '</tbody></table></div>' +
    sourceLine('<b>Sumber:</b> BPS, 2024. ' + esc(DATA.provincesNote)) + '</section>' +
    '<section class="card" id="provDetail"><h2>Rincian provinsi</h2><p class="lede">Klik salah satu baris tabel di atas.</p></section>';
  var search = document.getElementById('provSearch');
  search.addEventListener('input', function () { renderDaerah(search.value, sortKey, sortDir); });
  search.focus();
  if (query) { var end = search.value.length; search.setSelectionRange(end, end); }
  view.querySelectorAll('[data-sort]').forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-sort');
      renderDaerah(query, key, sortKey === key ? -sortDir : (key === 'name' ? 1 : -1));
    });
  });
  view.querySelectorAll('tbody tr[data-prov]').forEach(function (tr) {
    tr.addEventListener('click', function () {
      view.querySelectorAll('tbody tr').forEach(function (r) { r.classList.remove('selected'); });
      tr.classList.add('selected');
      var name = tr.getAttribute('data-prov');
      var p = DATA.provinces.filter(function (x) { return x.name === name; })[0];
      var density = Math.round(p.pop * 1e6 / p.area);
      document.getElementById('provDetail').innerHTML =
        '<h2>' + esc(p.name) + '</h2><p class="lede">Penduduk ' + fmtNum(p.pop, 1) + ' juta jiwa — ' + fmtNum(p.pop / 283.5 * 100, 1) + '% dari penduduk Indonesia.</p>' +
        '<div class="detail-box"><p><b>Kepadatan:</b> ' + fmtNum(density, 0) + ' jiwa/km² (luas ' + fmtNum(p.area, 0) + ' km²).<br>' +
        '<b>Kemiskinan:</b> ' + fmtNum(p.poverty, 1) + '% (September 2024).<br>' +
        '<b>Peringkat penduduk:</b> ke-' + (DATA.provinces.indexOf(p) + 1) + ' dari 38 provinsi.</p></div>' +
        sourceLine('<b>Sumber:</b> BPS, 2024.');
    });
  });
}

/* ---------------- Data & Metode ---------------- */
function renderData(query, sortKey, sortDir) {
  query = (query || '').toLowerCase();
  sortKey = sortKey || 'topic';
  sortDir = sortDir || 1;
  var rows = DATA.indicators.slice();
  if (query) {
    rows = rows.filter(function (d) {
      return (d.name + ' ' + d.value + ' ' + d.source + ' ' + d.topic).toLowerCase().indexOf(query) !== -1;
    });
  }
  rows.sort(function (a, b) {
    var va = a[sortKey], vb = b[sortKey];
    if (va < vb) return -1 * sortDir;
    if (va > vb) return 1 * sortDir;
    return 0;
  });
  function th(label, key, num) {
    var arrow = sortKey === key ? (sortDir === 1 ? ' ▲' : ' ▼') : '';
    return '<th' + (num ? ' class="num"' : '') + '><button type="button" class="sort" data-sort="' + key + '">' + label + arrow + '</button></th>';
  }
  var body = rows.map(function (d) {
    return '<tr><td>' + esc(d.name) + '</td><td>' + esc(d.value) + '</td><td class="num">' + d.year + '</td><td>' + esc(d.source) + '</td><td><span class="pill">' + esc(d.topic) + '</span></td></tr>';
  }).join('');
  view.innerHTML =
    '<div class="page-head"><span class="kicker">Data &amp; Metode</span>' +
    '<h1>Semua indikator</h1>' +
    '<p>20 indikator utama situs ini dalam satu tabel. Cari, urutkan, dan unduh sebagai CSV untuk dipakai sendiri.</p></div>' +
    '<div class="controls"><label for="indSearch">Cari indikator</label>' +
    '<input type="search" id="indSearch" placeholder="mis. inflasi, ekspor, penduduk" value="' + esc(query) + '">' +
    '<button type="button" id="csvBtn">Unduh CSV</button>' +
    '<span class="muted small">' + rows.length + ' dari 20 indikator</span></div>' +
    '<section class="card"><div class="table-wrap"><table>' +
    '<thead><tr>' + th('Indikator', 'name') + th('Nilai', 'value') + th('Tahun', 'year', true) + th('Sumber', 'source') + th('Topik', 'topic') + '</tr></thead>' +
    '<tbody>' + (body || '<tr><td colspan="5">Tidak ada indikator yang cocok.</td></tr>') + '</tbody></table></div></section>' +
    '<div class="grid-2">' +
    '<section class="card"><h2>Metode</h2><p class="lede">Bagaimana angka-angka ini disusun.</p>' +
    '<p>Setiap angka di situs ini diambil dari publikasi resmi dan dibulatkan ke satu atau dua desimal agar mudah dibaca. Tahun acuan selalu tertulis di samping angka. Seri waktu memakai angka yang sama dari tahun ke tahun (misalnya PDB riil memakai tahun dasar 2010; IHK memakai tahun dasar 2022 untuk 2024).</p>' +
    '<p>Data kependudukan memakai proyeksi BPS berbasis Sensus Penduduk 2020. Angka kemiskinan memakai garis kemiskinan BPS per September. Neraca perdagangan memakai data Bea Cukai yang diolah BPS.</p></section>' +
    '<section class="card"><h2>Sumber data</h2><p class="lede">Publikasi yang dipakai.</p>' +
    '<ul><li><b>BPS</b> — Berita Resmi Statistik, Statistik Indonesia, Sakernas, dan publikasi provinsi.</li>' +
    '<li><b>Bank Indonesia</b> — sasaran inflasi, BI-Rate, dan nilai tukar.</li>' +
    '<li><b>Kementerian Keuangan</b> — APBN dan realisasi belanja negara.</li>' +
    '<li><b>Bank Dunia</b> — PDB per kapita dalam dolar AS.</li>' +
    '<li><b>APJII</b> — survei penetrasi internet Indonesia.</li></ul>' +
    '<p class="src">Terakhir diperbarui ' + esc(DATA.updated) + '. Untuk kutipan resmi, rujuk publikasi aslinya.</p></section>' +
    '</div>';
  var search = document.getElementById('indSearch');
  search.addEventListener('input', function () { renderData(search.value, sortKey, sortDir); });
  search.focus();
  if (query) { var end = search.value.length; search.setSelectionRange(end, end); }
  view.querySelectorAll('[data-sort]').forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-sort');
      renderData(query, key, sortKey === key ? -sortDir : 1);
    });
  });
  document.getElementById('csvBtn').addEventListener('click', function () {
    var lines = ['Indikator,Nilai,Tahun,Sumber,Topik'];
    DATA.indicators.forEach(function (d) {
      var cells = [d.name, d.value, String(d.year), d.source, d.topic];
      lines.push(cells.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(','));
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'datanusa-indikator-2024.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });
}

/* ---------------- Router ---------------- */
var routes = {
  '': renderHome,
  '/': renderHome,
  '/penduduk': renderPenduduk,
  '/ekonomi': renderEkonomi,
  '/ketenagakerjaan': renderKerja,
  '/harga': renderHarga,
  '/perdagangan': renderTrade,
  '/daerah': renderDaerah,
  '/data': renderData
};

function route() {
  var hash = window.location.hash || '#/';
  var path = hash.slice(1).split('?')[0];
  var fn = routes[path] || null;
  document.querySelectorAll('.mainnav a').forEach(function (a) {
    var target = a.getAttribute('href').slice(1);
    a.classList.toggle('active', target === path || (target === '/' && (path === '' || path === '/')));
  });
  if (!fn) {
    view.innerHTML = '<div class="notfound"><h1>Halaman tidak ditemukan</h1><p>Alamat ' + esc(path) + ' tidak ada di situs ini.</p><p><a href="#/">Kembali ke Beranda</a></p></div>';
    return;
  }
  fn();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
