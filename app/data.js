/* DataNusa — all figures in one place, each with its source and year.
   Figures are rounded from official publications (BPS, Bank Indonesia,
   Ministry of Finance, World Bank). Nothing here is fetched at run time. */
'use strict';

var DATA = {
  updated: 'November 2026',
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],

  kpi: [
    { id: 'pop', label: 'Penduduk', value: '283,5', unit: 'juta jiwa', sub: 'Pertengahan 2024 · BPS', delta: '+1,0%' },
    { id: 'gdp', label: 'PDB', value: 'Rp22.139', unit: 'triliun', sub: 'Harga berlaku 2024 · BPS', delta: '+5,03% riil' },
    { id: 'inf', label: 'Inflasi (y-on-y)', value: '1,57', unit: '%', sub: 'Desember 2024 · BPS', delta: 'di bawah sasaran' },
    { id: 'tpt', label: 'Pengangguran (TPT)', value: '4,91', unit: '%', sub: 'Agustus 2024 · BPS', delta: 'terendah sejak 2019' },
    { id: 'poor', label: 'Kemiskinan', value: '8,57', unit: '%', sub: 'September 2024 · BPS', delta: '24,1 juta jiwa' },
    { id: 'hdi', label: 'IPM', value: '75,02', unit: '', sub: '2024 · BPS', delta: 'kategori tinggi' },
    { id: 'exp', label: 'Ekspor', value: 'US$264,7', unit: 'miliar', sub: '2024 · BPS', delta: 'surplus US$31,0 miliar' },
    { id: 'life', label: 'Harapan hidup', value: '74,2', unit: 'tahun', sub: '2024 · BPS', delta: 'naik dari 73,9 (2023)' }
  ],

  /* Population (million, BPS mid-year estimates, rounded to 1 decimal) */
  population: [255.5, 258.7, 261.9, 265.0, 268.1, 270.2, 273.9, 276.4, 280.7, 283.5],
  populationNote: 'Jumlah penduduk pertengahan tahun (juta jiwa). 2020 memakai hasil Sensus Penduduk. Sumber: BPS.',
  ageStructure: [
    { label: '0–14 tahun', value: 24.0, color: '#11606e' },
    { label: '15–64 tahun', value: 69.3, color: '#e8a317' },
    { label: '65+ tahun', value: 6.7, color: '#7ba7ad' }
  ],
  ageNote: 'Struktur umur 2024 (persen penduduk). Sumber: BPS, proyeksi penduduk.',

  provinces: [
    { name: 'Jawa Barat', pop: 49.9, area: 35378, poverty: 7.5 },
    { name: 'Jawa Timur', pop: 41.8, area: 47803, poverty: 10.4 },
    { name: 'Jawa Tengah', pop: 38.3, area: 32801, poverty: 10.5 },
    { name: 'Sumatera Utara', pop: 15.6, area: 72981, poverty: 8.3 },
    { name: 'Banten', pop: 12.4, area: 9663, poverty: 5.9 },
    { name: 'DKI Jakarta', pop: 10.6, area: 664, poverty: 4.3 },
    { name: 'Sulawesi Selatan', pop: 9.5, area: 46717, poverty: 8.6 },
    { name: 'Lampung', pop: 9.4, area: 34624, poverty: 10.7 },
    { name: 'Sumatera Selatan', pop: 9.0, area: 91592, poverty: 11.6 },
    { name: 'Riau', pop: 6.9, area: 87024, poverty: 6.7 }
  ],
  provincesNote: 'Sepuluh provinsi berpenduduk terbanyak, 2024. Penduduk dalam juta jiwa; kemiskinan dalam persen (September 2024). Sumber: BPS.',

  /* Economy */
  gdpGrowth: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  gdpGrowthNote: 'Pertumbuhan PDB riil (persen, y-on-y). 2020 terkontraksi karena pandemi COVID-19. Sumber: BPS.',
  gdpPerCapita: [42.6, 46.3, 50.0, 53.6, 56.9, 57.3, 62.2, 71.1, 75.2, 78.6],
  gdpPerCapitaNote: 'PDB per kapita (Rp juta, harga berlaku). Sekitar US$4.960 pada 2024 (Bank Dunia). Sumber: BPS.',
  gdpBySector: [
    { label: 'Industri pengolahan', value: 18.7, color: '#0c3b47' },
    { label: 'Perdagangan', value: 13.0, color: '#11606e' },
    { label: 'Pertanian', value: 11.9, color: '#2e7d4f' },
    { label: 'Konstruksi', value: 10.2, color: '#e8a317' },
    { label: 'Pertambangan', value: 9.6, color: '#7ba7ad' },
    { label: 'Transportasi & pergudangan', value: 6.0, color: '#b3372f' },
    { label: 'Lainnya', value: 30.6, color: '#c6cfcb' }
  ],
  gdpBySectorNote: 'Pangsa PDB menurut lapangan usaha, 2024 (persen, harga berlaku). Sumber: BPS.',

  /* Employment (Sakernas, BPS) */
  unemployment: [6.18, 5.61, 5.50, 5.34, 5.23, 7.07, 6.49, 5.86, 5.32, 4.91],
  unemploymentNote: 'Tingkat pengangguran terbuka (persen, Agustus tiap tahun). Sumber: BPS, Sakernas.',
  employmentBySector: [
    { label: 'Pertanian', value: 27.5, color: '#2e7d4f' },
    { label: 'Perdagangan', value: 18.9, color: '#11606e' },
    { label: 'Jasa kemasyarakatan', value: 16.6, color: '#0c3b47' },
    { label: 'Industri pengolahan', value: 13.3, color: '#e8a317' },
    { label: 'Konstruksi', value: 6.5, color: '#7ba7ad' },
    { label: 'Transportasi & pergudangan', value: 4.5, color: '#b3372f' },
    { label: 'Lainnya', value: 12.7, color: '#c6cfcb' }
  ],
  employmentNote: 'Penduduk bekerja menurut lapangan usaha utama, Agustus 2024 (persen). Sumber: BPS, Sakernas.',
  formalShare: 40.9,
  informalShare: 59.1,
  formalNote: 'Pekerja formal 40,9% dan informal 59,1% dari 144,6 juta penduduk bekerja, Agustus 2024. Sumber: BPS.',

  /* Prices (BPS, CPI y-on-y, December) */
  inflation: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  inflationNote: 'Inflasi IHK (persen, y-on-y, Desember). Sasaran Bank Indonesia 2024: 2,5% ±1%. Sumber: BPS.',
  inflationMonthly2024: [
    { m: 'Jan', v: 2.57 }, { m: 'Feb', v: 2.75 }, { m: 'Mar', v: 3.05 },
    { m: 'Apr', v: 3.00 }, { m: 'Mei', v: 2.84 }, { m: 'Jun', v: 2.51 },
    { m: 'Jul', v: 2.13 }, { m: 'Agu', v: 2.12 }, { m: 'Sep', v: 1.84 },
    { m: 'Okt', v: 1.71 }, { m: 'Nov', v: 1.55 }, { m: 'Des', v: 1.57 }
  ],
  inflationMonthlyNote: 'Inflasi bulanan 2024 (persen, y-on-y). Tertinggi pada Maret (3,05%), terendah pada November (1,55%). Sumber: BPS.',

  /* Trade (US$ billion, BPS) */
  exports: [150.4, 145.2, 168.8, 180.2, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7],
  imports: [142.7, 135.7, 156.9, 188.7, 171.3, 141.6, 196.2, 237.4, 221.9, 233.7],
  tradeNote: 'Nilai ekspor dan impor (US$ miliar). Surplus 2024: US$31,0 miliar. Sumber: BPS.',
  exportsBySector: [
    { label: 'Industri pengolahan', value: 196.4, color: '#0c3b47' },
    { label: 'Pertambangan', value: 43.4, color: '#11606e' },
    { label: 'Migas', value: 15.9, color: '#e8a317' },
    { label: 'Pertanian', value: 5.9, color: '#2e7d4f' },
    { label: 'Lainnya', value: 3.1, color: '#c6cfcb' }
  ],
  exportsBySectorNote: 'Ekspor menurut sektor, 2024 (US$ miliar). Sumber: BPS.',

  /* Indicator index for the data explorer */
  indicators: [
    { name: 'Jumlah penduduk', value: '283,5 juta jiwa', year: 2024, source: 'BPS', topic: 'Penduduk' },
    { name: 'Laju pertumbuhan penduduk', value: '1,0% per tahun', year: 2024, source: 'BPS', topic: 'Penduduk' },
    { name: 'Kepadatan penduduk', value: '149 jiwa/km²', year: 2024, source: 'BPS', topic: 'Penduduk' },
    { name: 'Penduduk usia produktif (15–64)', value: '69,3%', year: 2024, source: 'BPS', topic: 'Penduduk' },
    { name: 'PDB harga berlaku', value: 'Rp22.139 triliun', year: 2024, source: 'BPS', topic: 'Ekonomi' },
    { name: 'Pertumbuhan ekonomi', value: '5,03%', year: 2024, source: 'BPS', topic: 'Ekonomi' },
    { name: 'PDB per kapita', value: 'Rp78,6 juta', year: 2024, source: 'BPS', topic: 'Ekonomi' },
    { name: 'IPM', value: '75,02', year: 2024, source: 'BPS', topic: 'Ekonomi' },
    { name: 'Inflasi (y-on-y, Des)', value: '1,57%', year: 2024, source: 'BPS', topic: 'Harga' },
    { name: 'Tingkat pengangguran terbuka', value: '4,91%', year: 2024, source: 'BPS', topic: 'Ketenagakerjaan' },
    { name: 'Penduduk bekerja', value: '144,6 juta orang', year: 2024, source: 'BPS', topic: 'Ketenagakerjaan' },
    { name: 'Pekerja informal', value: '59,1%', year: 2024, source: 'BPS', topic: 'Ketenagakerjaan' },
    { name: 'Kemiskinan', value: '8,57% (24,06 juta jiwa)', year: 2024, source: 'BPS', topic: 'Ketenagakerjaan' },
    { name: 'Harapan hidup saat lahir', value: '74,2 tahun', year: 2024, source: 'BPS', topic: 'Penduduk' },
    { name: 'Ekspor', value: 'US$264,7 miliar', year: 2024, source: 'BPS', topic: 'Perdagangan' },
    { name: 'Impor', value: 'US$233,7 miliar', year: 2024, source: 'BPS', topic: 'Perdagangan' },
    { name: 'Neraca perdagangan', value: 'Surplus US$31,0 miliar', year: 2024, source: 'BPS', topic: 'Perdagangan' },
    { name: 'Pengguna internet', value: '221,6 juta orang (79,5%)', year: 2024, source: 'APJII', topic: 'Penduduk' },
    { name: 'Suku bunga acuan (BI-Rate)', value: '6,00%', year: 2024, source: 'Bank Indonesia', topic: 'Ekonomi' },
    { name: 'Nilai tukar rupiah (rata-rata)', value: 'sekitar Rp15.800 per US$', year: 2024, source: 'Bank Indonesia', topic: 'Ekonomi' }
  ],

  releases: [
    { date: '05 Nov 2024', text: 'Tingkat pengangguran terbuka Agustus 2024: 4,91% — terendah sejak 2019 (BPS, Sakernas).' },
    { date: '02 Jan 2025', text: 'Inflasi Desember 2024: 1,57% (y-on-y) — inflasi tahunan terendah sejak 2020 (BPS).' },
    { date: '15 Jan 2025', text: 'Kemiskinan September 2024: 8,57%, turun dari 9,03% pada Maret 2024 (BPS).' },
    { date: '15 Jan 2025', text: 'Neraca perdagangan 2024 surplus US$31,04 miliar; ekspor US$264,70 miliar (BPS).' },
    { date: '05 Feb 2025', text: 'PDB 2024 tumbuh 5,03% — ekonomi tumbuh di atas 5% selama empat tahun beruntun (BPS).' }
  ]
};
