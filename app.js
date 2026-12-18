const partsData = [
      // ================= GELOMBANG 4: REM TRAILER, ABS & INTERNAL MESIN =================
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Trailer Control Valve & Palm Coupling (Gladhand)',
    alias: 'Rem Trailer / Sambungan Angin Gandengan (Unit Tractor Head SG)',
    location: 'Tuas di dashboard; selang spiral (suzie coil) dan kepala sambung di belakang kabin.',
    function: 'Menyalurkan dan mengontrol tekanan angin rem servis (kuning) serta suplai angin darurat (merah) ke unit trailer/buntut.',
    symptoms: 'Rem trailer tidak menggigit saat pedal diinjak, angin bocor keras di sambungan palm coupling, atau rem trailer mengunci terus.',
    spec: 'Karet seal gladhand harus elastis dan rapat; jalur merah (emergency) dan kuning (service) tidak boleh tertukar.',
    tips: 'Selalu tutup kepala palm coupling saat trailer dilepas agar lumpur dan air tidak masuk ke katup relay trailer.'
  },
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'ABS Wheel Speed Sensor & Modulator Valve (Euro 4)',
    alias: 'Sensor Kecepatan Roda ABS & Katup Modulator Rem',
    location: 'Sensor tertancap di knuckle/hub roda dekat tone ring; modulator valve di sasis dekat brake chamber.',
    function: 'Mendeteksi roda yang mulai mengunci saat pengereman mendadak dan mengatur tekanan angin agar roda tetap terkendali.',
    symptoms: 'Lampu indikator ABS menyala kuning di meter cluster, sistem ABS nonaktif (rem kembali bekerja seperti rem angin standar).',
    spec: 'Resistansi sensor ABS tipe induktif: ± 1.0 – 1.8 kOhm | Celah ke tone ring: ± 0.5 – 1.0 mm.',
    tips: 'Jika lampu ABS menyala setelah bongkar tromol/ganti bearing roda, cek posisi sensor ABS apakah terdorong mundur atau kotor serbuk besi.'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Piston Cooling Jet (Oil Jet) & Cylinder Liner',
    alias: 'Nosel Penyemprot Oli Piston & Boring / Liner Silinder J08E',
    location: 'Terpasang di bagian bawah setiap silinder pada blok mesin (menghadap ke bawah piston).',
    function: 'Menyemprotkan oli mesin bertekanan ke bagian bawah mahkota piston untuk mendinginkan piston dan melumasi dinding liner.',
    symptoms: 'Piston macet/gancet (seized) saat kerja berat meski air radiator normal, atau tekanan oli mesin drop jika katup check valve oil jet macet terbuka.',
    spec: 'Katup bola (check valve) pada baut banjo oil jet membuka pada tekanan oli ± 1.5 – 2.0 bar.',
    tips: 'Saat overhaul mesin J08E, wajib pastikan arah semprotan pipa oil jet tidak bengkok dan bola katupnya tidak macet.'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Flywheel, Ring Gear & Pilot Bearing',
    alias: 'Roda Gila, Gigi Starter & Laher Ujung Input Shaft',
    location: 'Di ujung belakang poros engkol (crankshaft) di dalam rumah kopling.',
    function: 'Menyimpan energi putar mesin, tempat bertautnya gigi pinion starter, dan dudukan kampas kopling serta ujung as transmisi.',
    symptoms: 'Starter bunyi menggerung kasar (gigi ring gear rompal), kopling bergetar (judder) saat melepas pedal, atau input shaft transmisi kocak.',
    spec: 'Run-out (keolengan) permukaan flywheel maksimal: < 0.15 mm.',
    tips: 'Setiap ganti kampas kopling set, wajib ganti pilot bearing di tengah flywheel karena harganya murah namun jika macet bisa merusak ujung input shaft transmisi.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Fusible Link (Main Fuse) & Warning Buzzer 24V',
    alias: 'Sekring Utama Dekat Aki & Buzzer Peringatan Tekanan Angin / Overheat',
    location: 'Fusible link di box kecil dekat aki/sasis; buzzer di balik meter cluster dashboard.',
    function: 'Fusible link melindungi seluruh kabel utama dari korsleting arus besar; buzzer memberi peringatan bunyi keras jika tekanan angin rendah (< 5 bar) atau mesin overheat.',
    symptoms: 'Seluruh kelistrikan mati total padahal aki penuh (fusible link putus), atau indikator angin rendah menyala tanpa bunyi alarm.',
    spec: 'Kapasitas fusible link utama: 60A – 100A (jangan pernah diganti menggunakan kawat tembaga biasa).',
    tips: 'Jika fusible link putus berulang kali, periksa jalur kabel besar B+ dari aki menuju alternator dan starter dari gesekan ke sasis.'
  },

     // ================= GELOMBANG 3: FUEL TANK, ALARM & KELISTRIKAN PENDUKUNG =================
  {
    cat: 'fuel',
    catName: 'Fuel & Common Rail',
    name: 'Fuel Tank, Breather Cap, Strainer & Fuel Sending Unit',
    alias: 'Tangki Solar, Tutup Pernapasan Tangki & Pelampung Amper Solar',
    location: 'Di samping sasis kiri/kanan; sending unit terpasang di bagian atas tangki solar.',
    function: 'Menampung cadangan bahan bakar, menjaga tekanan udara dalam tangki tetap seimbang (breather), dan membaca level solar ke meter cluster.',
    symptoms: 'Jarum solar di dashboard mati atau mentok penuh/kosong terus, mesin mati mendadak karena tangki vakum (terhisap kempis), atau saringan hisap dalam tangki mampet lumpur.',
    spec: 'Resistansi Fuel Sending Unit: Penuh (Full) ± 3–10 Ohm | Kosong (Empty) ± 100–110 Ohm.',
    tips: 'Jika mesin sering mati setelah jalan jauh dan tutup tangki terasa berat/berdesis saat dibuka, lubang pernapasan (breather) pada tutup tangki tersumbat.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Reverse Alarm, Reverse Switch & Air/Electric Horn 24V',
    alias: 'Alarm Mundur (Back Horn), Switch Mundur Transmisi & Klakson Angin/Elektrik',
    location: 'Reverse switch di atas boks transmisi; alarm mundur di sasis belakang; klakson di balik bumper/gril depan.',
    function: 'Memberikan peringatan suara keselamatan saat unit mundur atau beroperasi di area kerja/tambang.',
    symptoms: 'Lampu mundur dan alarm mundur tidak menyala saat gigi R masuk, atau klakson angin tidak bunyi padahal tangki angin penuh.',
    spec: 'Tegangan kerja 24V DC; pastikan selenoid katup klakson angin mendapat suplai angin dari sirkuit aksesoris.',
    tips: 'Di area tambang, reverse alarm dan rotary lamp adalah komponen wajib lulus P2H; cek kabel switch mundur di atas transmisi yang sering putus terkena lumpur.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Rotary Lamp, Work Lamp & Tail Lamp Assembly 24V',
    alias: 'Lampu Strobo / Rotary Kabin, Lampu Kerja & Lampu Stop Belakang',
    location: 'Rotary di atap kabin; lampu kerja di belakang kabin; tail lamp di ujung sasis belakang.',
    function: 'Penanda visibilitas unit di area operasional berdebu/malam hari serta lampu isyarat rem dan sein.',
    symptoms: 'Lampu belakang redup atau berkedip acak saat direm/sein (indikasi kabel massa/ground sasis berkarat), rotary mati.',
    spec: 'Gunakan bohlam/LED 24V; periksa sekring TAIL / STOP / HAZARD di fuse box kabin.',
    tips: '90% gangguan lampu belakang truk yang menyala bersamaan (disko) disebabkan baut massa (ground) ke sasis belakang berkarat atau kendor.'
  },
   // ================= GELOMBANG 2: REM PARKIR, TRAILER & KATUP ANGIN =================
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Hand Control Valve (Parking Brake Valve)',
    alias: 'Tuas Rem Tangan Angin / Katup Rem Parkir',
    location: 'Di dashboard atau konsol tengah kabin.',
    function: 'Membuang tekanan angin dari ruang pegas (spring chamber) brake chamber belakang agar pegas mengunci roda saat parkir.',
    symptoms: 'Rem parkir tidak mau mengunci saat tuas ditarik, tuas mental balik sendiri, atau angin mendesis terus dari belakang dashboard.',
    spec: 'Tekanan kerja cut-off darurat: otomatis mengunci jika tekanan tangki angin turun di bawah ± 3.5 – 4.0 bar.',
    tips: 'Jika karet O-ring spool di dalam hand valve aus, angin dari suplai akan bocor ke lubang exhaust saat posisi parkir atau jalan.'
  },
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Four-Circuit Protection Valve (Multi-Circuit Valve)',
    alias: 'Katup Pembagi 4 Jalur Angin / Safety Valve Tangki',
    location: 'Di sasis dekat tangki angin utama (setelah Air Dryer).',
    function: 'Membagi suplai angin ke sirkuit rem belakang, rem depan, rem parkir/trailer, dan aksesoris (klakson/PTO/transmisi) serta mengisolasi sirkuit yang bocor.',
    symptoms: 'Salah satu jarum tekanan angin (misal jarum 1 atau 2) tidak mau naik sama sekali sementara jarum lainnya penuh.',
    spec: 'Tekanan pembukaan katup (opening pressure): ± 5.5 – 6.5 bar.',
    tips: 'Jangan langsung memvonis kompresor lemah jika hanya satu sirkuit yang kosong; periksa katup check valve di dalam four-circuit valve.'
  },
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Load Sensing Proportioning Valve (LSPV)',
    alias: 'Katup Pembagi Tekanan Rem Sesuai Beban Muatan',
    location: 'Di sasis belakang di atas gardan, terhubung tuas pegas ke housing axle.',
    function: 'Mengatur besar tekanan angin ke rem roda belakang sesuai berat muatan bak agar roda belakang tidak mengunci (selip) saat truk kosong.',
    symptoms: 'Rem belakang terasa kurang pakem saat bermuatan penuh, atau roda belakang langsung ngepot/ngunci saat kosong.',
    spec: 'Panjang tuas link dan sudut lengan sensor harus sesuai standar tinggi sasis tanpa muatan.',
    tips: 'Di jalan tambang berlumpur, mekanisme tuas dan pegas LSPV sering macet berkarat sehingga katup tertahan di posisi kosong.'
  },

  // ================= GELOMBANG 2: ENGINE, PELUMASAN & MEKANIKAL =================
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Engine Oil Pump & Strainer (Saringan Kasar Oli)',
    alias: 'Pompa Oli Mesin & Saringan Karter',
    location: 'Di dalam karter oli (oil pan) bagian bawah blok mesin.',
    function: 'Menghisap oli dari karter dan memompanya bertekanan ke seluruh bearing kruk as, noken as, piston cooling jet, dan turbo.',
    symptoms: 'Tekanan oli rendah saat mesin panas, lampu peringatan oli menyala, atau suara mesin kasar/metal bunyi.',
    spec: 'Tekanan oli minimal saat idle (suhu kerja): > 1.0 bar | Putaran maksimal: 3.5 – 5.0 bar.',
    tips: 'Wajib bersihkan strainer oli setiap buka karter; lem gasket (sealant) berlebihan saat pasang karter sering terhisap menyumbat strainer.'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'PCV / Crankcase Breather & Oil Separator',
    alias: 'Selang Pernapasan Mesin / Pemisah Uap Oli',
    location: 'Di atas tutup klep (head cover) atau sisi blok mesin.',
    function: 'Membuang tekanan gas blow-by dari ruang engkol sekaligus memisahkan butiran oli agar tidak terbuang keluar.',
    symptoms: 'Oli mesin menetes deras dari selang pernapasan bawah, seal kruk as (front/rear crank seal) jebol akibat tekanan ruang mesin tinggi.',
    spec: 'Asap tipis putih transparan normal; jika asap pekat bertekanan tinggi menyembur, indikasi ring piston atau liner sudah aus.',
    tips: 'Pastikan selang breather tidak tertekuk atau tersumbat lumpur kering agar tekanan crankcase tidak mendorong oli keluar lewat dipstick.'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Engine Mounting (Depan & Belakang)',
    alias: 'Karet Dudukan Mesin',
    location: 'Di kanan-kiri blok mesin depan dan sisi kanan-kiri flywheel housing.',
    function: 'Menopang bobot mesin dan meredam getaran mesin agar tidak merambat ke sasis dan kabin.',
    symptoms: 'Getaran mesin terasa sangat kasar di kabin saat idle, mesin bergeser/menyentak keras saat start atau pindah gigi.',
    spec: 'Periksa keretakan karet dan kekencangan baut tembus engine mounting.',
    tips: 'Oli mesin atau solar yang sering menetes mengenai karet mounting akan mempercepat karet melunak dan robek.'
  },

  // ================= GELOMBANG 2: ELEKTRIK 24V & KABIN =================
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Battery 12V x 2 (Seri 24V), Battery Relay & Cut-Off Switch',
    alias: 'Aki 24 Volt, Relay Utama Aki & Saklar Pemutus Arus (LOTO)',
    location: 'Di box aki samping sasis kiri/kanan.',
    function: 'Menyimpan energi listrik 24V dan memutus arus utama secara elektrik maupun mekanis saat unit parkir atau diservis.',
    symptoms: 'Listrik kabin mati total, starter tidak berbunyi saat kunci diputar, atau satu aki cepat tekor/mendidih (tidak seimbang).',
    spec: 'Tegangan tiap aki 12.6V – 12.8V (total seri 25.2V – 25.6V mesin mati); berat jenis air aki: 1.260 – 1.280.',
    tips: 'Jangan pernah mengambil arus 12V (misal untuk tape/radio/lampu variasi) hanya dari salah satu aki saja karena membuat pengisian alternator timpang dan merusak kedua aki.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Wiper Motor, Wiper Link & Washer Pump 24V',
    alias: 'Dinamo Wiper, Batang Penghubung Wiper & Pompa Air Kaca',
    location: 'Di balik panel depan kabin (front lid) di bawah kaca depan.',
    function: 'Menggerakkan bilah penghapus kaca dan menyemprotkan air pembersih kaca depan.',
    symptoms: 'Wiper bergerak lambat atau macet di tengah kaca, wiper hanya jalan di kecepatan tinggi (intermittent mati), atau air semprotan mampet.',
    spec: 'Tegangan kerja motor 24V DC; periksa sekring WIPER 15A–20A di fuse box kabin.',
    tips: 'Bushing plastik pada batang wiper link sering aus atau lepas akibat beban lumpur tebal di kaca depan; lumasi engsel link dengan grease secara berkala.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'AC Compressor, Condenser & Blower Motor 24V',
    alias: 'Kompresor AC, Kondensor & Motor Blower Kabin',
    location: 'Kompresor di bracket mesin depan; kondensor di samping sasis/depan radiator; blower di bawah dashboard kiri.',
    function: 'Mendinginkan dan menyaring udara di dalam ruang kabin agar operator nyaman dan kaca tidak berembun saat hujan.',
    symptoms: 'AC hanya keluar angin panas, magnetic clutch kompresor tidak menempel, atau angin blower lemah.',
    spec: 'Tekanan Freon R134a normal: Low side ± 25–35 psi | High side ± 180–220 psi.',
    tips: 'Kisi-kisi kondensor AC yang tertutup lumpur kering menyebabkan tekanan high-side melonjak tinggi sehingga pressure switch memutus arus kompresor.'
  },

  // ================= GELOMBANG 2: KAKI-KAKI & TRANSMISI =================
  {
    cat: 'undercarriage',
    catName: 'Kaki-kaki & Gardan',
    name: 'Steering Column U-Joint & Steering Shaft',
    alias: 'Kopel Setir / Joint Batang Kemudi',
    location: 'Menghubungkan batang kemudi dari kabin turun ke input shaft steering gearbox.',
    function: 'Meneruskan putaran roda kemudi ke boks setir sekaligus menyesuaikan sudut saat kabin dijungkit.',
    symptoms: 'Setir terasa nyangkut/berat di titik putaran tertentu, atau ada bunyi oblak "tek-tek" saat setir digoyang kanan-kiri.',
    spec: 'Cross joint kecil pada kopel setir harus berputar lancar di kedua sumbu tanpa macet karat.',
    tips: 'Karena posisinya terbuka di bawah kabin, joint kopel setir sering berkarat terkena air dan lumpur; semprot penetrant dan lumasi rutin.'
  },
  {
    cat: 'trans',
    catName: 'Transmisi',
    name: 'Clutch Fork, Release Shaft & Cross Shaft Bushing',
    alias: 'Garpu Kopling & As Pembebas Kopling',
    location: 'Menembus sisi rumah kopling (bell housing) terhubung ke push-rod clutch booster.',
    function: 'Meneruskan dorongan dari clutch booster untuk menekan release bearing ke pegas matahari (clutch cover).',
    symptoms: 'Pedal kopling macet/tidak balik, bunyi berdecit keras saat kopling diinjak, atau garpu kopling patah/bengkok.',
    spec: 'Wajib beri grease tahan panas pada bushing as garpu kopling dan alur geser release bearing.',
    tips: 'Jika release bearing macet tidak berputar, ujung jari matahari (diaphragm spring) akan habis tergerus dalam waktu singkat.'
  },

  // ================= 1. FUEL & COMMON RAIL =================
  {
    cat: 'fuel',
    catName: 'Fuel & Common Rail',
    name: 'Supply Pump (High Pressure Fuel Pump)',
    alias: 'Bospom Common Rail / Pompa Solar Tekanan Tinggi (Denso HP3/HP4)',
    location: 'Sisi kiri blok mesin (digerakkan oleh timing gear).',
    function: 'Menghisap solar dari tangki melalui feed pump lalu menekan solar hingga tekanan sangat tinggi menuju pipa Common Rail.',
    symptoms: 'Mesin susah hidup (cranking panjang), low power saat menanjak bermuatan, tekanan rail aktual jauh di bawah target ECU.',
    spec: 'Tekanan Idle: ± 30–35 MPa | Beban Penuh: 160–180 MPa (1.600–1.800 bar).',
    tips: 'Pastikan jalur low-pressure (dari tangki ke feed pump) tidak buntu atau masuk angin sebelum memvonis supply pump.'
  },
  {
    cat: 'fuel',
    catName: 'Fuel & Common Rail',
    name: 'SCV (Suction Control Valve)',
    alias: 'Katup SCV / Solenoid Takaran Solar',
    location: 'Menempel pada bodi belakang/samping Supply Pump (soket 2 pin).',
    function: 'Mengatur volume solar yang masuk ke ruang plunger Supply Pump berdasarkan sinyal PWM dari ECU.',
    symptoms: 'RPM idle naik-turun (hunting), mesin brebet, tenaga drop mendadak lalu normal setelah kontak dimatikan, DTC P0087 / P0088.',
    spec: 'Resistansi kumparan normal: ± 1.9 – 2.3 Ohm (suhu 20°C).',
    tips: 'Sering macet karena kerak biodiesel B35/B40. Jika dilepas/diganti, wajib ganti O-ring baru dan lakukan SCV Learning via HINO DX.'
  },
  {
    cat: 'fuel',
    catName: 'Fuel & Common Rail',
    name: 'Common Rail Pipe & FRP Sensor',
    alias: 'Pipa Rail & Sensor Tekanan Solar (Fuel Rail Pressure Sensor)',
    location: 'Memanjang di sisi kiri atas kepala silinder; sensor FRP di ujung pipa rail (soket 3 pin).',
    function: 'Menampung solar bertekanan tinggi dan menjaga kestabilan tekanan; FRP sensor melapor tekanan aktual ke ECU.',
    symptoms: 'Mesin mati mendadak atau pincang parah, lampu Check Engine menyala, mesin gagal start jika sinyal FRP terputus.',
    spec: 'Tegangan sinyal FRP kontak ON (mesin mati): ± 1.0 V | Saat Idle: ± 1.3 – 1.5 V.',
    tips: 'Jangan pernah mengendurkan mur pipa injektor bertekanan tinggi saat mesin hidup (risiko cedera tembus kulit).'
  },
  {
    cat: 'fuel',
    catName: 'Fuel & Common Rail',
    name: 'PLV (Pressure Limiter Valve)',
    alias: 'Katup Pengaman Rail / Relief Valve Common Rail',
    location: 'Di ujung pipa Common Rail dengan selang balik (return) menuju tangki.',
    function: 'Membuka secara mekanis apabila tekanan di dalam rail melonjak berlebihan agar pipa tidak pecah.',
    symptoms: 'Mesin sama sekali tidak mau hidup (cranking normal tapi tidak ada pembakaran) karena tekanan rail bocor balik ke tangki.',
    spec: 'Bocor balik normal saat cranking/idle: 0 ml (harus kering/tidak menetes sama sekali).',
    tips: 'Lepas selang return PLV lalu cranking mesin. Jika solar memancar deras dari ujung PLV, katup sudah jebol dan wajib diganti.'
  },
  {
    cat: 'fuel',
    catName: 'Fuel & Common Rail',
    name: 'Fuel Injector (Common Rail Injector)',
    alias: 'Nosel Elektrik / Injektor J08E',
    location: 'Terpasang menembus head cover ke ruang bakar tiap silinder (6 silinder).',
    function: 'Menyemprotkan kabut solar bertekanan tinggi langsung ke ruang bakar sesuai durasi dan timing perintah ECU.',
    symptoms: 'Mesin pincang (silinder mati), asap putih/hitam tebal, suara ngelitik keras (knocking), atau susah start saat mesin panas.',
    spec: 'Resistansi solenoid: ± 0.4 – 1.0 Ohm | Uji Return 1 menit idle: maksimal ± 30–40 ml per silinder.',
    tips: 'Setiap penggantian injektor wajib input kode kompensasi (QR / ID Code 30 digit) ke ECU dan pasang washer tembaga baru.'
  },
  {
    cat: 'fuel',
    catName: 'Fuel & Common Rail',
    name: 'Sedimenter (Water Separator) & Primer Pump',
    alias: 'Filter Solar Bawah & Pompa Tangan (Hand Pump)',
    location: 'Terpasang di sasis kiri dekat tangki bahan bakar.',
    function: 'Menyaring kotoran kasar, memisahkan air dari solar, dan memompa manual untuk buang angin (air bleeding).',
    symptoms: 'Indikator water separator menyala di dashboard, mesin tersendat di tanjakan, pompa tangan terasa lembek.',
    spec: 'Kuras air melalui keran bawah setiap P2H harian sebelum unit beroperasi.',
    tips: 'Jika pompa tangan tidak mau keras saat dipompa, periksa seal O-ring baut bleeding atau membran pompa tangan yang bocor halus.'
  },
  {
    cat: 'fuel',
    catName: 'Fuel & Common Rail',
    name: 'Main Fuel Filter (Filter Solar Atas)',
    alias: 'Saringan Solar Halus (2–5 Mikron)',
    location: 'Di sisi kiri mesin sebelum masuk ke Supply Pump.',
    function: 'Menyaring partikel mikroskopis agar plunger Supply Pump dan lubang nozzle injektor tidak tergores.',
    symptoms: 'Tenaga mesin tertahan di RPM tinggi (> 1.800 RPM), muncul DTC P0087.',
    spec: 'Interval ganti: setiap 10.000 km / 250 HM (lebih cepat di area tambang berdebu).',
    tips: 'Jangan menuang solar langsung ke lubang tengah filter baru tanpa disaring karena kotoran langsung masuk ke sisi bersih.'
  },

  // ================= 2. HIDROLIK & POWER STEERING =================
  {
    cat: 'hydraulic',
    catName: 'Hidrolik & Steering',
    name: 'High Pressure Hydraulic Hose & Swivel Joint',
    alias: 'Selang Hidrolik Tekanan Tinggi & Sambungan Putar',
    location: 'Jalur dari pompa hidrolik ke control valve dan silinder hoist bak dump.',
    function: 'Menyalurkan oli hidrolik bertekanan tinggi secara fleksibel mengikuti pergerakan bak dump.',
    symptoms: 'Oli hidrolik menyembur keluar dari selang pecah/retak, tekanan angkat bak lemah, selang bergesekan dengan sasis.',
    spec: 'Gunakan selang standar SAE 100R2AT (2 kawat baja) atau 4SP sesuai tekanan kerja pompa.',
    tips: 'Pasang pelindung selang (spiral guard) di titik yang rawan bergesekan dengan besi sasis atau kopel.'
  },
  {
    cat: 'hydraulic',
    catName: 'Hidrolik & Steering',
    name: 'Power Steering Pump (Vane Pump)',
    alias: 'Pompa Power Steering',
    location: 'Menempel di timing gear housing mesin (digerakkan roda gigi mesin).',
    function: 'Menyuplai tekanan oli hidrolik ke steering gearbox agar kemudi ringan saat belok membawa beban berat.',
    symptoms: 'Setir terasa berat saat RPM rendah/idle namun ringan saat digas, terdengar bunyi mendengung (whining) dari pompa.',
    spec: 'Tekanan relief maksimal: ± 130 – 150 bar | Fluida: ATF Dexron II / III.',
    tips: 'Cek saringan halus di dalam tabung oli power steering; jika mampet, pompa mengalami kavitasi dan cepat aus.'
  },
  {
    cat: 'hydraulic',
    catName: 'Hidrolik & Steering',
    name: 'Steering Gearbox (Recirculating Ball) & Pitman Arm',
    alias: 'Worm Setir / Boks Setir Hidrolik',
    location: 'Di ujung bawah batang kemudi pada sasis depan kanan.',
    function: 'Mengubah gerakan putar roda kemudi dengan bantuan tekanan hidrolik menjadi gerakan ayun Pitman Arm ke drag link.',
    symptoms: 'Setir memiliki jarak bebas (oblak/speling) terlalu banyak, oli rembes dari seal sektor shaft bawah, kemudi menarik ke satu sisi.',
    spec: 'Free play roda kemudi maksimal: ± 25 – 40 mm pada lingkar kemudi.',
    tips: 'Penyetelan baut adjuster di atas boks setir hanya dilakukan pada posisi roda depan lurus; jangan terlalu kencang agar setir mau balik sendiri.'
  },
  {
    cat: 'hydraulic',
    catName: 'Hidrolik & Steering',
    name: 'PTO (Power Take-Off) & Hydraulic Gear Pump Dump',
    alias: 'PTO Transmisi & Pompa Hidrolik Bak Dump',
    location: 'Menempel di sisi samping/bawah gearbox transmisi, terhubung langsung atau via kopel kecil ke pompa hidrolik.',
    function: 'Mengambil putaran dari gigi transmisi (digerakkan solenoid angin) untuk memutar pompa hidrolik pengangkat bak dump.',
    symptoms: 'Bak dump tidak mau naik sama sekali saat tuas diaktifkan, bunyi gigi kasar saat PTO masuk, atau oli hidrolik lambat naik.',
    spec: 'Tekanan kerja hidrolik dump truck standar: ± 170 – 210 bar.',
    tips: 'Pastikan kopling diinjak penuh 3–5 detik sebelum mengaktifkan saklar PTO agar gigi transmisi berhenti berputar dan tidak rompal.'
  },
  {
    cat: 'hydraulic',
    catName: 'Hidrolik & Steering',
    name: 'Hydraulic Control Valve & Hoist Cylinder (Dump)',
    alias: 'Katup Kontrol Bak & Silinder Hidrolik Dump (Teleskopik / Gunting)',
    location: 'Di sasis tengah di bawah bak dump.',
    function: 'Control valve mengatur arah aliran oli (Naik / Tahan / Turun), sedangkan silinder hoist mendorong bak terangkat.',
    symptoms: 'Bak dump turun sendiri perlahan saat posisi Hold (internal leak seal piston), oli bocor di batang as krom silinder, atau bak turun terlalu cepat/membanting.',
    spec: 'Periksa kondisi batang as krom (rod) dari baret/karat dan cek limit valve pemutus otomatis saat bak mencapai sudut maksimal.',
    tips: 'Jangan pernah bekerja di bawah bak dump yang terangkat tanpa memasang batang penyangga pengaman (safety prop / ganjal besi).'
  },
  {
    cat: 'hydraulic',
    catName: 'Hidrolik & Steering',
    name: 'Hydraulic Tank, Return Filter & Breather',
    alias: 'Tangki Oli Hidrolik & Saringan Balik',
    location: 'Di samping sasis di belakang kabin.',
    function: 'Menampung cadangan oli hidrolik, mendinginkan oli, dan menyaring gram logam sebelum oli kembali ke tangki.',
    symptoms: 'Oli hidrolik berbusa (tercampur udara/air), suhu tangki terlalu panas, pompa hidrolik berisik.',
    spec: 'Gunakan oli hidrolik ISO VG 46 atau VG 68 sesuai spesifikasi karoseri; bersihkan breather cap secara berkala.',
    tips: 'Oli hidrolik berwarna putih susu menandakan tercampur air (biasanya masuk lewat seal wiper silinder atau breather tutup tangki).'
  },

  // ================= 3. KELISTRIKAN 24V & SENSOR =================
   {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Accelerator Pedal Position Sensor (APS)',
    alias: 'Sensor Pedal Gas Elektrik (Main & Sub)',
    location: 'Menyatu di bagian atas unit pedal gas di dalam kabin.',
    function: 'Mengubah sudut injakan pedal gas menjadi sinyal tegangan ganda (APS1 & APS2) menuju ECU.',
    symptoms: 'Pedal gas tidak merespons (RPM hanya bertahan di idle/fast idle ±1.000 RPM), lampu Check Engine menyala (DTC P2122 / P2127).',
    spec: 'Tegangan sinyal lepas pedal: APS1 ± 0.7–0.9 V, APS2 ± 1.5–1.7 V (naik linear saat diinjak).',
    tips: 'Hindari menyemprot air bertekanan tinggi ke area bawah dashboard/pedal gas saat mencuci kabin.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Vehicle Speed Sensor (VSS)',
    alias: 'Sensor Kilometer / Sensor Kecepatan Transmisi',
    location: 'Di bagian rumah output belakang (tail housing) transmisi.',
    function: 'Membaca putaran output shaft transmisi untuk mengirim data kecepatan ke speedometer dan ECU.',
    symptoms: 'Jarum speedometer mati (0 km/jam), odometer tidak jalan, atau sistem pembatas kecepatan / exhaust brake terganggu.',
    spec: 'Tipe pulse generator 3 kabel (Power 24V/12V, Ground, dan Signal pulse).',
    tips: 'Periksa kondisi kabel di sekitar sasis transmisi; sering putus akibat gesekan atau tertarik ranting/lumpur.'
  },

  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Accelerator Pedal Position Sensor (APS)',
    alias: 'Sensor Pedal Gas Elektrik (Main & Sub)',
    location: 'Menyatu di bagian atas unit pedal gas di dalam kabin.',
    function: 'Mengubah sudut injakan pedal gas menjadi sinyal tegangan ganda (APS1 & APS2) menuju ECU.',
    symptoms: 'Pedal gas tidak merespons (RPM hanya bertahan di idle/fast idle ±1.000 RPM), lampu Check Engine menyala (DTC P2122 / P2127).',
    spec: 'Tegangan sinyal lepas pedal: APS1 ± 0.7–0.9 V, APS2 ± 1.5–1.7 V (naik linear saat diinjak).',
    tips: 'Hindari menyemprot air bertekanan tinggi ke area bawah dashboard/pedal gas saat mencuci kabin.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Vehicle Speed Sensor (VSS)',
    alias: 'Sensor Kilometer / Sensor Kecepatan Transmisi',
    location: 'Di bagian rumah output belakang (tail housing) transmisi.',
    function: 'Membaca putaran output shaft transmisi untuk mengirim data kecepatan ke speedometer dan ECU.',
    symptoms: 'Jarum speedometer mati (0 km/jam), odometer tidak jalan, atau sistem pembatas kecepatan / exhaust brake terganggu.',
    spec: 'Tipe pulse generator 3 kabel (Power 24V/12V, Ground, dan Signal pulse).',
    tips: 'Periksa kondisi kabel di sekitar sasis transmisi; sering putus akibat gesekan atau tertarik ranting/lumpur.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Intake Air Heater (Glow Grid) & Heater Relay',
    alias: 'Pemanas Udara Masuk & Relay Pemanas',
    location: 'Di pipa intake manifold sebelum masuk ke blok silinder; relay terpasang di sasis/kompartemen mesin.',
    function: 'Memanaskan udara hisap saat suhu mesin dingin agar solar mudah terbakar saat start pagi hari.',
    symptoms: 'Mesin susah hidup di pagi hari dengan asap putih tebal berbau solar mentah, indikator glow di dashboard berkedip.',
    spec: 'Arus kerja sangat besar (50–80 Ampere); periksa sekring utama (fusible link) heater.',
    tips: 'Jika relay pemanas macet (lengket ON terus), aki 24V akan cepat tekor dan elemen pemanas bisa terbakar.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'CKP Sensor (Crankshaft Position Sensor)',
    alias: 'Sensor Putaran Kruk As / Sensor Flywheel',
    location: 'Di bagian atas/samping rumah flywheel (bell housing).',
    function: 'Membaca putaran dan sudut poros engkol untuk menentukan waktu penginjeksian solar.',
    symptoms: 'Mesin mati mendadak saat jalan, tidak mau hidup saat di-starter (jarum RPM diam saat cranking), muncul DTC P0335.',
    spec: 'Resistansi tipe induktif: ± 110 – 160 Ohm | Celah udara (air gap): ± 0.5 – 1.5 mm.',
    tips: 'Serbuk gram besi dari kampas kopling sering menempel di ujung magnet sensor CKP; bersihkan ujungnya sebelum mengganti sensor.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'CMP Sensor (Camshaft Position Sensor)',
    alias: 'Sensor Noken As / Sensor Top Silinder 1',
    location: 'Di rumah roda gigi depan (timing gear case) atau bagian kepala silinder.',
    function: 'Mengidentifikasi posisi langkah kompresi silinder nomor 1 (TDC) untuk sinkronisasi dengan sensor CKP.',
    symptoms: 'Mesin cranking agak lama baru mau hidup (ECU mencari sinkronisasi), muncul DTC P0340.',
    spec: 'Periksa tegangan referensi 5V dari ECU dan kontinuitas kabel sinyal.',
    tips: 'Jika CKP dan CMP putus bersamaan, ECU tidak akan memerintahkan injektor menyemprot sama sekali.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Boost Pressure & IAT Sensor (MAP Sensor)',
    alias: 'Sensor Tekanan Turbo & Suhu Udara Masuk',
    location: 'Terpasang di pipa intake manifold setelah intercooler.',
    function: 'Membaca tekanan udara dorongan turbocharger agar ECU menyesuaikan volume solar secara proporsional.',
    symptoms: 'Tenaga mesin ngempos (tidak ada jambakan turbo), asap hitam berkurang drastis karena suplai solar dibatasi ECU.',
    spec: 'Tegangan sinyal kontak ON (mesin mati): ± 1.0 – 1.3 V (tekanan atmosfer).',
    tips: 'Lubang sensor sering buntu oleh lumpur oli dari uap breather mesin; semprot dengan contact cleaner (jangan dicolok kawat).'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'ECT Sensor (Water Temperature) & Oil Pressure Switch',
    alias: 'Sensor Suhu Air Radiator & Switch Oli Mesin',
    location: 'ECT di rumah thermostat depan; Oil Pressure Switch di galeri oli utama blok mesin.',
    function: 'ECT mengirim data suhu mesin ke ECU dan meter cluster; Oil Pressure Switch memicu lampu peringatan tekanan oli rendah.',
    symptoms: 'Jarum suhu tidak naik atau mentok merah terus, kipas/ECU masuk mode overheat (derating), lampu oli menyala saat idle panas.',
    spec: 'Resistansi ECT dingin (20°C): ± 2.0 – 3.0 kOhm | Panas (80°C): ± 0.3 – 0.4 kOhm.',
    tips: 'Jangan abaikan lampu oli berkedip saat idle; ukur tekanan oli aktual menggunakan mechanical pressure gauge di galeri blok.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Alternator 24V & IC Regulator',
    alias: 'Dinamo Ampere / Dinamo Cas 24 Volt',
    location: 'Di sisi kanan depan mesin, digerakkan oleh V-belt.',
    function: 'Mengisi ulang kedua aki 12V (rangkaian seri 24V) dan menyuplai seluruh kebutuhan listrik ECU, sensor, dan lampu.',
    symptoms: 'Lampu indikator baterai menyala di dashboard, tegangan drop di bawah 24V sehingga ECU error, atau overcharge (>30V) merusak komponen elektrik.',
    spec: 'Tegangan pengisian normal mesin hidup: 27.5V – 28.8V DC.',
    tips: 'Dilarang keras melepas terminal aki saat mesin hidup untuk mengetes alternator karena lonjakan tegangan (load dump) akan membakar ECU.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Motor Starter 24V & Starter Relay',
    alias: 'Dinamo Starter & Switch/Relay Starter',
    location: 'Di sisi kanan bawah blok mesin menempel pada flywheel.',
    function: 'Memutar flywheel mesin pada putaran awal agar tercapai tekanan kompresi pembakaran.',
    symptoms: 'Hanya terdengar bunyi "cetek" tanpa memutar mesin, starter berputar kosong (bendix aus), atau putaran starter berat.',
    spec: 'Tegangan aki saat cranking: minimal bertahan di atas 19.5V – 20V.',
    tips: 'Cek tegangan pada terminal 50 (kabel kecil) di solenoid starter saat kunci diputar START; jika ada 24V tapi tidak berputar, solenoid/carbon brush aus.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Engine ECU & Main Relay / Fuse Box',
    alias: 'Komputer Mesin & Kotak Sekring / Relay Utama',
    location: 'Di dalam kabin sisi penumpang (dashboard bawah/samping) atau box tertutup di sasis.',
    function: 'Otak pengendali seluruh sistem injeksi bahan bakar, pembacaan sensor, regenerasi DPR, dan pembatas putaran mesin.',
    symptoms: 'Lampu Check Engine tidak menyala sama sekali saat kunci kontak ON (ECU tidak mendapat suplai daya), mesin mati total.',
    spec: 'Suplai daya masuk ke pin B+ ECU: 24V DC (periksa sekring ENGINE, MAIN RELAY, dan massa/ground bodi ke sasis).',
    tips: 'Sebelum melakukan pengelasan listrik (welding) pada sasis atau bak dump, wajib lepas kedua terminal aki dan soket ECU.'
  },
  {
    cat: 'elec',
    catName: 'Elektrik 24V & Sensor',
    name: 'Exhaust Brake Solenoid & Combination Switch',
    alias: 'Selenoid Rem Gas Buang / Rem Angin Knalpot',
    location: 'Tuas di sebelah kiri setir; selenoid angin terpasang di sasis dekat silinder katup knalpot.',
    function: 'Menutup katup kupu-kupu di pipa knalpot dan memutus suplai solar saat tuas diaktifkan untuk membantu pengereman di turunan.',
    symptoms: 'Exhaust brake tidak berfungsi saat tuas ditarik (padahal pedal gas & kopling dilepas), atau katup knalpot macet tertutup sehingga mesin ngempos.',
    spec: 'Syarat kerja: Tuas ON + Pedal Gas lepas (Idle switch ON) + Pedal Kopling lepas (Clutch switch ON) + Gigi masuk.',
    tips: 'Jika exhaust brake mati, periksa switch di bawah pedal kopling dan pedal gas terlebih dahulu sebelum membongkar selenoid.'
  },

  // ================= 4. KAKI-KAKI, GARDAN & SUSPENSI =================
     {
    cat: 'undercarriage',
    catName: 'Kaki-kaki & Gardan',
    name: 'Cabin Tilting Pump, Cylinder & Cabin Mounting',
    alias: 'Pompa Jungkit Kabin, Silinder Jungkit & Karet Dudukan Kabin',
    location: 'Pompa di belakang kabin sisi kanan; silinder dan mounting di bawah kabin depan-belakang.',
    function: 'Mengangkat kabin untuk akses servis mesin dan meredam getaran sasis ke ruang kabin.',
    symptoms: 'Kabin tidak mau terangkat atau turun sendiri saat dipompa, bunyi jedug keras di kabin saat melewati jalan rusak.',
    spec: 'Gunakan oli hidrolik ATF / ISO VG 32 pada pompa jungkit; pastikan safety lock pengait kabin terkunci rapat.',
    tips: 'Selalu pasang pen pengaman (safety pin) pada batang penyangga kabin sebelum bekerja di atas mesin.'
  },

    {
    cat: 'undercarriage',
    catName: 'Kaki-kaki & Gardan',
    name: 'Front Shock Absorber & Stabilizer Bar Bushing',
    alias: 'Sokbreker Depan & Karet Stabilizer',
    location: 'Terpasang antara sasis depan dan as roda depan (front axle).',
    function: 'Meredam ayunan pegas daun depan dan menjaga kestabilan kabin saat menikung atau mengerem mendadak.',
    symptoms: 'Bagian depan truk memantul berlebihan (limbung), oli merembes di tabung shock, bunyi gluduk di bawah lantai kabin.',
    spec: 'Ganti berpasangan (kiri dan kanan) jika daya redam sudah lemah atau bocor oli.',
    tips: 'Periksa juga kondisi karet bushing mata shock atas dan bawah; sering pecah lebih dulu sebelum tabungnya bocor.'
  },
  {
    cat: 'undercarriage',
    catName: 'Kaki-kaki & Gardan',
    name: 'Center Bearing & Cross Joint (Universal Joint)',
    alias: 'Lahar Gantung & Simpang Empat Kopel',
    location: 'Sepanjang poros kopel (propeller shaft) dari transmisi menuju gardan.',
    function: 'Menopang poros kopel panjang dan meneruskan putaran pada sudut yang berubah-ubah saat suspensi bekerja.',
    symptoms: 'Getaran hebat di bawah kabin/sasis saat akselerasi, bunyi "klotok" nyaring saat mulai jalan atau pindah maju-mundur.',
    spec: 'Tidak boleh ada kelonggaran radial pada karet/bearing gantung maupun mangkok cross joint.',
    tips: 'Saat memasang ulang sambungan kopel, pastikan tanda panah (yoke phasing) sejajar satu garis agar putaran kopel seimbang.'
  },
  {
    cat: 'undercarriage',
    catName: 'Kaki-kaki & Gardan',
    name: 'Differential Assembly & Inter-Axle Differential Lock',
    alias: 'Gardan (Roda Gila/Crown Wheel-Pinion) & Kunci Gardan (6x4)',
    location: 'Di tengah housing axle belakang (gardan depan-belakang pada tipe 6x4).',
    function: 'Mereduksi putaran akhir, membagi torsi ke roda kiri-kanan, dan mengunci putaran antar-gardan saat melewati jalan lumpur licin.',
    symptoms: 'Suara dengung kasar dari gardan saat melaju, gigi differential rontok, atau lampu indikator Diff-Lock tidak menyala/macet.',
    spec: 'Oli gardan: SAE 90 / 85W-140 API GL-5 | Pastikan breather gardan di atas housing bersih.',
    tips: 'Inter-axle lock hanya boleh diaktifkan saat unit berhenti atau melaju lurus pelan di lumpur; matikan segera saat masuk jalan keras/berbelok.'
  },
  {
    cat: 'undercarriage',
    catName: 'Kaki-kaki & Gardan',
    name: 'Wheel Hub Seal, Wheel Bearing & Axle Shaft',
    alias: 'Sil Roda, Laher Roda & As Roda Belakang (Full Floating)',
    location: 'Di dalam tromol roda depan dan belakang.',
    function: 'Menopang beban berat kendaraan pada poros roda dan menahan oli gardan/grease agar tidak keluar ke kampas rem.',
    symptoms: 'Oli gardan merembes membasahi ban dalam dan kampas rem (rem blong), roda kocak saat didongkrak, atau as roda puntir/patah.',
    spec: 'Setel mur pengunci bearing roda hingga seret lalu kendurkan 1/6 – 1/4 putaran agar roda berputar bebas tanpa speling.',
    tips: 'Breather gardan yang tersumbat lumpur membuat tekanan uap panas mendorong oli keluar lewat wheel hub seal walaupun seal baru diganti.'
  },
  {
    cat: 'undercarriage',
    catName: 'Kaki-kaki & Gardan',
    name: 'King Pin, Tie Rod End & Drag Link',
    alias: 'Pen Roda Depan, Terod & Batang Kemudi',
    location: 'Pada poros as roda depan (Front Axle I-Beam).',
    function: 'King pin menjadi poros belok knuckle roda depan; tie rod dan drag link meneruskan gerakan belok ke roda kiri dan kanan.',
    symptoms: 'Ban depan makan sebelah (aus tidak rata), setir goyang/lari ke kiri-kanan saat mengerem, bunyi gluduk di jalan berbatu.',
    spec: 'Wajib pompa grease pada nipple king pin atas-bawah setiap servis berkala agar tidak macet berkarat.',
    tips: 'Jika nipple grease king pin mampet, dongkrak as depan agar beban roda terangkat sehingga grease baru bisa menembus celah bushing.'
  },
  {
    cat: 'undercarriage',
    catName: 'Kaki-kaki & Gardan',
    name: 'Leaf Spring, Center Bolt & U-Bolt',
    alias: 'Per Daun, Baut Tengah Per & Baut Begel Gardan',
    location: 'Suspensi depan dan belakang (tipe multi-leaf / trunnion).',
    function: 'Meredam guncangan jalan dan menahan beban muatan kendaraan.',
    symptoms: 'Unit miring ke satu sisi, daun per patah, atau gardan bergeser miring (dog-tracking) karena center bolt putus atau U-bolt kendor.',
    spec: 'Lakukan pengencangan ulang (re-torque) mur U-bolt setelah 1.000 km pertama pemasangan per baru.',
    tips: 'Gunakan kunci momen/pipa panjang secara menyilang saat mengencangkan mur U-bolt agar tekanan merata.'
  },
  {
    cat: 'undercarriage',
    catName: 'Kaki-kaki & Gardan',
    name: 'Torque Rod & Trunnion Shaft Bushing',
    alias: 'Batang Penahan Gardan & Bushing Dudukan Per Belakang (6x4)',
    location: 'Pada sistem suspensi trunnion belakang (unit dump truck / tronton).',
    function: 'Menjaga jarak dan kelurusan antara gardan tengah dan gardan belakang serta menahan puntiran torsi saat menanjak/mengerem.',
    symptoms: 'Ban belakang cepat habis tidak rata, bunyi benturan keras saat akselerasi awal atau mengerem mendadak.',
    spec: 'Karet bushing torque rod harus utuh menempel pada selongsong besinya tanpa sobek.',
    tips: 'Kencangkan baut pengikat torque rod pada posisi unit menapak rata di tanah (beban normal), bukan saat tergantung di dongkrak.'
  },

  // ================= 5. AIR BRAKE & KOPLING =================
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Air Compressor (Kompresor Angin)',
    alias: 'Kompresor Rem (Single/Twin Cylinder)',
    location: 'Menempel di timing gear housing sisi kiri mesin, didinginkan air radiator dan oli mesin.',
    function: 'Menghasilkan udara bertekanan untuk mengisi tabung angin rem dan sistem kopling.',
    symptoms: 'Jarum tekanan angin di dashboard sangat lambat naik saat mesin hidup, atau oli mesin ikut masuk ke jalur tabung angin.',
    spec: 'Pengisian dari 0 ke 8 bar normalnya memakan waktu < 3–4 menit pada putaran menengah.',
    tips: 'Cek pipa discharge (pipa besi keluar dari kompresor); jika penuh kerak karbon atau oli basah, ring piston kompresor sudah aus.'
  },
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Air Dryer & Governor (Purge Valve)',
    alias: 'Pengering Angin & Otomatis Buang Angin (Tembakan Angin)',
    location: 'Di sasis bagian tengah/depan sebelum masuk ke tangki angin utama.',
    function: 'Menyaring uap air dan oli dari kompresor menggunakan desiccant cartridge serta membuang kelebihan tekanan saat penuh.',
    symptoms: 'Tidak terdengar suara "pssht" tembakan angin saat tekanan penuh, atau angin terus bocor keluar dari lubang pembuangan bawah.',
    spec: 'Tekanan Cut-Out (buang): ± 8.0 – 8.5 bar | Tekanan Cut-In (isi ulang): ± 6.5 – 7.0 bar.',
    tips: 'Jika membuka keran buang tangki angin keluar banyak air berlumpur/oli, cartridge Air Dryer sudah jenuh dan wajib diganti.'
  },
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Dual Brake Valve (Foot Brake Valve)',
    alias: 'Master Rem Bawah Pedal / Katup Rem Kaki',
    location: 'Di bawah lantai kabin tepat di bawah pedal rem.',
    function: 'Mengatur besarnya tekanan angin yang dikirim ke sirkuit rem depan dan belakang sesuai kedalaman injakan pedal rem.',
    symptoms: 'Angin mendesis terus dari bawah pedal rem saat pedal dilepas atau diinjak, rem kurang responsif.',
    spec: 'Sirkuit primer (belakang) dan sekunder (depan) terpisah demi keamanan jika salah satu jalur bocor.',
    tips: 'Debu dan pasir dari sepatu driver sering masuk ke boot karet plunger pedal rem; bersihkan dan lumasi dengan silicone grease.'
  },
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Brake Chamber (Spring Brake / Maxi Brake)',
    alias: 'Tabung Rem Roda / Boster Rem Roda',
    location: 'Di setiap roda (depan tipe single chamber; belakang tipe double/spring chamber untuk rem parkir).',
    function: 'Mengubah tekanan udara menjadi dorongan mekanis tuas slack adjuster untuk mengembangkan kampas rem.',
    symptoms: 'Rem roda belakang mengunci saat tekanan angin drop, atau terdengar angin mendesis keras dari roda saat mengerem / handbrake dilepas.',
    spec: 'Langkah push-rod normal saat pengereman: ± 25 – 40 mm.',
    tips: 'Untuk darurat memindahkan unit saat angin habis dan rem terkunci, kendurkan baut release (caging bolt) di bagian belakang chamber.'
  },
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Relay Valve & Quick Release Valve',
    alias: 'Katup Pembagi Angin Rem Belakang',
    location: 'Di sasis bagian belakang dekat gardan.',
    function: 'Mempercepat distribusi udara dari tangki ke brake chamber roda belakang dan mempercepat pembuangan udara saat pedal rem dilepas.',
    symptoms: 'Rem belakang telat menggigit atau lambat melepas (rem nyeret/tromol panas), angin bocor dari exhaust port valve.',
    spec: 'Kebocoran maksimal yang diizinkan: 0 bar.',
    tips: 'Kotoran karat dari tangki sering mengganjal diafragma karet di dalam relay valve; dapat dibersihkan atau diganti repair kit.'
  },
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Clutch Booster & Master Kopling Atas',
    alias: 'Boster Kopling Bawah & Sentral Kopling Atas',
    location: 'Master atas di depan pedal kopling; Clutch Booster di sisi kiri rumah kopling transmisi.',
    function: 'Meringankan tekanan pedal kopling dengan menggabungkan tekanan minyak rem (hidrolik) dan tekanan angin.',
    symptoms: 'Pedal kopling terasa sangat keras, gigi susah masuk (krek), atau angin mendesis di area transmisi saat kopling diinjak.',
    spec: 'Free play push-rod fork kopling: ± 3 – 5 mm | Minyak rem: DOT 3 / DOT 4.',
    tips: 'Jika minyak rem di tabung atas cepat habis tanpa ada tetesan di luar, berarti seal hidrolik clutch booster bocor masuk ke ruang angin.'
  },
  {
    cat: 'brake',
    catName: 'Air Brake & Kopling',
    name: 'Slack Adjuster & Brake Lining (Kampas Rem)',
    alias: 'Stelan Rem Roda & Kampas Rem Tromol',
    location: 'Di poros S-Cam setiap roda.',
    function: 'Mengatur celah antara kampas rem dan tromol serta memutar S-Cam saat pengereman.',
    symptoms: 'Rem terasa dalam (kurang pakem) meski tekanan angin penuh, atau roda macet karena stelan terlalu rapat.',
    spec: 'Celah kampas ke tromol: ± 0.4 – 0.6 mm (putar stelan hingga mentok lalu kendurkan 2–3 klik).',
    tips: 'Cek ketebalan kampas rem melalui lubang inspeksi di backing plate tromol sebelum paku keling menggores tromol.'
  },

  // ================= 6. ENGINE & COOLING SYSTEM =================
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Injector Copper Washer & O-Ring Seal',
    alias: 'Ring Tembaga Nosel & Seal Karet Injektor',
    location: 'Ujung bawah dan bodi tengah injektor di dalam lubang cylinder head.',
    function: 'Ring tembaga menahan tekanan kompresi ruang bakar; O-ring mencegah oli mesin masuk ke jalur bahan bakar atau sebaliknya.',
    symptoms: 'Oli mesin bertambah banyak dan encer berbau solar (fuel dilution), asap putih pedih di mata, atau injektor macet lengket saat dicabut.',
    spec: 'Wajib ganti baru (sekali pakai) setiap kali injektor dicabut dari cylinder head.',
    tips: 'Bersihkan dudukan dasar lubang injektor dari kerak karbon sebelum memasang ring tembaga baru, dan jangan pasang ring ganda.'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Air Cleaner (Outer & Inner Element) & Vacuator Valve',
    alias: 'Filter Udara Luar-Dalam & Katup Karet Pembuang Debu',
    location: 'Di dalam tabung rumah filter udara (air cleaner housing) di samping sasis/kabin.',
    function: 'Menyaring debu dan partikel kasar sebelum udara dihisap oleh turbocharger.',
    symptoms: 'Indikator dust indicator berubah merah, tenaga berat, asap hitam pekat, atau kompresor wheel turbo terkikis debu.',
    spec: 'Inner filter (safety element) tidak boleh disemprot angin bertekanan; langsung ganti baru jika sudah kotor.',
    tips: 'Pastikan karet vacuator valve (mulut bebek) di bawah tabung filter tidak sobek atau hilang agar debu terbuang otomatis.'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Valve Clearance (Celah Klep Intake & Exhaust)',
    alias: 'Stelan Klep / Rocker Arm & Valve Lash J08E',
    location: 'Di bawah tutup klep (cylinder head cover) bagian atas mesin.',
    function: 'Mengatur waktu dan bukaan katup hisap (intake) serta katup buang (exhaust) agar kompresi dan pembakaran optimal.',
    symptoms: 'Suara mesin kasar/ngelitik keras dari bagian atas (head), tenaga loyo, asap hitam, atau susah hidup saat mesin dingin.',
    spec: 'Celah dingin (Cold): Intake = 0.30 mm (0.012 in) | Exhaust = 0.45 mm (0.018 in).',
    tips: 'Lakukan penyetelan pada posisi TOP kompresi silinder 1 dan silinder 6 secara bergantian (firing order J08E: 1-4-2-6-3-5).'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Turbocharger & Intercooler',
    alias: 'Turbo & Pendingin Udara Masuk',
    location: 'Turbo di sisi kanan exhaust manifold; Intercooler di depan radiator.',
    function: 'Memampatkan udara masuk menggunakan energi gas buang lalu mendinginkannya di intercooler agar kepadatan oksigen meningkat.',
    symptoms: 'Tenaga mesin loyo, asap hitam tebal, suara siulan melengking kasar, atau oli mesin bocor masuk ke selang intake.',
    spec: 'End play (speling aksial) poros turbin: maksimal < 0.1 mm (tidak boleh bergeser maju-mundur).',
    tips: 'Biasakan mesin idle 1–2 menit sebelum dimatikan setelah kerja berat agar putaran turbin turun dan pelumasan oli tidak terputus mendadak.'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Radiator, Water Pump & Thermostat',
    alias: 'Radiator, Pompa Air & Katup Pengatur Suhu Air',
    location: 'Di bagian depan mesin.',
    function: 'Mensirkulasikan dan mendinginkan cairan coolant mesin agar suhu kerja tetap stabil di kisaran ideal.',
    symptoms: 'Suhu mesin naik mendekati zona merah (overheat) saat menanjak, air radiator menyembur dari reservoir, atau air menetes dari lubang weep hole water pump.',
    spec: 'Thermostat mulai membuka pada suhu: ± 76.5°C – 82°C | Tutup radiator: 0.9 bar.',
    tips: 'Jangan melepas thermostat secara permanen karena sirkulasi air terlalu cepat justru membuat air tidak sempat didinginkan di kisi radiator.'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Viscous Fan Clutch & V-Belt',
    alias: 'Kipas Silikon / Kopling Kipas & Tali Kipas',
    location: 'Menempel di puli water pump depan mesin.',
    function: 'Mengatur kecepatan putaran kipas radiator berdasarkan suhu udara panas yang melewati radiator menggunakan cairan silikon.',
    symptoms: 'Mesin overheat saat jalan pelan/macet atau menanjak karena kipas berputar lemah (tidak terdengar suara deru angin kipas saat mesin panas).',
    spec: 'Defleksi/kelenturan V-belt saat ditekan: ± 10 – 15 mm.',
    tips: 'Saat mesin panas dan dimatikan, putar daun kipas dengan tangan; kipas harus terasa berat/tertahan, bukan berputar los ringan.'
  },
  {
    cat: 'engine',
    catName: 'Engine & Cooling',
    name: 'Engine Oil Cooler & Oil Relief Valve',
    alias: 'Pendingin Oli Mesin & Katup Pengatur Tekanan Oli',
    location: 'Di sisi kiri/kanan blok mesin menyatu dengan rumah filter oli.',
    function: 'Menjaga suhu kekentalan oli mesin dengan menukar panas ke cairan radiator serta membatasi tekanan oli maksimal.',
    symptoms: 'Oli mesin tercampur air radiator (berubah warna menjadi seperti kopi susu di radiator maupun stik oli).',
    spec: 'Tekanan oli mesin normal saat panas: Idle > 1.0 bar | Putaran tinggi: 3.5 – 5.0 bar.',
    tips: 'Jika radiator penuh lumpur oli kental namun air tidak masuk ke karter oli, besar kemungkinan elemen Oil Cooler bocor.'
  },

  // ================= 7. TRANSMISI =================
  {
    cat: 'trans',
    catName: 'Transmisi',
    name: 'Clutch Disc, Clutch Cover & Release Bearing',
    alias: 'Kampas Kopling, Dekrup (Matahari) & Laher Kopling',
    location: 'Di dalam bell housing antara flywheel mesin dan input shaft transmisi.',
    function: 'Menghubungkan dan memutuskan putaran tenaga dari mesin ke transmisi secara halus.',
    symptoms: 'Kopling selip (RPM naik tinggi tapi laju truk lambat saat menanjak), bau hangus kampas, atau bunyi mendesis kasar saat pedal kopling diinjak.',
    spec: 'Kedalaman paku keling kampas kopling minimal: > 0.3 mm dari permukaan kampas.',
    tips: 'Setiap menurunkan transmisi untuk ganti kampas kopling, periksa juga pilot bearing di tengah flywheel dan lumasi spline input shaft tipis-tipis.'
  },
  {
    cat: 'trans',
    catName: 'Transmisi',
    name: 'Synchronizer Ring & Range/Splitter Cylinder',
    alias: 'Gigi Sinkromes & Selenoid Angin Kura-Kura / Kelinci (M009 / Eaton)',
    location: 'Di dalam gearbox transmisi dan katup angin pada bagian atas/belakang transmisi.',
    function: 'Menyamakan putaran gigi saat perpindahan dan menggerakkan perpindahan gigi Low-High menggunakan tekanan angin.',
    symptoms: 'Gigi susah masuk atau bunyi "krek" saat pindah gigi (terutama gigi 2, 3), atau perpindahan kura-kura ke kelinci macet/lambat.',
    spec: 'Oli transmisi: SAE 90 / 80W-90 API GL-4 (jangan pakai GL-5 jika ada sinkromes berbahan kuningan/bronze).',
    tips: 'Jika perpindahan High-Low macet, periksa filter regulator angin kecil di samping transmisi dan seal O-ring piston range cylinder.'
  },

  // ================= 8. EMISI EURO 4 (DPR & EGR) =================
  {
    cat: 'euro4',
    catName: 'Emisi Euro 4',
    name: 'DPR Muffler (Diesel Particulate Active Reduction)',
    alias: 'Knalpot Katalis Euro 4 / DPF Filter',
    location: 'Di jalur knalpot bagian bawah sasis samping.',
    function: 'Menangkap partikel jelaga (soot) hasil pembakaran diesel dan membakarnya menjadi abu halus melalui proses regenerasi suhu tinggi.',
    symptoms: 'Lampu indikator DPR di meter cluster menyala/berkedip, tenaga mesin dibatasi (derating), konsumsi solar boros.',
    spec: 'Suhu gas buang saat proses regenerasi aktif mencapai 550°C – 650°C.',
    tips: 'Jangan memarkir unit di atas rumput kering atau bahan mudah terbakar saat melakukan manual/forced regeneration DPR.'
  },
  {
    cat: 'euro4',
    catName: 'Emisi Euro 4',
    name: 'Differential Pressure Sensor (DP Sensor)',
    alias: 'Sensor Beda Tekanan Knalpot DPR',
    location: 'Di bracket dekat DPR Muffler, terhubung dengan 2 pipa kecil (sebelum dan sesudah filter keramik DPR).',
    function: 'Mengukur selisih tekanan gas buang masuk dan keluar DPR untuk menghitung tingkat kepenuhan jelaga.',
    symptoms: 'Indikator DPR cepat penuh padahal baru regenerasi, atau muncul DTC P2452 / P2453 / P2463.',
    spec: 'Tegangan sinyal idle normal (DPR bersih): ± 0.5 – 0.8 V.',
    tips: 'Periksa selang karet dan pipa besi kecil menuju DP Sensor; sering tersumbat jelaga basah atau pecah akibat panas.'
  },
  {
    cat: 'euro4',
    catName: 'Emisi Euro 4',
    name: 'EGR Valve & EGR Cooler',
    alias: 'Katup Resirkulasi Gas Buang & Pendingin EGR',
    location: 'Di sisi kanan/atas mesin antara exhaust manifold dan intake manifold.',
    function: 'Mengalirkan sebagian gas buang yang sudah didinginkan kembali ke ruang bakar untuk menurunkan suhu pembakaran dan emisi NOx.',
    symptoms: 'Asap hitam pekat, mesin ngempos/brebet di putaran menengah, air radiator berkurang tanpa kebocoran luar (jika EGR cooler bocor dalam).',
    spec: 'Gerakan katup motor stepper harus halus tanpa macet saat dites via HINO DX.',
    tips: 'Kerak karbon kering sering mengganjal piringan katup EGR sehingga posisi terbuka terus dan mencekik udara masuk.'
  },
  {
    cat: 'euro4',
    catName: 'Emisi Euro 4',
    name: 'Exhaust Gas Temperature Sensor (EGT Sensor)',
    alias: 'Sensor Suhu Knalpot (T1, T2, T3)',
    location: 'Tertancap di beberapa titik pada rumah DPR Muffler.',
    function: 'Memantau suhu gas buang sebelum dan sesudah katalis untuk mengontrol penyemprotan solar tambahan saat regenerasi.',
    symptoms: 'Proses manual regeneration gagal/berhenti di tengah jalan, lampu Check Engine menyala.',
    spec: 'Tipe termistor; nilai resistansi berubah menurun seiring kenaikan suhu knalpot.',
    tips: 'Gunakan kunci pas khusus sensor/flare nut saat melepas agar kabel tidak terpelintir putus.'
    }
];

// ================= DATA KAPASITAS OLI, KUNCI & TORSI =================
const specsData = [
  {
    title: '1. Kapasitas Pelumas & Fluida (Hino 500 J08E / FM260JD / SG)',
    headers: ['Komponen / Sistem', 'Spesifikasi Fluida', 'Kapasitas'],
    rows: [
      ['Oli Mesin (J08E) + Filter', 'SAE 15W-40 (CI-4 / DH-2 Euro 4)', '± 13.5 – 15.0 Liter'],
      ['Oli Transmisi (M009 / Eaton)', 'SAE 90 / 80W-90 API GL-4', '± 12.0 – 13.5 Liter'],
            ['Air Radiator (Engine Coolant)', 'Pre-mixed Coolant 50:50', '± 24.0 – 26.0 Liter'],
      ['Oli Gardan Belakang (Rear-Rear Axle)', 'SAE 90 / 85W-140 API GL-5', '± 12.0 – 13.5 Liter'],
      ['Air Radiator (Engine Coolant)', 'Pre-mixed Coolant 50:50', '± 24.0 – 26.0 Liter'],
      ['Oli Power Steering', 'ATF Dexron II / III', '± 2.5 – 3.5 Liter'],
      ['Minyak Kopling / Rem Hidrolik', 'DOT 3 / DOT 4', '± 0.5 – 0.8 Liter'],
      ['Oli Hidrolik Bak Dump (Kapasitas Tangki)', 'ISO VG 46 / VG 68', '± 45 – 70 Liter (sesuai silinder)']
    ]
  },
  {
    title: '2. Momen Pengencangan (Torque Spec) & Ukuran Kunci Penting',
    headers: ['Titik Pengencangan', 'Ukuran / Catatan', 'Momen Torsi'],
    rows: [
      ['Mur Roda (Wheel Nut Depan & Belakang)', 'Kunci Shock 41 mm', '550 – 650 Nm (55 – 65 kgf.m)'],
      ['Baut U-Bolt Per Belakang (Trunnion)', 'Kunci Shock 32 / 36 mm', '450 – 550 Nm (45 – 55 kgf.m)'],
      ['Baut Pengikat Flange Kopel (Propeller)', 'Kunci Ring/Shock 17 / 19 mm', '110 – 130 Nm (11 – 13 kgf.m)'],
      ['Baut Cylinder Head (J08E)', 'Kencangkan bertahap menyilang', '59 Nm + 90° + 90° (Sudut)'],
      ['Baut Clamp Penahan Injektor', 'Kunci 12 / 14 mm (Ganti washer)', '25 – 30 Nm (2.5 – 3.0 kgf.m)'],
      ['Baut Drain Oli Mesin (Karter)', 'Kunci Ring/Shock 24 / 27 mm', '60 – 75 Nm (6.0 – 7.5 kgf.m)'],
      ['Mur Pipa High Pressure Common Rail', 'Kunci Flare Nut 17 / 19 mm', '35 – 40 Nm (3.5 – 4.0 kgf.m)']
    ]
  },
  {
    title: '3. Standar Setelan Cepat Mesin J08E',
    headers: ['Parameter', 'Kondisi Pengecekan', 'Nilai Standar'],
    rows: [
      ['Celah Klep Intake (Hisap)', 'Mesin Dingin (Cold)', '0.30 mm (0.012 in)'],
      ['Celah Klep Exhaust (Buang)', 'Mesin Dingin (Cold)', '0.45 mm (0.018 in)'],
      ['Firing Order (Urutan Pengapian)', 'Silinder 1 dari depan (radiator)', '1 - 4 - 2 - 6 - 3 - 5'],
      ['Putaran Idle Mesin (Stasioner)', 'Suhu kerja normal, AC OFF', '550 – 650 RPM'],
      ['Tekanan Angin Kerja (Cut-Out)', 'Tabung angin penuh', '8.0 – 8.5 Bar']
    ]
  }
];
const checklistData = [
  {
    title: '1. Tahap Awal: Mesin Low Power / Susah Hidup (J08E)',
    items: [
      'Cek level dan kebersihan solar di tangki, pastikan keran suplai terbuka penuh.',
      'Kuras air dan endapan pada Water Separator (sedimenter bawah), pompa tangan hingga padat.',
      'Periksa kebocoran solar atau udara terhisap pada selang low-pressure sebelum Supply Pump.',
      'Cek tegangan aki 24V (minimal 24V kontak OFF, tidak drop di bawah 20V saat cranking).',
      'Baca kode DTC menggunakan scanner HINO DX atau kedipan lampu Check Engine.'
    ]
  },
  {
    title: '2. Sistem Common Rail, Turbo & Sensor Elektrik',
    items: [
      'Uji kebocoran Pressure Limiter Valve (PLV) di ujung pipa rail (harus 0 tetes saat cranking).',
      'Ukur volume return masing-masing dari 6 injektor menggunakan gelas ukur selama 1 menit idle.',
      'Periksa soket dan resistansi SCV (1.9 – 2.3 Ohm) serta kebersihan konektor FRP sensor.',
      'Cek kebersihan ujung sensor CKP (flywheel) dan CMP dari serpihan gram besi.',
      'Periksa selang intercooler dan pipa turbo dari kebocoran udara atau rembesan oli berlebih.'
    ]
  },
  {
    title: '3. Sistem Angin Rem, Kopling & Hidrolik Dump',
    items: [
      'Ukur waktu pengisian angin dari 0 ke 8 bar (normal < 4 menit) dan cek suara cut-out Air Dryer.',
      'Matikan mesin saat angin penuh, injak pedal rem dan dengarkan kebocoran di Brake Chamber & Relay Valve.',
      'Buang endapan air/oli melalui keran bawah tangki angin (air tank drain cock).',
      'Periksa level minyak rem kopling dan pastikan tidak ada desisan angin di Clutch Booster.',
      'Cek level oli hidrolik dump & power steering, serta pastikan PTO dan limit valve bak berfungsi normal.'
    ]
  },
  {
    title: '4. Kaki-kaki, Gardan & Suspensi Berat',
    items: [
      'Periksa kelonggaran Center Bearing dan Cross Joint di sepanjang poros kopel.',
      'Cek bagian dalam tromol roda dari rembesan oli gardan (indikasi Wheel Hub Seal bocor).',
      'Pastikan lubang breather gardan dan transmisi tidak tersumbat lumpur kering.',
      'Periksa kekencangan U-Bolt per daun, kondisi karet bushing Torque Rod, dan pelumasan King Pin.'
    ]
  },
    {
    title: '5. SOP Regenerasi DPR & Emisi (Khusus Hino 500 Euro 4)',
    items: [
      'Parkir unit di area terbuka yang rata dan jauh dari rumput kering, solar, atau bahan mudah terbakar.',
      'Pastikan tuas transmisi posisi Netral (N), rem parkir (handbrake) ditarik penuh, dan AC dalam kondisi OFF.',
      'Pastikan suhu air radiator sudah mencapai suhu kerja normal (jarum suhu di tengah) dan tidak ada kode DTC aktif.',
      'Tekan tombol Manual Regeneration DPR saat lampu indikator DPR berkedip, biarkan RPM naik otomatis (±15–25 menit) hingga lampu mati.',
      'Jika indikator DPR menyala terus disertai tenaga loyo (derating), segera sambungkan scanner HINO DX untuk Forced Regeneration dan cek DP Sensor.'
    ]
  },

];

const dtcData = [
  // ================= TAMBAHAN DTC LENGKAP HINO 500 (J08E EURO 2 & EURO 4) =================
  { code: 'P0201 – P0206', sys: 'Common Rail', title: 'Injector Circuit Open / Malfunction (Cylinder 1–6)', desc: 'Rangkaian kabel injektor silinder 1 sampai 6 terputus atau soket kendor. Periksa konektor di atas head cover, kabel harness menuju ECU, dan resistansi kumparan injektor (0.4 – 1.0 Ohm).' },
  { code: 'P0611 / P1601', sys: 'Common Rail', title: 'Injector Charge Voltage / EDU Circuit Error', desc: 'Tegangan penggerak (boost voltage) injektor di dalam ECU/EDU bermasalah. Cek suplai daya utama ECU 24V, kabel massa (ground) mesin, atau korsleting pada jalur kabel injektor.' },
  { code: 'P0089 / P1229', sys: 'Common Rail', title: 'Fuel Pump Pressure Regulator / Over-Pressure', desc: 'Kinerja pengatur tekanan supply pump menyimpang atau tekanan rail melampaui batas. Cek filter solar buntu, SCV kotor/macet, atau katup PLV sudah lemah/terbuka.' },
  { code: 'P0182 / P0183', sys: 'Fuel Sensor', title: 'Fuel Temperature Sensor Circuit Low / High', desc: 'Sensor suhu solar pada supply pump terbaca korslet atau putus. Cek soket 2 pin sensor suhu di bodi supply pump.' },
  { code: 'P0112 / P0113', sys: 'Intake Sensor', title: 'Intake Air Temperature (IAT) Sensor Circuit', desc: 'Sensor suhu udara masuk putus atau korslet. Periksa konektor sensor di pipa intake / filter udara.' },
  { code: 'P0117 / P0118', sys: 'Engine Cooling', title: 'Engine Coolant Temperature (ECT) Sensor Circuit', desc: 'Sensor suhu air radiator terbaca tidak wajar (terlalu rendah atau tinggi ekstrem). Cek soket 2 pin di rumah thermostat dan kabel ke ECU.' },
  { code: 'P0299', sys: 'Turbo / Intake', title: 'Turbocharger Underboost Condition', desc: 'Tekanan dorongan turbo kurang dari target ECU (tenaga ngempos). Cek kebocoran selang/pipa intercooler, filter udara mampet, atau turbin turbo aus/macet.' },
  { code: 'P0500', sys: 'Transmission / Speed', title: 'Vehicle Speed Sensor (VSS) Malfunction', desc: 'Sinyal kecepatan kendaraan tidak terbaca ECU. Periksa sensor VSS di buntut transmisi, kabel putus di sasis, atau gigi penggerak sensor aus.' },
  { code: 'P0562 / P0563', sys: 'Kelistrikan 24V', title: 'System Voltage Low / High (24V Supply)', desc: 'Tegangan baterai yang masuk ke ECU terlalu rendah (< 18V) atau terlalu tinggi (> 32V). Periksa kondisi kedua aki 12V, kepala aki kendor, atau IC regulator alternator overcharge.' },
  { code: 'P0606 / P0607', sys: 'ECU / Control', title: 'ECM / PCM Processor Performance Fault', desc: 'Gangguan internal pada prosesor ECU. Cek kestabilan tegangan 24V, ground ECU ke bodi/mesin, atau bekas lonjakan arus (misal akibat pengelasan tanpa lepas aki).' },
  { code: 'P0405 / P0406', sys: 'Emisi Euro 4', title: 'EGR Position Sensor Circuit Low / High', desc: 'Sensor posisi bukaan katup EGR bermasalah. Periksa soket motor/sensor EGR di sisi mesin dan kebersihan konektor dari air/oli.' },
  { code: 'P0544 / P0546', sys: 'Emisi Euro 4', title: 'Exhaust Gas Temperature (EGT) Sensor 1 Circuit', desc: 'Sensor suhu gas buang sebelum DPR (T1) putus atau korslet. Periksa kabel sensor di pipa knalpot depan DPR.' },
  { code: 'P2031 / P2033', sys: 'Emisi Euro 4', title: 'Exhaust Gas Temperature (EGT) Sensor 2 Circuit', desc: 'Sensor suhu gas buang tengah/belakang DPR (T2/T3) bermasalah, menyebabkan proses regenerasi DPR terhambat.' },
  { code: 'P2458 / P2459', sys: 'Emisi Euro 4', title: 'DPR Regeneration Duration / Frequency Fault', desc: 'Proses regenerasi DPR berlangsung terlalu lama atau terlalu sering (biasanya akibat injektor bocor, solar kotor, atau DP sensor error).' },
  { code: 'U0073 / U0100', sys: 'CAN-Bus Network', title: 'Control Module Communication Bus Off / Lost Comm', desc: 'Komunikasi data CAN-Bus antara ECU mesin, meter cluster, dan modul ABS/transmisi terputus. Cek kabel twisted-pair CAN-H & CAN-L serta tahanan terminasi (normal ± 60 Ohm).' },

   { code: 'P0520 / P0524', sys: 'Engine Oil', title: 'Engine Oil Pressure Sensor / Low Oil Pressure', desc: 'Tekanan oli mesin terbaca rendah atau switch oli bermasalah. Segera matikan mesin dan cek level oli serta tekanan aktual pakai pressure gauge.' },
  { code: 'C0031 / C0034', sys: 'ABS Brake', title: 'Front Wheel Speed Sensor Circuit (Left / Right)', desc: 'Sinyal sensor kecepatan roda depan ABS terputus atau kotor. Periksa soket kabel di balik roda depan dan celah sensor ke tone ring.' },
  { code: 'P0191 / P0192', sys: 'Common Rail', title: 'Fuel Rail Pressure (FRP) Sensor Circuit', desc: 'Sinyal sensor tekanan rail tidak normal atau tegangan terlalu rendah. Cek soket FRP di ujung pipa rail, kabel putus, atau sensor rusak.' },
  { code: 'P0628 / P0629', sys: 'Common Rail', title: 'Suction Control Valve (SCV) Circuit Low / High', desc: 'Rangkaian kabel SCV terbuka (putus) atau korslet. Periksa soket 2 pin di supply pump dan ukur tahanan kumparan SCV (1.9 – 2.3 Ohm).' },
  { code: 'P2122 / P2127', sys: 'Engine Sensor', title: 'Accelerator Pedal Position Sensor Low Input', desc: 'Sinyal pedal gas elektrik drop. Periksa soket sensor pedal gas di bawah dashboard dari kelembaban atau kabel putus.' },
  { code: 'P0107 / P0108', sys: 'Turbo / Intake', title: 'Boost Pressure (MAP) Sensor Circuit', desc: 'Sensor tekanan turbo bermasalah atau lubang sensor tersumbat lumpur oli dari breather.' },
  { code: 'P0217', sys: 'Engine Cooling', title: 'Engine Overheat Condition', desc: 'Suhu coolant mesin melewati batas maksimal sehingga ECU membatasi tenaga (derating). Cek air radiator, thermostat, viscous fan, dan kisi radiator.' },

  { code: 'P0087', sys: 'Common Rail', title: 'Fuel Rail / System Pressure - Too Low', desc: 'Tekanan aktual di pipa rail jauh di bawah target ECU. Cek filter solar buntu, masuk angin, SCV macet, PLV bocor, atau injektor bocor balik tinggi.' },
  { code: 'P0088', sys: 'Common Rail', title: 'Fuel Rail / System Pressure - Too High', desc: 'Tekanan solar melonjak melebihi batas. Umumnya disebabkan katup SCV macet dalam posisi terbuka penuh atau kabel SCV korslet ke massa.' },
  { code: 'P0093', sys: 'Common Rail', title: 'Fuel System Leak Detected - Large Leak', desc: 'ECU mendeteksi penurunan tekanan rail sangat cepat (kebocoran besar). Cek pipa high-pressure kendor, PLV terbuka, atau injektor macet terbuka.' },
  { code: 'P0335', sys: 'Engine Sensor', title: 'Crankshaft Position Sensor (CKP) Circuit', desc: 'Sinyal putaran kruk as hilang atau tidak terbaca. Cek soket CKP, kabel putus/gesek di area transmisi, atau ujung sensor tertutup gram besi.' },
  { code: 'P0340', sys: 'Engine Sensor', title: 'Camshaft Position Sensor (CMP) Circuit', desc: 'Sinyal sensor noken as bermasalah. Periksa kabel konektor CMP di rumah timing depan dan sinkronisasi timing gear.' },
  { code: 'P0234', sys: 'Turbo / Intake', title: 'Turbocharger Overboost Condition', desc: 'Tekanan boost melebihi batas aman. Cek aktuator wastegate / VNT turbo macet atau selang vakum/tekanan aktuator lepas.' },
  { code: 'P0401 / P0404', sys: 'Emisi Euro 4', title: 'EGR Flow Insufficient / Range Performance', desc: 'Katup EGR macet akibat kerak karbon atau jalur pipa EGR tersumbat jelaga tebal.' },
  { code: 'P2463', sys: 'Emisi Euro 4', title: 'Diesel Particulate Filter (DPR) - Soot Accumulation', desc: 'Penumpukan jelaga di dalam DPR Muffler melewati batas normal. Segera lakukan Manual Regeneration atau Forced Regen via HINO DX.' },
  { code: 'P2452 / P2453', sys: 'Emisi Euro 4', title: 'DPR Differential Pressure Sensor Circuit', desc: 'Sensor beda tekanan DPR membaca nilai tidak wajar. Periksa pipa/selang sensor tersumbat air/jelaga atau soket sensor korosi.' }
];

// State
let currentCategory = 'ALL';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const partListEl = document.getElementById('partList');
const partCountEl = document.getElementById('partCount');
const dtcSearchInput = document.getElementById('dtcSearch');

// Tab Switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const target = btn.getAttribute('data-tab');
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(`sec-${target}`).classList.add('active');
  });
});

// Category Filter Pills
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentCategory = pill.getAttribute('data-cat');
    renderParts();
  });
});

// Search Input Events
searchInput.addEventListener('input', renderParts);
clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  clearSearchBtn.style.display = 'none';
  renderParts();
});

// Expand / Collapse All
document.getElementById('expandAllBtn').addEventListener('click', () => {
  document.querySelectorAll('.part-card').forEach(card => card.classList.add('open'));
});

document.getElementById('collapseAllBtn').addEventListener('click', () => {
  document.querySelectorAll('.part-card').forEach(card => card.classList.remove('open'));
});

// Render Spareparts Catalog
function renderParts() {
  const query = searchInput.value.toLowerCase().trim();
  clearSearchBtn.style.display = query ? 'block' : 'none';
  partListEl.innerHTML = '';

  const filtered = partsData
    .map((item, idx) => ({ ...item, origIndex: idx }))
    .filter(item => {
      const matchCat = currentCategory === 'ALL' || item.cat === currentCategory;
      const haystack = `${item.name} ${item.alias} ${item.catName} ${item.location} ${item.function} ${item.symptoms} ${item.spec}`.toLowerCase();
      const matchQuery = !query || haystack.includes(query);
      return matchCat && matchQuery;
    });

  partCountEl.innerText = `Menampilkan ${filtered.length} dari ${partsData.length} komponen`;

  if (filtered.length === 0) {
    partListEl.innerHTML = `
      <div style="text-align:center; padding:28px; color:var(--text-muted); background:var(--surface); border-radius:10px; border:1px solid var(--border);">
        Komponen atau gejala "<strong>${query}</strong>" tidak ditemukan. Coba gunakan kata kunci lain.
      </div>`;
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'part-card';
    card.innerHTML = `
      <div class="part-header">
        <div class="part-title-group">
          <span class="part-tag tag-${item.cat}">${item.catName}</span>
          <div class="part-name">${item.name}</div>
          <div class="part-alias">${item.alias}</div>
        </div>
        <div class="chevron">▼</div>
      </div>
      <div class="part-body">
        <div class="detail-grid">
          <div class="detail-box">
            <div class="detail-label">Lokasi Pemasangan</div>
            <div class="detail-text">${item.location}</div>
          </div>
          <div class="detail-box">
            <div class="detail-label">Fungsi Utama</div>
            <div class="detail-text">${item.function}</div>
          </div>
          <div class="detail-box warn full">
            <div class="detail-label">Gejala Kerusakan di Lapangan</div>
            <div class="detail-text">${item.symptoms}</div>
          </div>
          <div class="detail-box full">
            <div class="detail-label">Nilai Ukur & Spesifikasi Teknis</div>
            <div class="spec-highlight">${item.spec}</div>
          </div>
          <div class="detail-box tip full">
            <div class="detail-label">Tips Mekanik & Penanganan</div>
            <div class="detail-text">${item.tips}</div>
          </div>
        </div>
        <button class="copy-spec-btn" data-index="${item.origIndex}">Salin Info Komponen</button>
      </div>
    `;

    // Toggle Accordion
    const header = card.querySelector('.part-header');
    header.addEventListener('click', () => {
      card.classList.toggle('open');
    });

    // Copy Spec Button
    const copyBtn = card.querySelector('.copy-spec-btn');
    copyBtn.addEventListener('click', () => {
      const text = `[HINO 500 J08E - ${item.name}]\nNama Bengkel: ${item.alias}\nLokasi: ${item.location}\nGejala Rusak: ${item.symptoms}\nSpesifikasi: ${item.spec}\nTips: ${item.tips}`;
      navigator.clipboard.writeText(text).then(() => {
        const orig = copyBtn.innerText;
        copyBtn.innerText = '✓ Tersalin ke Clipboard';
        setTimeout(() => (copyBtn.innerText = orig), 1800);
      });
    });

    partListEl.appendChild(card);
  });
}

// Render Checklist with localStorage
function renderChecklist() {
  const saved = JSON.parse(localStorage.getItem('hino500_checklist_v2') || '{}');
  const container = document.getElementById('checklistContainer');
  container.innerHTML = '';

  checklistData.forEach((group, gIdx) => {
    const groupEl = document.createElement('div');
    groupEl.className = 'checklist-group';

    const titleEl = document.createElement('h3');
    titleEl.innerText = group.title;
    groupEl.appendChild(titleEl);

    group.items.forEach((text, iIdx) => {
      const key = `${gIdx}_${iIdx}`;
      const isChecked = !!saved[key];

      const label = document.createElement('label');
      label.className = `check-item ${isChecked ? 'checked' : ''}`;

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = isChecked;

      checkbox.addEventListener('change', () => {
        const currentSaved = JSON.parse(localStorage.getItem('hino500_checklist_v2') || '{}');
        currentSaved[key] = checkbox.checked;
        localStorage.setItem('hino500_checklist_v2', JSON.stringify(currentSaved));
        label.classList.toggle('checked', checkbox.checked);
      });

      const span = document.createElement('span');
      span.innerText = text;

      label.appendChild(checkbox);
      label.appendChild(span);
      groupEl.appendChild(label);
    });

    container.appendChild(groupEl);
  });
}

document.getElementById('resetChecklistBtn').addEventListener('click', () => {
  localStorage.removeItem('hino500_checklist_v2');
  renderChecklist();
});

// Render DTC List
function renderDTC() {
  const query = dtcSearchInput.value.toLowerCase().trim();
  const listEl = document.getElementById('dtcList');
  listEl.innerHTML = '';

  const filtered = dtcData.filter(d =>
    !query || `${d.code} ${d.sys} ${d.title} ${d.desc}`.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    listEl.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-muted); background:var(--surface); border-radius:8px;">Kode DTC tidak ditemukan.</div>`;
    return;
  }

  filtered.forEach(d => {
    const card = document.createElement('div');
    card.className = 'dtc-card';
    card.innerHTML = `
      <div class="dtc-top">
        <span class="dtc-code">${d.code}</span>
        <span class="dtc-sys">${d.sys}</span>
      </div>
      <div class="dtc-title">${d.title}</div>
      <div class="dtc-desc">${d.desc}</div>
    `;
    listEl.appendChild(card);
  });
}

dtcSearchInput.addEventListener('input', renderDTC);

// Initial Execution
renderParts();
renderChecklist();
renderDTC();
function renderSpecs() { const container = document.getElementById('specsContainer'); if (!container) return; container.innerHTML = ''; specsData.forEach(block => { const card = document.createElement('div'); card.className = 'spec-card'; let html = `<h3>${block.title}</h3><table class="spec-table"><thead><tr>`; block.headers.forEach(h => (html += `<th>${h}</th>`)); html += `</tr></thead><tbody>`; block.rows.forEach(row => { html += `<tr> <td>${row[0]}</td> <td>${row[1]}</td> <td class="val-mono">${row[2]}</td> </tr>`; }); html += `</tbody></table>`; card.innerHTML = html; container.appendChild(card); }); } renderSpecs();

// ================= FITUR CATATAN PART NUMBER PER KOMPONEN =================
function attachMechanicNotes() {
  const notes = JSON.parse(localStorage.getItem('hino500_part_notes') || '{}');

  document.querySelectorAll('.part-card').forEach((card, idx) => {
    const body = card.querySelector('.part-body');
    if (!body || body.querySelector('.note-box')) return;

    const partTitle = card.querySelector('.part-name')?.innerText || `part_${idx}`;
    const noteWrap = document.createElement('div');
    noteWrap.className = 'note-box';
    noteWrap.style.marginTop = '10px';
    noteWrap.innerHTML = `
      <div style="font-size:0.74rem; color:#38bdf8; font-weight:700; margin-bottom:4px;">
        CATATAN MEKANIK / PART NUMBER (TERSIMPAN OTOMATIS):
      </div>
      <textarea
        rows="2"
        placeholder="Tulis part number Hino/Denso atau catatan kasus unit di sini..."
        style="width:100%; background:#0f172a; color:#f1f5f9; border:1px solid #334155; border-radius:6px; padding:8px; font-size:0.82rem; resize:vertical;"
      >${notes[partTitle] || ''}</textarea>
    `;

    const textarea = noteWrap.querySelector('textarea');
    textarea.addEventListener('input', () => {
      const currentNotes = JSON.parse(localStorage.getItem('hino500_part_notes') || '{}');
      currentNotes[partTitle] = textarea.value;
      localStorage.setItem('hino500_part_notes', JSON.stringify(currentNotes));
    });

    body.appendChild(noteWrap);
  });
}

// Jalankan otomatis setiap kali daftar part di-render ulang
const originalRenderParts = renderParts;
renderParts = function () {
  originalRenderParts();
  attachMechanicNotes();
};

// Panggil sekali saat pertama kali dibuka
attachMechanicNotes();

// ================= FITUR CANGGIH: DIAGNOSA GEJALA PINTAR & BACKUP DATA =================
(function initSmartMechanicFeatures() {
  const diagnosticTrees = [
    {
      symptom: '1. Mesin Cranking Panjang Tapi Gagal Start (Tidak Mau Hidup)',
      steps: [
        'Cek tegangan aki 24V saat cranking (jangan sampai drop di bawah 19.5V) dan pastikan sekring ECU / Main Relay aman.',
        'Kuras air di Water Separator, pompa tangan (primer pump) sampai terasa keras/padat.',
        'Uji kebocoran PLV (Pressure Limiter Valve) di ujung pipa rail: lepas selang return PLV, cranking mesin — jika solar memancar, PLV jebol.',
        'Cek sinyal CKP Sensor (flywheel) dan CMP Sensor: bersihkan ujung magnet dari gram besi dan pastikan jarum RPM bergerak sedikit saat cranking.',
        'Lakukan uji return 6 injektor menggunakan gelas ukur selama cranking/idle untuk mendeteksi injektor yang bocor balik.'
      ],
      relatedKeywords: ['PLV', 'CKP', 'Sedimenter', 'Injector']
    },
    {
      symptom: '2. Mesin Low Power / Tenaga Loyo Saat Menanjak Bermuatan',
      steps: [
        'Cek kondisi Filter Solar Atas (main filter) dan saringan hisap tangki dari lendir biodiesel B35/B40.',
        'Periksa kebocoran udara pada selang dan pipa intercooler (dengarkan suara mendesis keras saat digas penuh).',
        'Cek lubang Boost Pressure (MAP) Sensor di intake manifold dari lumpur oli breather.',
        'Ukur tahanan kumparan SCV (1.9 – 2.3 Ohm) dan periksa tekanan rail aktual via scanner.',
        'Untuk Euro 4: cek indikator DPR dan selang DP Sensor apakah tersumbat jelaga sehingga ECU masuk mode derating.'
      ],
      relatedKeywords: ['Main Fuel Filter', 'SCV', 'Turbocharger', 'Boost Pressure', 'DPR']
    },
    {
      symptom: '3. Tekanan Angin Rem Lama Naik atau Cepat Habis Saat Mesin Mati',
      steps: [
        'Buang endapan air dan oli dari tangki angin; jika berlumpur/beroli, ganti cartridge Air Dryer dan cek ring piston kompresor.',
        'Dengarkan suara "pssht" cut-out Air Dryer pada tekanan 8.0 – 8.5 bar; jika terus bocor keluar bawah, servis purge valve.',
        'Matikan mesin saat angin penuh (8 bar), injak pedal rem penuh dan dengarkan kebocoran di Brake Chamber, Relay Valve, dan Foot Brake Valve.',
        'Periksa selang dan sambungan angin menuju Clutch Booster serta solenoid PTO/transmisi.'
      ],
      relatedKeywords: ['Air Compressor', 'Air Dryer', 'Brake Chamber', 'Relay Valve']
    },
    {
      symptom: '4. Bak Dump Tidak Mau Naik / Naik Lambat & Turun Sendiri',
      steps: [
        'Cek level oli di tangki hidrolik dan pastikan tuas/saklar PTO (angin) aktif saat kopling diinjak penuh.',
        'Periksa tekanan pompa hidrolik dan pastikan katup pembatas sudut (limit valve) di bawah bak tidak macet di posisi buang.',
        'Jika bak naik normal tapi turun sendiri saat posisi Hold: seal piston di dalam Silinder Hoist atau spool Control Valve bocor internal.'
      ],
      relatedKeywords: ['PTO', 'Hydraulic Control Valve', 'Hydraulic Tank']
    },
    {
      symptom: '5. Mesin Tiba-Tiba Mati Mendadak Saat Jalan (Lampu Check Engine Nyala)',
      steps: [
        'Tarik kode DTC (P0335 = CKP putus, P0093 = kebocoran besar rail, P0628 = jalur SCV putus).',
        'Periksa kabel harness sensor CKP di sekitar rumah transmisi dari gesekan atau putus.',
        'Cek soket ECU, Main Relay, dan kekencangan kepala aki 24V beserta kabel massa (ground) ke sasis.'
      ],
      relatedKeywords: ['CKP', 'Common Rail', 'Engine ECU', 'Battery']
    }
  ];

  const container = document.querySelector('.container');
  if (!container) return;

  // Buat Toolbar Pintar di atas tab
  const smartBar = document.createElement('div');
  smartBar.style.cssText = 'display:flex; gap:8px; margin-bottom:12px; flex-wrap:wrap;';
  smartBar.innerHTML = `
    <button id="toggleWizardBtn" style="flex:1; min-width:160px; background:linear-gradient(135deg,#0284c7,#0369a1); color:#fff; border:none; padding:10px 12px; border-radius:8px; font-weight:700; font-size:0.84rem; cursor:pointer;">
      ⚡ Diagnosa Gejala Cepat
    </button>
    <button id="exportDataBtn" style="background:#1e293b; color:#38bdf8; border:1px solid #334155; padding:10px 12px; border-radius:8px; font-weight:600; font-size:0.8rem; cursor:pointer;">
      ⬇ Backup Catatan
    </button>
    <button id="importDataBtn" style="background:#1e293b; color:#10b981; border:1px solid #334155; padding:10px 12px; border-radius:8px; font-weight:600; font-size:0.8rem; cursor:pointer;">
      ⬆ Restore
    </button>
    <input type="file" id="importFileInput" accept=".json" style="display:none;" />
  `;

  // Panel Wizard Diagnosa
  const wizardPanel = document.createElement('div');
  wizardPanel.id = 'smartWizardPanel';
  wizardPanel.style.cssText = 'display:none; background:#1e293b; border:1px solid #0284c7; border-radius:10px; padding:14px; margin-bottom:14px;';

  let optionsHtml = `<option value="">-- Pilih Keluhan / Gejala Unit di Lapangan --</option>`;
  diagnosticTrees.forEach((d, idx) => {
    optionsHtml += `<option value="${idx}">${d.symptom}</option>`;
  });

  wizardPanel.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <strong style="color:#38bdf8; font-size:0.92rem;">PANDUAN URUTAN PENGECEKAN CEPAT</strong>
      <button id="closeWizardBtn" style="background:transparent; border:none; color:#94a3b8; font-size:1rem; cursor:pointer;">✕</button>
    </div>
    <select id="symptomSelect" style="width:100%; padding:10px; border-radius:8px; background:#0f172a; color:#f1f5f9; border:1px solid #334155; font-size:0.86rem; margin-bottom:10px;">
      ${optionsHtml}
    </select>
    <div id="wizardResult" style="font-size:0.84rem; color:#e2e8f0;"></div>
  `;

  container.insertBefore(wizardPanel, container.firstChild);
  container.insertBefore(smartBar, wizardPanel);

  // Event Wizard
  const toggleBtn = document.getElementById('toggleWizardBtn');
  const closeBtn = document.getElementById('closeWizardBtn');
  const selectEl = document.getElementById('symptomSelect');
  const resultEl = document.getElementById('wizardResult');

  toggleBtn.addEventListener('click', () => {
    wizardPanel.style.display = wizardPanel.style.display === 'none' ? 'block' : 'none';
  });
  closeBtn.addEventListener('click', () => {
    wizardPanel.style.display = 'none';
  });

  selectEl.addEventListener('change', () => {
    const val = selectEl.value;
    if (val === '') {
      resultEl.innerHTML = '';
      return;
    }
    const item = diagnosticTrees[Number(val)];
    let stepsHtml = `<ol style="padding-left:18px; display:flex; flex-direction:column; gap:6px; margin-bottom:10px;">`;
    item.steps.forEach(s => {
      stepsHtml += `<li>${s}</li>`;
    });
    stepsHtml += `</ol><div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;"><span style="font-size:0.75rem; color:#94a3b8;">Cek Komponen:</span>`;

    item.relatedKeywords.forEach(kw => {
      stepsHtml += `<button class="jump-part-btn" data-kw="${kw}" style="background:#0f172a; border:1px solid #38bdf8; color:#38bdf8; padding:4px 9px; border-radius:999px; font-size:0.75rem; cursor:pointer;">🔍 ${kw}</button>`;
    });
    stepsHtml += `</div>`;
    resultEl.innerHTML = stepsHtml;

    // Pintasan langsung cari komponen terkait
    resultEl.querySelectorAll('.jump-part-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const kw = btn.getAttribute('data-kw');
        // Pindah ke tab Sparepart
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.tab-btn[data-tab="catalog"]')?.classList.add('active');
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById('sec-catalog')?.classList.add('active');

        // Reset filter kategori ke ALL & isi kotak pencarian
        document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        document.querySelector('.pill[data-cat="ALL"]')?.classList.add('active');
        currentCategory = 'ALL';
        searchInput.value = kw;
        renderParts();
        // Otomatis buka kartu pertama hasil pencarian
        document.querySelector('.part-card')?.classList.add('open');
      });
    });
  });

  // Event Export Backup JSON
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const backup = {
      timestamp: new Date().toISOString(),
      checklist: JSON.parse(localStorage.getItem('hino500_checklist_v2') || '{}'),
      notes: JSON.parse(localStorage.getItem('hino500_part_notes') || '{}')
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_hino500_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  // Event Import Restore JSON
  const fileInput = document.getElementById('importFileInput');
  document.getElementById('importDataBtn').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.checklist) localStorage.setItem('hino500_checklist_v2', JSON.stringify(parsed.checklist));
        if (parsed.notes) localStorage.setItem('hino500_part_notes', JSON.stringify(parsed.notes));
        renderChecklist();
        renderParts();
        alert('Data catatan & checklist berhasil dipulihkan!');
      } catch (err) {
        alert('File backup tidak valid.');
      }
    };
    reader.readAsText(file);
  });
})();

// ================= FITUR PINTAR 2: KALKULATOR UKUR & BLINK CODE MANUAL =================
(function initWorkshopCalculator() {
  const container = document.querySelector('.container');
  const wizardPanel = document.getElementById('smartWizardPanel');
  if (!container || !wizardPanel) return;

  // Tambah tombol di toolbar atas yang sudah ada
  const smartBar = wizardPanel.previousElementSibling;
  if (smartBar) {
    const calcBtn = document.createElement('button');
    calcBtn.id = 'toggleCalcBtn';
    calcBtn.style.cssText = 'flex:1; min-width:150px; background:linear-gradient(135deg,#059669,#047857); color:#fff; border:none; padding:10px 12px; border-radius:8px; font-weight:700; font-size:0.84rem; cursor:pointer;';
    calcBtn.innerHTML = '🧮 Kalkulator & Blink Code';
    smartBar.insertBefore(calcBtn, smartBar.children[1]);

    calcBtn.addEventListener('click', () => {
      calcPanel.style.display = calcPanel.style.display === 'none' ? 'block' : 'none';
    });
  }

  // Panel Kalkulator & Blink Code
  const calcPanel = document.createElement('div');
  calcPanel.id = 'smartCalcPanel';
  calcPanel.style.cssText = 'display:none; background:#1e293b; border:1px solid #10b981; border-radius:10px; padding:14px; margin-bottom:14px;';

  calcPanel.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
      <strong style="color:#6ee7b7; font-size:0.92rem;">ALAT HITUNG CEPAT & KODE KEDIPAN HINO 500</strong>
      <button id="closeCalcBtn" style="background:transparent; border:none; color:#94a3b8; font-size:1rem; cursor:pointer;">✕</button>
    </div>

    <!-- 1. Cek Hasil Return Injektor & Aki -->
    <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:10px; margin-bottom:10px;">
      <div style="font-size:0.78rem; color:#38bdf8; font-weight:700; margin-bottom:6px;">A. EVALUASI CEPAT HASIL UKUR LAPANGAN</div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
        <div>
          <label style="font-size:0.72rem; color:#94a3b8;">Uji Return Injektor (ml / 1 mnt):</label>
          <input type="number" id="inpReturnMl" placeholder="Contoh: 35" style="width:100%; padding:7px; border-radius:6px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:0.84rem;" />
        </div>
        <div>
          <label style="font-size:0.72rem; color:#94a3b8;">Tegangan Aki Saat Cranking (Volt):</label>
          <input type="number" step="0.1" id="inpCrankVolt" placeholder="Contoh: 21.5" style="width:100%; padding:7px; border-radius:6px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:0.84rem;" />
        </div>
      </div>
      <div id="evalMeasureOut" style="font-size:0.8rem; color:#cbd5e1;">Masukkan angka ukur di atas untuk analisis otomatis.</div>
    </div>

    <!-- 2. Panduan Cara Baca Kedipan Manual (Jumper DLC) -->
    <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:10px;">
      <div style="font-size:0.78rem; color:#f59e0b; font-weight:700; margin-bottom:6px;">B. CARA TARIK KODE KEDIPAN MANUAL (TANPA SCANNER)</div>
      <ol style="padding-left:18px; font-size:0.8rem; color:#e2e8f0; display:flex; flex-direction:column; gap:4px; margin-bottom:8px;">
        <li>Kunci kontak posisi <strong>OFF</strong>. Cari konektor diagnostik (DLC) di bawah dashboard kabin.</li>
        <li>Hubungkan (jumper) pin <strong>DIAG / Check</strong> ke <strong>Ground (Massa)</strong> menggunakan kabel jumper.</li>
        <li>Putar kunci kontak ke posisi <strong>ON</strong> (mesin jangan dihidupkan).</li>
        <li>Hitung kedipan lampu <em>Check Engine</em>: <strong>Kedipan lambat = Puluhan</strong>, jeda sebentar, <strong>Kedipan cepat = Satuan</strong>.</li>
      </ol>
      <div style="font-size:0.76rem; color:#94a3b8; border-top:1px dashed #334155; padding-top:6px;">
        <strong>Contoh Kode Kedipan Umum J08E:</strong><br/>
        • Kedip <strong>1-2 / 1-3</strong>: Sensor CKP / CMP<br/>
        • Kedip <strong>2-2</strong>: Sensor MAP / Boost Pressure<br/>
        • Kedip <strong>2-3</strong>: Sensor Suhu Air (ECT)<br/>
        • Kedip <strong>3-2</strong>: Sensor Tekanan Rail (FRP)<br/>
        • Kedip <strong>4-1 / 4-2</strong>: Pedal Gas (APS)<br/>
        • Kedip <strong>7-1 / 7-8</strong>: Tekanan Common Rail / SCV / Supply Pump
      </div>
    </div>
  `;

  container.insertBefore(calcPanel, wizardPanel.nextSibling);

  document.getElementById('closeCalcBtn').addEventListener('click', () => {
    calcPanel.style.display = 'none';
  });

  // Evaluasi otomatis angka ukur
  const inpReturn = document.getElementById('inpReturnMl');
  const inpVolt = document.getElementById('inpCrankVolt');
  const outEl = document.getElementById('evalMeasureOut');

  function updateEvaluation() {
    const ml = parseFloat(inpReturn.value);
    const v = parseFloat(inpVolt.value);
    let msgs = [];

    if (!isNaN(ml)) {
      if (ml <= 35) {
        msgs.push(`✅ <strong>Return ${ml} ml:</strong> Normal (injektor masih rapat).`);
      } else if (ml <= 50) {
        msgs.push(`⚠️ <strong>Return ${ml} ml:</strong> Mulai aus (batas toleransi atas, pantau jika susah start panas).`);
      } else {
        msgs.push(`❌ <strong>Return ${ml} ml:</strong> Bocor balik tinggi! Wajib kalibrasi / ganti injektor silinder tersebut.`);
      }
    }

    if (!isNaN(v)) {
      if (v >= 20.5) {
        msgs.push(`✅ <strong>Cranking ${v}V:</strong> Daya aki & starter kuat untuk memutar tekanan rail.`);
      } else if (v >= 18.5) {
        msgs.push(`⚠️ <strong>Cranking ${v}V:</strong> Tegangan mulai drop (cek kepala aki, kabel massa, atau arus starter berat).`);
      } else {
        msgs.push(`❌ <strong>Cranking ${v}V:</strong> Drop terlalu dalam! ECU bisa gagal memerintahkan injektor menyemprot.`);
      }
    }

    outEl.innerHTML = msgs.length > 0 ? msgs.join('<br/>') : 'Masukkan angka ukur di atas untuk analisis otomatis.';
  }

  inpReturn.addEventListener('input', updateEvaluation);
  inpVolt.addEventListener('input', updateEvaluation);
})();

// ================= FITUR PINTAR 3: KONVERTER SATUAN & LOGBOOK UNIT =================
(function initConverterAndLogbook() {
  const container = document.querySelector('.container');
  const calcPanel = document.getElementById('smartCalcPanel');
  if (!container || !calcPanel) return;

  const smartBar = calcPanel.previousElementSibling;
  if (smartBar) {
    const convBtn = document.createElement('button');
    convBtn.id = 'toggleConvBtn';
    convBtn.style.cssText = 'flex:1; min-width:150px; background:linear-gradient(135deg,#d97706,#b45309); color:#fff; border:none; padding:10px 12px; border-radius:8px; font-weight:700; font-size:0.84rem; cursor:pointer;';
    convBtn.innerHTML = '🔧 Konverter & Log Unit';
    smartBar.insertBefore(convBtn, smartBar.children[2]);

    convBtn.addEventListener('click', () => {
      convPanel.style.display = convPanel.style.display === 'none' ? 'block' : 'none';
    });
  }

  const convPanel = document.createElement('div');
  convPanel.id = 'smartConvPanel';
  convPanel.style.cssText = 'display:none; background:#1e293b; border:1px solid #f59e0b; border-radius:10px; padding:14px; margin-bottom:14px;';

  convPanel.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
      <strong style="color:#fcd34d; font-size:0.92rem;">KONVERTER SATUAN TEKNIS & LOGBOOK UNIT</strong>
      <button id="closeConvBtn" style="background:transparent; border:none; color:#94a3b8; font-size:1rem; cursor:pointer;">✕</button>
    </div>

    <!-- 1. Konverter Tekanan (Bar / MPa / PSI) & Torsi (Nm / kgf.m) -->
    <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:10px; margin-bottom:10px;">
      <div style="font-size:0.78rem; color:#38bdf8; font-weight:700; margin-bottom:6px;">A. KONVERTER TEKANAN (BAR / MPA / PSI) & TORSI (NM / KGF.M)</div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <div>
          <label style="font-size:0.72rem; color:#94a3b8;">Tekanan (input Bar):</label>
          <input type="number" step="0.1" id="inpBar" placeholder="Misal: 8 atau 1600" style="width:100%; padding:7px; border-radius:6px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:0.84rem;" />
          <div id="outPressure" style="font-size:0.76rem; color:#7dd3fc; margin-top:4px;">MPa: - | PSI: -</div>
        </div>
        <div>
          <label style="font-size:0.72rem; color:#94a3b8;">Momen Torsi (input Nm):</label>
          <input type="number" step="1" id="inpNm" placeholder="Misal: 600" style="width:100%; padding:7px; border-radius:6px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:0.84rem;" />
          <div id="outTorque" style="font-size:0.76rem; color:#6ee7b7; margin-top:4px;">kgf.m: - | lbf.ft: -</div>
        </div>
      </div>
    </div>

    <!-- 2. Catatan Logbook Unit Lapangan -->
    <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:10px;">
      <div style="font-size:0.78rem; color:#10b981; font-weight:700; margin-bottom:6px;">B. CATATAN LOGBOOK UNIT CEPAT</div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
        <input type="text" id="logUnitCode" placeholder="No. Unit (misal: DT-502)" style="padding:7px; border-radius:6px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:0.82rem;" />
        <input type="text" id="logHm" placeholder="HM / KM (misal: 4.250 HM)" style="padding:7px; border-radius:6px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:0.82rem;" />
      </div>
      <input type="text" id="logNote" placeholder="Temuan / tindakan (misal: ganti SCV, tekanan rail normal)" style="width:100%; padding:7px; border-radius:6px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:0.82rem; margin-bottom:8px;" />
      <button id="saveLogBtn" style="background:#10b981; color:#0f172a; border:none; padding:7px 12px; border-radius:6px; font-weight:700; font-size:0.8rem; cursor:pointer; width:100%;">
        + Simpan ke Logbook
      </button>
      <div id="logListView" style="margin-top:10px; display:flex; flex-direction:column; gap:6px; max-height:180px; overflow-y:auto;"></div>
    </div>
  `;

  container.insertBefore(convPanel, calcPanel.nextSibling);

  document.getElementById('closeConvBtn').addEventListener('click', () => {
    convPanel.style.display = 'none';
  });

  // Hitung konversi tekanan & torsi
  const inpBar = document.getElementById('inpBar');
  const inpNm = document.getElementById('inpNm');
  const outPressure = document.getElementById('outPressure');
  const outTorque = document.getElementById('outTorque');

  inpBar.addEventListener('input', () => {
    const bar = parseFloat(inpBar.value);
    if (isNaN(bar)) {
      outPressure.innerText = 'MPa: - | PSI: -';
      return;
    }
    const mpa = (bar * 0.1).toFixed(2);
    const psi = (bar * 14.5038).toFixed(1);
    outPressure.innerText = `MPa: ${mpa} | PSI: ${psi}`;
  });

  inpNm.addEventListener('input', () => {
    const nm = parseFloat(inpNm.value);
    if (isNaN(nm)) {
      outTorque.innerText = 'kgf.m: - | lbf.ft: -';
      return;
    }
    const kgfm = (nm / 9.80665).toFixed(1);
    const lbfft = (nm * 0.737562).toFixed(1);
    outTorque.innerText = `kgf.m: ${kgfm} | lbf.ft: ${lbfft}`;
  });

  // Logbook localStorage
  function renderLogs() {
    const logs = JSON.parse(localStorage.getItem('hino500_unit_logs') || '[]');
    const listView = document.getElementById('logListView');
    if (!listView) return;

    if (logs.length === 0) {
      listView.innerHTML = `<div style="font-size:0.78rem; color:#94a3b8;">Belum ada catatan log unit tersimpan.</div>`;
      return;
    }

    listView.innerHTML = logs.map((l, i) => `
      <div style="background:#1e293b; border:1px solid #334155; border-radius:6px; padding:8px; font-size:0.78rem; display:flex; justify-content:space-between; gap:8px; align-items:flex-start;">
        <div>
          <strong style="color:#fcd34d;">${l.unit || 'Unit'}</strong> <span style="color:#94a3b8;">(${l.hm || '-'} • ${l.date})</span><br/>
          <span style="color:#e2e8f0;">${l.note}</span>
        </div>
        <button data-del="${i}" class="del-log-btn" style="background:transparent; border:none; color:#f87171; font-size:0.85rem; cursor:pointer;">✕</button>
      </div>
    `).join('');

    listView.querySelectorAll('.del-log-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-del'));
        const current = JSON.parse(localStorage.getItem('hino500_unit_logs') || '[]');
        current.splice(idx, 1);
        localStorage.setItem('hino500_unit_logs', JSON.stringify(current));
        renderLogs();
      });
    });
  }

  document.getElementById('saveLogBtn').addEventListener('click', () => {
    const unit = document.getElementById('logUnitCode').value.trim();
    const hm = document.getElementById('logHm').value.trim();
    const note = document.getElementById('logNote').value.trim();
    if (!note) return;

    const logs = JSON.parse(localStorage.getItem('hino500_unit_logs') || '[]');
    logs.unshift({
      unit,
      hm,
      note,
      date: new Date().toLocaleDateString('id-ID')
    });
    localStorage.setItem('hino500_unit_logs', JSON.stringify(logs));

    document.getElementById('logNote').value = '';
    renderLogs();
  });

  renderLogs();
})();

// ================= TAB 5: INDIKATOR DASHBOARD, RELAY & FUSE BOX HINO 500 =================
const dashboardIndicators = [
  // --- LAMPU MERAH (STOP / BAHAYA KRITIS) ---
  {
    group: 'red',
    color: 'lamp-red',
    badge: 'MERAH',
    name: 'Tekanan Angin Rem Rendah (Air Pressure Warning)',
    state: 'Menyala + Buzzer Bunyi Keras',
    cause: 'Tekanan tangki angin di bawah ± 5.0 bar. Dipicu kompresor lemah, kebocoran di brake chamber/relay valve/foot valve, atau purge valve air dryer bocor.',
    action: 'Jangan jalankan unit; tunggu tekanan naik hingga buzzer mati sambil dengarkan titik kebocoran angin.'
  },
  {
    group: 'red',
    color: 'lamp-red',
    badge: 'MERAH',
    name: 'Tekanan Oli Mesin Rendah (Engine Oil Pressure)',
    state: 'Menyala Saat Mesin Hidup',
    cause: 'Level oli mesin kurang, oli encer tercampur solar (fuel dilution), strainer oli buntu, pompa oli aus, atau switch tekanan oli error.',
    action: 'Segera matikan mesin; periksa dipstick oli dan ukur tekanan oli aktual memakai mechanical pressure gauge.'
  },
  {
    group: 'red',
    color: 'lamp-red',
    badge: 'MERAH',
    name: 'Pengisian Aki 24V / Charge Warning',
    state: 'Menyala Saat Mesin Hidup',
    cause: 'V-belt alternator kendor/putus, IC regulator atau brush alternator aus, sekring ALT putus, atau kabel terminal aki 24V kendor.',
    action: 'Ukur tegangan pengisian di aki saat mesin hidup (normal 27.5V – 28.8V DC) dan cek kekencangan V-belt.'
  },
  {
    group: 'red',
    color: 'lamp-red',
    badge: 'MERAH',
    name: 'Overheat Air Radiator (Coolant Overheat Warning)',
    state: 'Jarum Mentok H / Lampu Merah Menyala',
    cause: 'Air radiator kurang/bocor, kisi radiator & intercooler tertutup lumpur kering, thermostat macet tertutup, water pump aus, atau viscous fan lemah.',
    action: 'Turunkan beban, biarkan mesin idle beberapa menit sebelum dimatikan (kecuali air habis total/selang pecah), lalu cek sistem pendingin.'
  },
  {
    group: 'red',
    color: 'lamp-red',
    badge: 'MERAH',
    name: 'Cab Lock Warning (Pengait Kabin Belum Terkunci)',
    state: 'Menyala + Buzzer Saat Kabin Diturunkan',
    cause: 'Tuas pengunci kabin belakang belum mengunci penuh atau limit switch pengait kabin kotor/kabel putus.',
    action: 'Jungkit ulang kabin sedikit lalu turunkan hingga pengait mengunci rapat dan pasang safety pin.'
  },
  {
    group: 'red',
    color: 'lamp-red',
    badge: 'MERAH',
    name: 'Parking Brake (Rem Parkir / Handbrake)',
    state: 'Menyala Saat Tuas Rem Parkir Ditarik',
    cause: 'Normal menyala saat parkir; jika tetap menyala saat tuas sudah dilepas, cek tekanan angin sirkuit parkir atau switch handbrake.',
    action: 'Pastikan tekanan angin tangki sudah di atas 6.5 bar sebelum melepas rem parkir.'
  },

  // --- LAMPU KUNING / AMBER (PERINGATAN & EMISI) ---
  {
    group: 'amber',
    color: 'lamp-amber',
    badge: 'KUNING',
    name: 'Check Engine / MIL (Malfunction Indicator Lamp)',
    state: 'Menyala Terus atau Berkedip',
    cause: 'Gangguan pada sistem Common Rail (SCV, FRP, injektor), sensor mesin (CKP, CMP, MAP, ECT, APS), atau tegangan ECU.',
    action: 'Tarik kode DTC pakai scanner HINO DX atau baca kode kedipan manual untuk memastikan sensor/aktuator yang error.'
  },
  {
    group: 'amber',
    color: 'lamp-amber',
    badge: 'KUNING',
    name: 'DPR (Diesel Particulate Active Reduction) - Euro 4',
    state: 'Berkedip (Perlu Regen) / Menyala Terus (Derating)',
    cause: 'Penumpukan jelaga (soot) di dalam DPR muffler karena sering idle lama, regenerasi ditunda, atau pipa DP sensor tersumbat.',
    action: 'Lakukan Manual Regeneration di tempat aman; jika menyala terus dan tenaga drop, lakukan Forced Regen via HINO DX.'
  },
  {
    group: 'amber',
    color: 'lamp-amber',
    badge: 'KUNING',
    name: 'Water Separator / Fuel Filter Warning',
    state: 'Menyala Saat Mesin Hidup',
    cause: 'Air sudah menumpuk di dasar mangkuk sedimenter/water separator atau sensor pelampung air korslet.',
    action: 'Buka keran pembuangan bawah water separator, kuras air, lalu pompa tangan (primer pump) hingga padat.'
  },
  {
    group: 'amber',
    color: 'lamp-amber',
    badge: 'KUNING',
    name: 'Air Filter Clogged (Filter Udara Buntu)',
    state: 'Menyala Saat Digas / Beban Berat',
    cause: 'Elemen luar (outer) filter udara penuh debu/lumpur kering atau vacuum switch di pipa intake bermasalah.',
    action: 'Bersihkan elemen luar filter udara dengan angin bertekanan dari arah dalam ke luar (jangan semprot inner filter).'
  },
  {
    group: 'amber',
    color: 'lamp-amber',
    badge: 'KUNING',
    name: 'ABS Warning Lamp (Unit Euro 4 / Sistem ABS)',
    state: 'Menyala Terus Saat Jalan',
    cause: 'Sensor kecepatan roda ABS putus/kotor serbuk besi, celah ke tone ring terlalu jauh, atau modulator valve bermasalah.',
    action: 'Rem angin tetap berfungsi normal tanpa anti-lock; periksa soket sensor roda depan/belakang dan baca fault ABS.'
  },
  {
    group: 'amber',
    color: 'lamp-amber',
    badge: 'KUNING',
    name: 'Intake Air Heater / Glow Indicator',
    state: 'Menyala Saat Kunci Kontak ON (Pagi Hari)',
    cause: 'Normal menyala sebentar saat pemanasan awal; jika berkedip terus, relay pemanas atau elemen intake heater bermasalah.',
    action: 'Tunggu lampu padam sebelum memutar kunci ke posisi START agar proses pembakaran awal lebih mudah.'
  },

  // --- LAMPU HIJAU / BIRU (STATUS OPERASIONAL) ---
  {
    group: 'green',
    color: 'lamp-green',
    badge: 'HIJAU',
    name: 'Inter-Axle Diff Lock / PTO / Exhaust Brake / High-Low',
    state: 'Menyala Saat Fitur Diaktifkan',
    cause: 'Menandakan kunci gardan antar-as aktif, pompa PTO dump bekerja, exhaust brake aktif, atau posisi gigi transmisi Low/High.',
    action: 'Jika lampu tidak mau mati saat saklar sudah OFF, periksa solenoid angin dan switch indikator di gardan/transmisi.'
  }
];

const relayFuseData = [
  {
    loc: 'Box Aki / Sasis Dekat Baterai (Main Fusible Link & Battery Relay)',
    items: [
      { code: 'FUSIBLE LINK 80A–100A', amp: '80A / 100A', desc: 'Sekring utama arus B+ dari aki 24V menuju kunci kontak, alternator, dan fuse box kabin. Jika putus: seluruh kelistrikan kabin mati total.' },
      { code: 'FUSIBLE LINK HEATER 60A–80A', amp: '60A / 80A', desc: 'Suplai arus besar menuju relay Intake Air Heater (pemanas udara masuk).' },
      { code: 'BATTERY RELAY 24V', amp: 'Relay Utama', desc: 'Memutus dan menghubungkan massa/positif utama 24V saat kunci kontak diputar ON/OFF.' },
      { code: 'STARTER RELAY 24V', amp: 'Relay Besar', desc: 'Meneruskan arus dari kunci kontak START ke terminal 50 solenoid motor starter. Jika rusak: hanya bunyi cetek halus di sasis tanpa memutar starter.' }
    ]
  },
  {
    loc: 'Fuse & Relay Box Dalam Kabin (Dashboard Sisi Penumpang / Bawah Setir)',
    items: [
      { code: 'ENG / ECU MAIN', amp: '15A – 20A', desc: 'Suplai daya utama Engine ECU dan Main Relay. Jika putus: lampu Check Engine tidak menyala saat kontak ON dan mesin tidak bisa hidup.' },
      { code: 'INJECTOR / EDU', amp: '20A – 30A', desc: 'Daya penggerak injektor Common Rail. Jika putus: mesin cranking normal tapi injektor tidak menyemprot.' },
      { code: 'ALT / CHARGE (IG)', amp: '7.5A – 10A', desc: 'Arus eksitasi pengisian alternator. Jika putus: lampu aki di dashboard menyala terus dan alternator tidak mengisi.' },
      { code: 'METER / CLUSTER', amp: '10A', desc: 'Suplai panel spidometer, jarum solar, suhu, dan lampu indikator peringatan.' },
      { code: 'STOP / HORN', amp: '15A', desc: 'Lampu rem belakang dan klakson. Sering putus jika kabel lampu belakang atau switch pedal rem korslet ke sasis.' },
      { code: 'WIPER / WASHER', amp: '15A – 20A', desc: 'Motor wiper dan pompa air kaca depan. Putus jika bilah wiper dipaksa jalan saat kaca penuh lumpur kering.' },
      { code: 'ABS / DPR / EGR', amp: '15A – 20A', desc: 'Suplai modul ABS dan katup/sensor emisi Euro 4 (EGR & DPR).' },
      { code: 'SOLENOID (PTO / EXH / DIFF)', amp: '10A – 15A', desc: 'Arus menuju selenoid angin PTO dump, exhaust brake, dan inter-axle diff lock.' }
    ]
  }
];

let currentIndFilter = 'ALL';

function renderIndicators() {
  const container = document.getElementById('indicatorsContainer');
  if (!container) return;

  const filterBar = `
    <div class="filter-pills" style="margin-bottom:12px;">
      <button class="pill ${currentIndFilter === 'ALL' ? 'active' : ''}" data-ind="ALL">Semua Indikator</button>
      <button class="pill ${currentIndFilter === 'red' ? 'active' : ''}" data-ind="red">Lampu Merah (Bahaya)</button>
      <button class="pill ${currentIndFilter === 'amber' ? 'active' : ''}" data-ind="amber">Lampu Kuning (Peringatan)</button>
      <button class="pill ${currentIndFilter === 'green' ? 'active' : ''}" data-ind="green">Lampu Hijau (Status)</button>
      <button class="pill ${currentIndFilter === 'relay' ? 'active' : ''}" data-ind="relay">⚡ Relay & Fuse Box 24V</button>
    </div>
  `;

  let contentHtml = '';

  if (currentIndFilter === 'relay') {
    contentHtml = relayFuseData.map(box => `
      <div class="spec-card">
        <h3>${box.loc}</h3>
        <table class="spec-table">
          <thead>
            <tr>
              <th>Nama Fuse / Relay</th>
              <th>Kapasitas</th>
              <th>Fungsi & Gejala Jika Putus/Rusak</th>
            </tr>
          </thead>
          <tbody>
            ${box.items.map(it => `
              <tr>
                <td><strong>${it.code}</strong></td>
                <td class="val-mono">${it.amp}</td>
                <td>${it.desc}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `).join('');
  } else {
    const filtered = dashboardIndicators.filter(ind => currentIndFilter === 'ALL' || ind.group === currentIndFilter);
    contentHtml = `<div class="ind-grid">${filtered.map(ind => `
      <div class="ind-card">
        <div class="ind-head">
          <div class="ind-lamp ${ind.color}">${ind.badge}</div>
          <div>
            <div class="ind-title">${ind.name}</div>
            <div class="ind-state">${ind.state}</div>
          </div>
        </div>
        <div class="ind-body">
          <p><strong>Penyebab Umum:</strong> ${ind.cause}</p>
          <p style="margin-bottom:0;"><strong>Tindakan Cepat:</strong> ${ind.action}</p>
        </div>
      </div>
    `).join('')}</div>`;
  }

  container.innerHTML = filterBar + contentHtml;

  container.querySelectorAll('.pill[data-ind]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentIndFilter = btn.getAttribute('data-ind');
      renderIndicators();
    });
  });
}

renderIndicators();
