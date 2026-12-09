(function () {
  'use strict';

  window.RISALAH_QUIZ_GROUPS = [
    { id: 'dawatuna', risalahId: 'dawatuna', short: '01. Da‘watunā', title: 'Risalah 01: Da‘watunā (Seruan Dakwah Kami)' },
    { id: 'ila_ayyi_syai', risalahId: 'ila_ayyi_syai', short: '02. Ilā Ayyi Syai’', title: 'Risalah 02: Ilā Ayyi Syai’in Nad‘un-Nās?' },
    { id: 'hal_nahnu', risalahId: 'hal_nahnu', short: '03. Hal Naḥnu', title: 'Risalah 03: Hal Naḥnu Qawmun ‘Amaliyyūn?' },
    { id: 'muhimmatuna', risalahId: 'muhimmatuna', short: '04. Muhimmatunā', title: 'Risalah 04: Muhimmatunā (Misi Kita)' }
  ];

  window.RISALAH_QUIZ = [
    // ===================== 1. DAWATUNA (16: 6s, 3m, 3mt, 2tf, 2f) =====================
    {
      groupId: 'dawatuna',
      type: 'single',
      topic: 'Keterusterangan & Pembersihan Diri',
      q: 'Mengapakah Imam Hasan al-Banna memulakan Risalah Da‘watunā dengan prinsip Keterusterangan (al-Muṣāraḥah) dan Pembersihan Diri (al-Barā’ah)?',
      opts: [
        'Untuk menyembunyikan matlamat dakwah daripada pemerintah tempatan',
        'Untuk menegaskan bahawa dakwah ini telus tanpa agenda tersembunyi, bersih daripada habuan kebendaan atau pangkat, serta lahir daripada kasih sayang (al-‘āṭifah) terhadap umat',
        'Untuk mengumpul sumbangan derma awam secara paksa',
        'Untuk menggantikan keikhlasan dengan retorik kepartian'
      ],
      ans: 1,
      exp: 'Tiga fasal pertama Da‘watunā menegakkan keterusterangan, keikhlasan mutlak (al-barā’ah), dan kasih sayang sejati terhadap penderitaan umat.'
    },
    {
      groupId: 'dawatuna',
      type: 'single',
      topic: 'Lillāhil-Faḍlu wal-Minnah',
      q: 'Berdasarkan Surah al-Ḥujurāt ayat 17 dalam Fasal 4 Da‘watunā, apakah sikap yang mesti ditolak keras oleh para pendakwah?',
      opts: [
        'Berdakwah kepada golongan berada dan terpelajar',
        'Mengungkit jasa dan budi dalam perjuangan, kerana segala hidayah dan kejayaan ialah kurnia milik Allah semata-mata',
        'Menggunakan media komunikasi moden',
        'Menghafal nas al-Quran dan hadis sahih'
      ],
      ans: 1,
      exp: 'Fasal 4 ("Lillāhil-Faḍlu wal-Minnah") mendidik hati agar sentiasa tawaduk dan tidak sekali-kali mengungkit jasa atas nikmat iman dan amal.'
    },
    {
      groupId: 'dawatuna',
      type: 'single',
      topic: 'Dua Jenis Keimanan (Īmānāni)',
      q: 'Apakah perbezaan utama antara "Iman Terbius" (lesu) dan "Iman Menyala-nyala" dalam Fasal 8 Da‘watunā?',
      opts: [
        'Kedua-duanya melahirkan keberanian jihad yang sama di lapangan',
        'Iman yang lesu sekadar menjadi adat warisan tanpa amal pembaharuan, sedangkan iman yang hidup membuahkan semangat kerja, pengorbanan, dan kepekaan terhadap nasib umat',
        'Iman yang menyala-nyala hanya terhad kepada golongan ahli ibadah di masjid tanpa kerja kemasyarakatan',
        'Iman terbius lebih mulia kerana tidak mengundang kecaman masyarakat'
      ],
      ans: 1,
      exp: 'Iman yang hidup tidak pernah pasif; ia menyalakan azam perubahan serta tanggungjawab membela Islam.'
    },
    {
      groupId: 'dawatuna',
      type: 'single',
      topic: 'Pendakwah Moden & Revolusi Wasilah',
      q: 'Apakah tuntutan Imam Hasan al-Banna dalam Fasal 10 & 11 ("Pendakwah Terlatih & Revolusi Wasilah") apabila melihat propaganda asing menggunakan akhbar, radio dan teater?',
      opts: [
        'Mengharamkan umat Islam menggunakan sebarang alat komunikasi moden',
        'Membentuk barisan pendakwah terlatih secara profesional yang menguasai ilmu dan memanfaatkan media serta wasilah komunikasi semasa untuk menyampaikan Islam',
        'Menyerahkan urusan media sepenuhnya kepada parti sekular',
        'Cukup dengan menulis surat peribadi tanpa penerbitan awam'
      ],
      ans: 1,
      exp: 'Revolusi wasilah menuntut pendakwah memiliki kepakaran sistematik dan menguasai pentas media untuk memartabatkan dakwah Islam.'
    },
    {
      groupId: 'dawatuna',
      type: 'single',
      topic: 'Fiqh Ikhtilaf (Fasal 16)',
      q: 'Bagaimanakah pendirian Da‘watunā terhadap perselisihan fiqh dan mazhab (Fasal 16: Fiqh Ikhtilaf)?',
      opts: [
        'Memecah-belahkan saf kerana perbezaan perkara furu‘ ranting',
        'Berlapang dada dalam khilaf ijtihadi yang diiktiraf syarak, mengekalkan kasih sayang dan perpaduan saf, serta membezakan perkara pokok yang disepakati dengan cabang yang boleh bertoleransi',
        'Mewajibkan semua umat mengikut satu pandangan fiqh walaupun tanpa dalil',
        'Meninggalkan terus kajian fiqh dan usul al-fiqh'
      ],
      ans: 1,
      exp: 'Fiqh Ikhtilaf menuntut perpaduan hati di sebalik perbezaan ijtihad cabang yang sah di sisi syarak.'
    },
    {
      groupId: 'dawatuna',
      type: 'single',
      topic: 'Tiga Rukun Wasilah Kebangkitan & Penutup',
      q: 'Apakah tiga rukun utama wasilah kebangkitan yang digariskan dalam Fasal 20 Da‘watunā sebelum seruan bergabung bahu pada penutup risalah?',
      opts: [
        'Kekayaan peribadi, pangkat rasmi, dan kemasyhuran media',
        'Manhaj yang sahih (al-Quran & Sunnah tulen), pekerja yang mukmin lagi terlatih, serta kepimpinan yang teguh lagi dipercayai',
        'Retorik politik, penangguhan amal, dan perdebatan mazhab',
        'Pengasingan diri, sikap pesimis, dan penolakan teknologi'
      ],
      ans: 1,
      exp: 'Transformasi umat memerlukan manhaj yang sahih, barisan pekerja beriman, dan kepimpinan yang kukuh di atas kepercayaan ahli.'
    },
    {
      groupId: 'dawatuna',
      type: 'multi',
      topic: 'Empat Golongan Manusia (Aṣnāf Arba‘ah)',
      q: 'Dalam Fasal 5 ("Empat Golongan Manusia Berhadapan Dakwah"), pilih golongan yang disenaraikan oleh Imam Hasan al-Banna:',
      opts: [
        'Golongan Mukmin yang telah yakin dengan kebenaran lalu bersedia memikul beban dakwah',
        'Golongan Mutaraddid (ragu-ragu / teragak-agak) yang belum jelas hakikat seruan',
        'Golongan Nāfi‘ / Pencari Manfaat duniawi yang hanya mendekat jika ada untung peribadi',
        'Golongan yang terus disahkan masuk syurga tanpa perlu diuji amalannya'
      ],
      ans: [0, 1, 2],
      exp: 'Empat kategori manusia itu ialah Mukmin, Mutaraddid (ragu), Mu‘ānid/Nāfi‘ (penentang/mementingkan faedah diri) — masing-masing disantuni dengan hikmah tersendiri.'
    },
    {
      groupId: 'dawatuna',
      type: 'multi',
      topic: 'Islam Syumul & Penilaian Fahaman Semasa',
      q: 'Pilih prinsip yang TEPAT daripada Fasal 12 ("Islāmunā") dan Fasal 13–15 mengenai Patriotisme & Kebangsaan:',
      opts: [
        'Islam ialah ajaran syumul yang menolak faham sempit dan merangkumi akidah, ibadah, akhlak, politik serta masyarakat',
        'Kewatanan (al-Waṭaniyyah) yang bertujuan membela tanah air daripada kezaliman dan mengasihi penduduknya diiktiraf Islam selagi berpaksikan tauhid',
        'Asabiyyah kebangsaan jahiliah yang memperjuangkan kesombongan bangsa atau memerangi sesama Muslim ditolak keras oleh Islam',
        'Islam menolak semua bentuk cinta tanah air walaupun bertujuan memelihara keselamatan rumah dan maruah umat'
      ],
      ans: [0, 1, 2],
      exp: 'Da‘watunā memisahkan secara adil antara waṭaniyyah kemerdekaan yang mulia dengan asabiyyah jahiliah yang memecah-belah persaudaraan iman.'
    },
    {
      groupId: 'dawatuna',
      type: 'multi',
      topic: 'Diagnosis Penyakit & Optimisme Kebangkitan',
      q: 'Pilih rumusan yang BETUL tentang rawatan dan harapan kebangkitan umat dalam Fasal 17–19 Da‘watunā:',
      opts: [
        'Kejatuhan umat Islam adalah seperti tubuh yang sakit dan boleh dirawat, bukan kematian mutlak',
        'Enam gejala penyakit kronik umat Timur meliputi penyimpangan politik, perebutan kuasa, kecelaruan sistem dan kemalasan sosial',
        'Pendakwah wajib memupuk optimisme berteraskan sunnatullah sejarah dan menolak sikap berputus asa',
        'Umat Timur disarankan menyerah kalah sahaja kepada penjajah kerana kebangkitan mustahil berlaku'
      ],
      ans: [0, 1, 2],
      exp: 'Imam Hasan al-Banna mendiagnosis penyakit umat secara klinikal bukan untuk menimbulkan putus asa, sebaliknya memulakan rawatan dengan penuh keyakinan kepada Allah.'
    },
    {
      groupId: 'dawatuna',
      type: 'match',
      topic: 'Padanan Tonggak Jiwa Pendakwah (Da‘watunā)',
      q: 'Padankan istilah Arab dalam pembukaan Da‘watunā (Kolum A) dengan maksudnya (Kolum B):',
      pairs: [
        { a: 'Al-Muṣāraḥah (المصارحة)', b: 'Keterusterangan matlamat dan manhaj tanpa kepura-puraan' },
        { a: 'Al-Barā’ah (البراءة)', b: 'Pembersihan diri mutlak daripada kepentingan habuan dan pangkat' },
        { a: 'Al-‘Āṭifah (العاطفة)', b: 'Limpahan kasih sayang yang menggerakkan khidmat untuk umat' },
        { a: 'Al-Fanā’ (الفناء)', b: 'Kesediaan menyerahkan komitmen penuh jiwa, harta dan masa' }
      ],
      exp: 'Keempat-empat sifat jiwa ini membezakan pendakwah sejati daripada penggerak kepentingan peribadi.'
    },
    {
      groupId: 'dawatuna',
      type: 'match',
      topic: 'Padanan Neraca Penilaian Idea & Khilaf',
      q: 'Padankan konsep dalam Da‘watunā (Kolum A) dengan ketetapannya (Kolum B):',
      pairs: [
        { a: 'Al-Wuḍūḥ (Kejelasan Prinsip)', b: 'Berpijak kepada prinsip Islam yang jelas, kukuh dan disepakati' },
        { a: 'Al-Waṭaniyyah al-Islāmiyyah', b: 'Sempadan watan berpandukan akidah serta kasih membebaskan tanah air' },
        { a: 'Fiqh Ikhtilaf', b: 'Menjaga ukhuwah dan perpaduan saf dalam perkara cabang ijtihadi' },
        { a: 'Seruan Nabi Yūsuf a.s. (Penutup)', b: 'Ajakan berganding bahu memegang amanah perjuangan secara ikhlas' }
      ],
      exp: 'Prinsip yang jelas memelihara jati diri, manakala Fiqh Ikhtilaf menjaga ukhuwah.'
    },
    {
      groupId: 'dawatuna',
      type: 'match',
      topic: 'Padanan Penyakit Umat & Wasilah Kebangkitan',
      q: 'Padankan elemen pemulihan dalam Fasal 17–20 Da‘watunā (Kolum A) dengan perinciannya (Kolum B):',
      pairs: [
        { a: 'Analogi Tubuh Sakit (Ilā al-‘Ilāj)', b: 'Kejatuhan umat boleh pulih dengan diagnosis tepat dan rawatan sabar' },
        { a: 'Amalun wa Syu‘ūr (Harapan)', b: 'Optimisme sunnatullah bahawa malam gelita pasti disusuli fajar' },
        { a: 'Rukun Pertama (Manhaj)', b: 'Kembali kepada sumber al-Quran dan Sunnah yang sahih lagi segar' },
        { a: 'Rukun Kedua & Ketiga', b: 'Pekerja mukmin yang terlatih berserta kepimpinan yang dipercayai' }
      ],
      exp: 'Kebangkitan menuntut paduan manhaj wahyu, kader beramal dan kepimpinan amanah.'
    },
    {
      groupId: 'dawatuna',
      type: 'tf',
      topic: 'Kesesuaian Nama Islam & Faham Semasa',
      q: 'Dalam Fasal 13 Da‘watunā, segala gagasan atau fahaman semasa yang selari dan bertepatan dengan prinsip Islam diterima dengan lapang dada, manakala bahagian yang menyanggahi Islam ditolak secara berprinsip.',
      ans: true,
      exp: 'Benar! Neraca Islam bersifat adil: hikmah yang selari dengan prinsip syarak disambut, dan penyimpangan ditolak dengan hujah.'
    },
    {
      groupId: 'dawatuna',
      type: 'tf',
      topic: 'Tuntutan Komitmen dalam Al-Fanā’',
      q: 'Menurut Fasal 6 ("Al-Fanā’"), dakwah Islam mencukupi dengan penglibatan sambilan di hujung minggu tanpa memerlukan kesediaan berkorban jiwa, harta dan masa apabila keadaan menuntut.',
      ans: false,
      exp: 'Salah! Al-Fanā’ menegaskan bahawa risalah kebangkitan menuntut kesetiaan dan kesungguhan menyeluruh daripada para penggalasnya.'
    },
    {
      groupId: 'dawatuna',
      type: 'fill',
      topic: 'Lengkapkan Asas Jiwa Da‘watunā',
      q: 'Lengkapkan empat rukun pembuka dalam Da‘watunā:',
      parts: [
        'Dakwah ini berpegang kepada prinsip [0] (telus tanpa agenda tersembunyi), menyucikan niat daripada habuan dunia ([1]), dan digerakkan oleh kasih sayang tulus kepada umat manusia.'
      ],
      blanks: [
        { opts: ['al-muṣāraḥah', 'ta‘aṣṣub', 'pengasingan'], ans: 0 },
        { opts: ['al-barā’ah', 'kemegahan', 'perdebatan'], ans: 0 }
      ],
      exp: 'Al-Muṣāraḥah (keterusterangan) dan al-Barā’ah (kebersihan diri) menjadi tunjang keyakinan dakwah.'
    },
    {
      groupId: 'dawatuna',
      type: 'fill',
      topic: 'Lengkapkan Wasilah Kebangkitan Da‘watunā',
      q: 'Isikan tempat kosong bagi Tiga Rukun Wasilah Kebangkitan (Fasal 20):',
      parts: [
        'Transformasi umat bergantung kepada tiga rukun utama iaitu [0] yang sahih daripada al-Quran dan Sunnah, barisan pekerja beriman, serta [1] yang tegas dan amanah.'
      ],
      blanks: [
        { opts: ['manhaj', 'propaganda partisan', 'adat tempatan'], ans: 0 },
        { opts: ['kepimpinan', 'perseteruan', 'kekayaan peribadi'], ans: 0 }
      ],
      exp: 'Manhaj sahih, kader mukmin dan kepimpinan amanah adalah tiga rukun kebangkitan.'
    },

    // ===================== 2. ILA AYYI SYAI' (18: 7s, 3m, 3mt, 2tf, 3f) =====================
    {
      groupId: 'ila_ayyi_syai',
      type: 'single',
      topic: 'Neraca Mutlak (Al-Miqyās)',
      q: 'Dalam Fasal 2 ("Al-Miqyās"), apakah neraca mutlak yang dijadikan ukuran untuk menilai kebenaran matlamat, gaya, dan wasilah perjuangan?',
      opts: [
        'Pandangan tokoh politik Barat yang sedang berkuasa',
        'Al-Quran al-Karim sebagai neraca wahyu yang menyatukan akidah, maslahat sosial dan perundangan adil',
        'Tradisi turun-temurun tanpa penyaringan syarak',
        'Emosi kemarahan kelompok belia semata-mata'
      ],
      ans: 1,
      exp: 'Al-Miqyās meletakkan al-Quran al-Karim sebagai penimbang mutlak bagi menyelaraskan persepsi serta menilai segala tindakan.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'single',
      topic: 'Kewalian Muslim: Pengorbanan, Bukan Eksploitasi (Surah al-Tawbah: 111)',
      q: 'Bagaimanakah Fasal 5 mendefinisikan kepimpinan duniawi seorang Muslim (Wiṣāyatul-Muslim)?',
      opts: [
        'Hak istimewa untuk mengeksploitasi kekayaan bangsa lain sesuka hati',
        'Kontrak perhambaan kepada Allah untuk memelihara keadilan, membimbing manusia dan berkorban jiwa harta mengikut Surah al-Tawbah ayat 111 — bukan eksploitasi',
        'Penguasaan ekonomi melalui monopoli riba',
        'Jawatan kehormat tanpa tanggungjawab moral'
      ],
      ans: 1,
      exp: 'Wiṣāyatul-Muslim ialah amanah pengorbanan ("tadhḥiyah lā istifādah") demi membela keadilan untuk seluruh manusia.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'single',
      topic: 'Matlamat Asas Segala Tindakan & Sumber Dana',
      q: 'Bagaimanakah Imam Hasan al-Banna menjawab soalan pengkritik tentang sumber kewangan gerakan ("Min Ainal-Māl?", Fasal 10)?',
      opts: [
        'Daripada dana rahsia kuasa asing',
        'Daripada wang poket anggota gerakan sendiri yang berkorban menyisihkan sebahagian nafkah harian mereka demi keredaan Allah',
        'Daripada cukai paksaan ke atas peniaga luar',
        'Gerakan tidak memerlukan sebarang pengorbanan harta'
      ],
      ans: 1,
      exp: 'Kemandirian kewangan gerakan berpunca daripada sumbangan suci ahli-ahlinya sendiri yang menjaga maruah dan kebebasan dakwah.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'single',
      topic: 'Kami dan Politik Siasah (Naḥnu was-Siyāsah)',
      q: 'Apakah pendirian Fasal 11 ("Kami dan Politik Siasah") mengenai penglibatan dakwah dalam urusan siasah?',
      opts: [
        'Mengharamkan umat Islam membincangkan pembebasan tanah air dan kedaulatan syariat',
        'Menolak politik kepartian sempit yang berpecah-belah, namun menegaskan bahawa memperjuangkan pembebasan tanah air dan kedaulatan syariat Allah ialah intipati Islam itu sendiri',
        'Menyerahkan urusan pemerintahan negara kepada penjajah selama-lamanya',
        'Menganggap perebutan kerusi lebih utama daripada tarbiah jiwa'
      ],
      ans: 1,
      exp: 'Jika politik bermakna pembebasan umat daripada cengkaman asing dan menegakkan syariat adil, maka ia sebahagian daripada Islam — bukan parti berebut kuasa.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'single',
      topic: 'Mengawal Kebenaran dengan Kekuatan & Futuhat Islām',
      q: 'Mengapakah Fasal 19 & 21 menggandingkan falsafah "Mengawal Kebenaran dengan Kekuatan" dan "Pembukaan sebagai Bimbingan (Al-Fatḥu Irsyādun wa Iṣlāḥ)"?',
      opts: [
        'Untuk membenarkan penindasan ke atas rakyat negeri yang dibuka',
        'Kerana kebenaran tanpa kekuatan pelindung akan dipijak kebatilan, namun kekuatan Islam digunakan semata-mata untuk membimbing, memelihara kedamaian, dan menegakkan keadilan — berbeza daripada penjajahan kolonial',
        'Untuk mengaut hasil bumi negara lemah secara paksa',
        'Kerana hujah dan hikmah tidak lagi diperlukan apabila kekuatan dimiliki'
      ],
      ans: 1,
      exp: 'Kekuatan dalam Islam ialah benteng menjaga kebenaran dan keadilan sejagat setelah hujah disampaikan, bukan penindasan imperialis.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'single',
      topic: 'Dari Mana Kita Bermula? (Fasal 23)',
      q: 'Dalam Fasal 23 ("Min Aina Nabda’?"), di manakah titik mula sebenar bagi membina semula kebangkitan umat yang runtuh?',
      opts: [
        'Terus merampas tampuk kerajaan sebelum membina akhlak masyarakat',
        'Bermula dengan membina jiwa insan (tarbiyatun-nufūs) berasaskan iman yang teguh, perpaduan hati, dan cita-cita pengorbanan',
        'Menukar nama jalan dan bangunan kerajaan dahulu',
        'Menunggu bantuan luar sebelum memulakan kerja tempatan'
      ],
      ans: 1,
      exp: 'Kebangkitan sebenar bermula dengan tarbiyatun-nufūs — membina insan beriman sebelum membangunkan institusi dan negara.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'single',
      topic: 'Model 5 Fasa Pembinaan Bangsa (Surah al-Qaṣaṣ)',
      q: 'Mengikut Fasal 30 ("Qiṣṣatu Ummatin Tatakawwan"), surah al-Quran manakah yang membentangkan model 5 fasa sunnatullah pembentukan umat melalui kisah Nabi Mūsā a.s.?',
      opts: [
        'Surah al-Mā’idah',
        'Surah al-Qaṣaṣ',
        'Surah al-Fīl',
        'Surah al-Kawthar'
      ],
      ans: 1,
      exp: 'Fasal 30 merujuk Surah al-Qaṣaṣ untuk memperlihatkan kitaran sunnatullah: daripada penindasan, tarbiah jiwa, dan kepimpinan sabar menuju pemerkasaan umat.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'multi',
      topic: 'Empat Orientasi Haluan Hidup & Sumber Kekuatan',
      q: 'Pilih maklumat yang TEPAT daripada Fasal 4 ("Matlamat Kehidupan") dan Fasal 14 ("Sumber Kekuatan Teragung"):',
      opts: [
        'Al-Quran mendedahkan bahawa haluan hidup paling mulia ialah pengabdian diri kepada Allah dan pengislahan manusia, bukan syahwat haiwani',
        'Sumber kekuatan teragung seorang mukmin berpunca daripada keyakinan mutlak kepada Allah SWT, mengatasi rasa takut kepada makhluk',
        'Kekuatan rohani, kecekalan jiwa dan pergantungan kepada Allah menentukan kemenangan di sebalik kekurangan kebendaan (Fasal 24)',
        'Kekuatan kebendaan tanpa iman mencukupi untuk menjamin kebahagiaan abadi umat'
      ],
      ans: [0, 1, 2],
      exp: 'Gabungan Fasal 4, 14 dan 24 menanamkan tauhid sebagai sumber kekuatan jiwa mengatasi ketakutan material.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'multi',
      topic: 'Lima Tuntutan Perundangan & Sosial (Fasal 27)',
      q: 'Dalam Fasal 27 ("Iḥdharūl-Inḥirāf — Awasilah Penyimpangan"), tandakan tuntutan islah mendesak yang dikemukakan bagi membendung taklid buta kepada Barat:',
      opts: [
        'Penggubalan perundangan berasaskan Syariat Islam yang adil',
        'Reformasi sistem pendidikan agar berteraskan akhlak dan ilmu terpadu',
        'Pemeliharaan adab masyarakat daripada keruntuhan moral',
        'Penghapusan seluruh bahasa Arab daripada kurikulum sekolah rendah'
      ],
      ans: [0, 1, 2],
      exp: 'Fasal 27 menyeru reformasi perundangan Islam, pendidikan, moral sosial, ekonomi dan keadilan — jauh daripada meniru Barat membuta tuli.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'multi',
      topic: 'Misi Muslim & Keseimbangan Sahabat (Fasal 17 & 20)',
      q: 'Tandakan ciri-ciri syakhsiyah mukmin sebagaimana dirakamkan dalam Fasal 17, 20, dan 28:',
      opts: [
        'Menunaikan dua sayap misi (Surah al-Ḥajj: 77–78): ibadah khusyuk kepada Allah dan jihad kemasyarakatan membimbing manusia',
        'Bersifat "rahib di malam hari, pahlawan di siang hari" (ruhbānun bil-lail fursānun bin-nahār)',
        'Melahirkan ukhuwah sejagat yang meleburkan perkauman sempit kepada persaudaraan insan berasaskan akidah',
        'Mengasingkan diri daripada tanggungjawab keluarga dan masyarakat pada waktu siang'
      ],
      ans: [0, 1, 2],
      exp: 'Keseimbangan qiamullail malam dan khidmat jihad siang hari melahirkan peribadi Muslim yang utuh lagi membawa rahmat sejagat.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'match',
      topic: 'Padanan Istilah Kunci Risalah Ilā Ayyi Syai’',
      q: 'Padankan istilah dalam Risalah Kedua (Kolum A) dengan definisinya (Kolum B):',
      pairs: [
        { a: 'Al-Miqyās (Fasal 2)', b: 'Al-Quran sebagai neraca mutlak menilai matlamat dan wasilah' },
        { a: 'Wiṣāyatul-Muslim (Fasal 5)', b: 'Kepimpinan berbentuk pengorbanan amanah, bukan eksploitasi' },
        { a: 'Min Ainal-Māl? (Fasal 10)', b: 'Pembiayaan mandiri daripada sumbangan ikhlas poket ahli sendiri' },
        { a: 'Al-Minhāj al-Wāḍiḥ (Fasal 25)', b: 'Islam merangkumi akidah, ibadah, undang-undang adil dan akhlak' }
      ],
      exp: 'Istilah-istilah ini merumuskan jawapan Imam Hasan al-Banna terhadap persoalan hala tuju seruan Islam.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'match',
      topic: 'Padanan Kebangsaan, Kekuatan & Perubahan Sosial',
      q: 'Padankan konsep Fasal 12–29 (Kolum A) dengan huraiannya (Kolum B):',
      pairs: [
        { a: 'Qawmiyyah Bernasab Luhur', b: 'Kebangsaan Islam berpijak pada kalimat Tauhid dan ketakwaan' },
        { a: 'Ḥirāsatul-Ḥaqq bil-Quwwah', b: 'Kekuatan sebagai pelindung kebenaran dan keadilan, bukan kezaliman' },
        { a: 'Min Aina Nabda’? (Fasal 23)', b: 'Memulakan kebangkitan daripada pembinaan jiwa insan (tarbiyatun-nufūs)' },
        { a: 'Ṭarīqun Ṭawīlah (Fasal 29)', b: 'Jalan panjang penuh mehnah namun satu-satunya jalan keselamatan umat' }
      ],
      exp: 'Kejelasan titik mula dan kesedaran terhadap panjangnya jalan menyelamatkan pejuang daripada tergesa-gesa.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'match',
      topic: 'Padanan Hakikat Pembukaan, Rohani & Sunnah Kebangkitan',
      q: 'Padankan tema Fasal 16–30 (Kolum A) dengan mesejnya (Kolum B):',
      pairs: [
        { a: 'Aḥlām al-Ams (Fasal 16)', b: 'Cita-cita besar hari ini menjadi realiti masa hadapan dengan sunnah sabar' },
        { a: 'Al-Fatḥ Irsyād wa Iṣlāḥ', b: 'Pembukaan wilayah zaman salaf bermatlamat hidayah, bukan penjajahan' },
        { a: 'Bainal-Quwwatain (Fasal 24)', b: 'Kekuatan rohani penentu kemenangan di sebalik keterbatasan kebendaan' },
        { a: 'Qiṣṣatu Ummatin Tatakawwan', b: 'Model 5 fasa pembentukan bangsa daripada Surah al-Qaṣaṣ' }
      ],
      exp: 'Risalah Kedua memadukan keyakinan sejarah dengan peta pembangunan jiwa dan bangsa.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'tf',
      topic: 'Asas Kebangsaan & Tanah Air dalam Islam (Fasal 12 & 28)',
      q: 'Menurut Fasal 12 & 28 Ilā Ayyi Syai’in Nad‘un-Nās, kebangsaan seorang Muslim hanya terbatas kepada sempadan geografi tanah dan warna kulit mengikut acuan nasionalisme sekular.',
      ans: false,
      exp: 'Salah! Fasal 12 & 28 menolak perkauman sempit warna kulit atau batas tanah sekular, sebaliknya mendirikan kesatuan di atas kalimah Tauhid dan ukhuwah sejagat.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'tf',
      topic: 'Hukum Kausaliti Matlamat & Tindakan (Fasal 7)',
      q: 'Dalam Fasal 7 ("al-Ghāyatu Aṣlul-A‘māl"), Imam Hasan al-Banna menegaskan bahawa kejelasan matlamat menjadi asas yang menentukan ketepatan wasilah dan segala amal perjuangan.',
      ans: true,
      exp: 'Benar! Apabila matlamat kabur, langkah perjuangan turut tersasar seperti mengejar fatamorgana.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'fill',
      topic: 'Lengkapkan Keseimbangan Rohani & Jihad (Fasal 20)',
      q: 'Lengkapkan slogan syakhsiyah sahabat dalam Fasal 20:',
      parts: [
        'Model generasi sahabat yang diangkat dalam Fasal 20 menggabungkan dua sisi hidup secara seimbang: mereka ialah [0] pada kegelapan malam yang tekun bermunajat, serta [1] tangkas pada siang hari yang membela kebenaran.'
      ],
      blanks: [
        { opts: ['rahib (ruhbān)', 'penidur', 'pedagang tamak'], ans: 0 },
        { opts: ['pahlawan (fursān)', 'pemerhati', 'penakut'], ans: 0 }
      ],
      exp: '"Ruhbānun bil-lail fursānun bin-nahār" memadukan kekuatan ibadah malam dengan keberanian kerja di siang hari.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'fill',
      topic: 'Lengkapkan Titik Mula & Syariat (Fasal 23 & 26)',
      q: 'Isikan tempat kosong berkaitan titik mula kebangkitan dan kewajipan syariat:',
      parts: [
        'Ketika menjawab soalan "Dari Mana Kita Bermula?" (Fasal 23), Imam Hasan al-Banna menegaskan kebangkitan bermula dengan [0] berasaskan iman. Di peringkat negara pula, pemerintah dan rakyat wajib tunduk kepada [1] dan menolak hukum bercanggah dengan wahyu.'
      ],
      blanks: [
        { opts: ['pembinaan jiwa (tarbiyatun-nufūs)', 'perang saudara', 'pinjaman asing'], ans: 0 },
        { opts: ['Syariat Allah', 'taklid Barat', 'adat jahiliah'], ans: 0 }
      ],
      exp: 'Tarbiyah jiwa menjadi asas kebangkitan individu, manakala kedaulatan syariat memelihara keadilan masyarakat dan negara.'
    },
    {
      groupId: 'ila_ayyi_syai',
      type: 'fill',
      topic: 'Lengkapkan Falsafah Kekuatan & Pembukaan',
      q: 'Lengkapkan pernyataan Fasal 19 & 21:',
      parts: [
        'Kebenaran wajib dikawal oleh [0] agar tidak dipermainkan oleh kebatilan, namun misi pembukaan Islam (futūḥāt) sepanjang sejarah salaf bertujuan membawa [1] dan keadilan kepada manusia, jauh daripada eksploitasi penjajahan.'
      ],
      blanks: [
        { opts: ['kekuatan', 'kelesuan', 'penipuan'], ans: 0 },
        { opts: ['bimbingan (irsyād) dan islah', 'perhambaan baru', 'kemusnahan'], ans: 0 }
      ],
      exp: 'Kekuatan melindungi al-haq, dan futūḥāt Islam membawa rahmat bimbingan serta islah.'
    },

    // ===================== 3. HAL NAHNU QAWMUN AMALIYYUN (10: 4s, 2m, 1mt, 1tf, 2f) =====================
    {
      groupId: 'hal_nahnu',
      type: 'single',
      topic: 'Pembuktian Amali: Institusi & Projek Nyata (Fasal 3)',
      q: 'Apakah bukti empirikal yang dibentangkan dalam Fasal 3 Hal Naḥnu Qawmun ‘Amaliyyūn? untuk menjawab tuduhan bahawa Ikhwan hanya berpidato kosong?',
      opts: [
        'Sekadar menerbitkan risalah politik bulanan tanpa kerja sosial',
        'Pembinaan institusi nyata di lapangan termasuk sekolah rakyat, masjid, kelab belia, dispensari kesihatan, bengkel tenunan, dan syarikat perusahaan rakyat',
        'Mengasingkan ahli di padang pasir tanpa berkhidmat kepada orang kampung',
        'Melarang ahli menubuhkan sebarang syarikat ekonomi'
      ],
      ans: 1,
      exp: 'Fasal 3 mendedahkan projek amali nyata merangkumi pendidikan, kesihatan, ekonomi dan pembangunan masyarakat.'
    },
    {
      groupId: 'hal_nahnu',
      type: 'single',
      topic: 'Hakikat Sebenar Pembinaan: Rijal (Fasal 4)',
      q: 'Mengapakah Fasal 4 ("I‘dād al-Rijāl") menyatakan bahawa projek teragung gerakan dakwah bukanlah semata-mata mendirikan bangunan batu atau syarikat perniagaan?',
      opts: [
        'Kerana bangunan dan syarikat itu haram didirikan oleh orang beriman',
        'Kerana projek paling asas ialah membina rijal (peribadi mukmin berakhlak, amanah dan cekal) — kerana tanpa rijal, institusi terbaik pun akan runtuh akibat pengkhianatan',
        'Kerana masyarakat tidak memerlukan sekolah dan klinik kesihatan',
        'Kerana manusia tidak boleh dilatih menjadi amanah'
      ],
      ans: 1,
      exp: 'Institusi material hanyalah alat luaran; teras ketahanan tamadun ialah mutu keperibadian rijal yang menguruskannya.'
    },
    {
      groupId: 'hal_nahnu',
      type: 'single',
      topic: 'Kedudukan Solat & Projek Zakat Birinbal al-Jadidah (Fasal 6–7)',
      q: 'Apakah keunikan Projek Zakat Birinbal al-Jadidah yang dikemukakan dalam Fasal 7 Hal Naḥnu sebagai bukti Islam menyelesaikan kemiskinan?',
      opts: [
        'Mengagihkan wang secara rawak tanpa rekod kepada golongan kaya',
        'Sistem pengurusan dan agihan zakat berjawatankuasa secara tersusun di peringkat tempatan untuk membela golongan miskin dan menegakkan keadilan sosioekonomi',
        'Menggantikan rukun zakat dengan kutipan derma pilihan Barat',
        'Menghalang penduduk kampung menyertai pungutan hasil pertanian'
      ],
      ans: 1,
      exp: 'Model Zakat Birinbal membuktikan ajaran Islam dapat dilaksana secara praktikal bagi membela fakir miskin di akar umbi.'
    },
    {
      groupId: 'hal_nahnu',
      type: 'single',
      topic: 'Kaedah Emas Imam Mālik (Fasal 10)',
      q: 'Apakah kaedah emas Imam Mālik r.a. yang dijadikan neraca penutup dalam Fasal 10 Hal Naḥnu Qawmun ‘Amaliyyūn??',
      opts: [
        'Setiap zaman bebas menggantikan al-Quran dengan adat tempatan',
        'Generasi akhir umat ini tidak akan pulih melainkan dengan manhaj yang telah memulihkan generasi awalnya ("lā yaṣluḥu ākhiru hādhihi al-ummah illā bimā ṣalaḥa bihi awwaluhā")',
        'Pengasingan agama daripada pentadbiran ialah jalan pemulihan paling cepat',
        'Retorik pidato lebih utama daripada amalan soleh'
      ],
      ans: 1,
      exp: 'Pemulihan umat sentiasa kembali kepada roh akidah, ibadah, akhlak dan kesungguhan amal generasi awal Islam.'
    },
    {
      groupId: 'hal_nahnu',
      type: 'multi',
      topic: 'Empat Tipologi Penyoal (Aṣnāf Sā’ilīh, Fasal 1)',
      q: 'Dalam Fasal 1 Hal Naḥnu, pilih kategori penyoal yang dibongkar ketika masyarakat bertanya "Adakah kamu golongan yang bekerja secara amali?":',
      opts: [
        'Pencari kebenaran yang ikhlas (faham dan sedia turut berkorban)',
        'Golongan lalai yang sinis serta memperlekehkan usaha orang lain',
        'Peminat perdebatan kosong dan golongan yang mencari alasan untuk berlepas diri daripada kewajipan amal',
        'Kelompok malaikat yang bertanya untuk menguji bahasa Arab'
      ],
      ans: [0, 1, 2],
      exp: 'Fasal 1 membahagikan penyoal kepada empat jenis: ikhlas pencari kebenaran, golongan sinis, peminat debat kosong, dan pencari alasan mengelak amal.'
    },
    {
      groupId: 'hal_nahnu',
      type: 'multi',
      topic: 'Tiga Hak Al-Quran & Dimensi Jihad (Fasal 8–9)',
      q: 'Tandakan Tiga Hak Al-Quran yang wajib dikembalikan oleh umat Islam menurut Fasal 9 Hal Naḥnu:',
      opts: [
        'Tilawah Tartīl dengan adab khusyuk memelihara hak huruf dan maknanya',
        'Tadabbur kefahaman mendalam terhadap petunjuk ayat-ayat-Nya',
        'Pelaksanaan Syariat dan hukum-hakam al-Quran dalam realiti hidup bermasyarakat dan bernegara',
        'Menjadikan mushaf al-Quran sekadar hiasan dinding yang tidak pernah dibuka'
      ],
      ans: [0, 1, 2],
      exp: 'Al-Quran bukan sekadar dilagukan di majlis kematian, tetapi ditilawah dengan tartil, ditadabbur dan diamalkan hukumnya.'
    },
    {
      groupId: 'hal_nahnu',
      type: 'match',
      topic: 'Padanan Rukun Amali Risalah Hal Naḥnu',
      q: 'Padankan bahagian Risalah Ketiga (Kolum A) dengan perincian amalinya (Kolum B):',
      pairs: [
        { a: 'Agama Sebagai Wasilah (Fasal 5)', b: 'Mentarbiah nurani dengan murāqabah Allah, menolak sekularisme' },
        { a: 'Kedudukan Solat (Fasal 6)', b: 'Latihan disiplin masa, penyucian jiwa dan perpaduan saf harian' },
        { a: 'Projek Zakat Birinbal (Fasal 7)', b: 'Bukti amali agihan zakat berjawatankuasa membela fakir miskin' },
        { a: 'Tiga Hak Al-Quran (Fasal 9)', b: 'Tilawah tartil, tadabbur kefahaman dan pelaksanaan syariat' }
      ],
      exp: 'Kesemua rukun ibadah ini diterjemahkan oleh Imam Hasan al-Banna sebagai latihan pembinaan insan amali.'
    },
    {
      groupId: 'hal_nahnu',
      type: 'tf',
      topic: 'Seruan kepada Pemuda Ghīrah (Fasal 2) & Jihad (Fasal 8)',
      q: 'Dalam Fasal 2 & 8 Hal Naḥnu, pemuda yang memiliki kecemburuan (ghīrah) terhadap maruah Islam diajak menyalurkan semangat mereka daripada sekadar mengeluh atau beremosi kepada kerja nyata yang berterusan, termasuk pengorbanan masa, harta dan amar makruf nahi mungkar.',
      ans: true,
      exp: 'Benar! Ghīrah yang tidak disalurkan ke dalam projek pembinaan dan jihad terancang akan cepat padam tanpa hasil.'
    },
    {
      groupId: 'hal_nahnu',
      type: 'fill',
      topic: 'Lengkapkan Keutamaan Rijal & Agama (Fasal 4–5)',
      q: 'Lengkapkan inti sari Fasal 4 & 5 Hal Naḥnu:',
      parts: [
        'Projek tamadun paling utama bukanlah bangunan batu, sebaliknya membina peribadi mukmin ([0]). Di samping itu, penentuan wasilah membuktikan bahawa [1] merupakan benteng nurani terbaik yang melahirkan rasa murāqabah kepada Allah, bukan dipisahkan daripada kehidupan.'
      ],
      blanks: [
        { opts: ['rijal', 'patung peringatan', 'iklan sementara'], ans: 0 },
        { opts: ['agama (al-dīn)', 'perpecahan parti', 'sekularisme'], ans: 0 }
      ],
      exp: 'I‘dād al-rijāl membina insan amanah, manakala agama menjadi wasilah pentarbiyahan jiwa yang hidup.'
    },
    {
      groupId: 'hal_nahnu',
      type: 'fill',
      topic: 'Lengkapkan Tiga Hak Al-Quran & Neraca Imam Mālik',
      q: 'Isikan tempat kosong berkaitan Fasal 9 & 10:',
      parts: [
        'Tiga hak al-Quran yang wajib ditegakkan ialah bacaan [0], tadabbur kefahaman, dan pengamalan hukumnya; sejajar dengan kaedah Imam [1] bahawa generasi akhir umat ini hanya pulih dengan manhaj yang memulihkan generasi awalnya.'
      ],
      blanks: [
        { opts: ['tartil yang khusyuk', 'pantas tanpa tajwid', 'bersyarat majlis tertentu'], ans: 0 },
        { opts: ['Mālik', 'Aristotle', 'Comte'], ans: 0 }
      ],
      exp: 'Tilawah tartil, tadabbur dan pelaksanaan hukum al-Quran ialah manhaj pemulihan generasi awal sebagaimana kaedah Imam Mālik.'
    },

    // ===================== 4. MUHIMMATUNA (12: 5s, 2m, 2mt, 1tf, 2f) =====================
    {
      groupId: 'muhimmatuna',
      type: 'single',
      topic: 'Wahyu Pertama Dakwah: Surah al-Muddaththir (Fasal 2)',
      q: 'Apakah perintah al-Quran daripada Surah al-Muddaththir yang dikaitkan secara langsung dalam Fasal 2 Muhimmatunā ("Di Bawah Sinar Seruan Pertama") sebagai punca kebangkitan dakwah?',
      opts: [
        '"Berdiamlah di rumah hingga keadaan aman"',
        '"Bangunlah serta berikanlah peringatan!" (Qum fa-andhir) dengan penuh tenang dan kesedaran rabbani',
        '"Ikutlah budaya Barat agar umat maju"',
        '"Tinggalkan urusan masyarakat seluruhnya"'
      ],
      ans: 1,
      exp: 'Fasal 1 & 2 Muhimmatunā membawa suara tenang di tengah kebisingan kepartian sambil menyahut panggilan Surah al-Muddaththir untuk bangkit memberi peringatan.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'single',
      topic: 'Dua Misi Asasi Muhimmatunā (Fasal 6)',
      q: 'Apakah dua misi agung yang digariskan dalam Fasal 6 Muhimmatunā ("Misi Kami: Dua Misi Asasi & 8 Sistem Kenegaraan")?',
      opts: [
        'Membantu penjajah memerintah dan menghapuskan bahasa ibunda',
        'Membendung gelombang kebendaan (materialisme) di tanah air Islam, dan mempersembahkan Islam sebagai alternatif penyelamat dunia',
        'Mengasingkan masjid daripada pendidikan dan ekonomi rakyat',
        'Menumpukan dakwah hanya untuk satu daerah kecil sahaja'
      ],
      ans: 1,
      exp: 'Dua misi Muhimmatunā ialah membendung kerosakan materialisme sekular di dalam negeri dan membawa risalah hidayah Islam kepada seluruh dunia.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'single',
      topic: 'Andai Kita Mempunyai Kerajaan Islam (Fasal 10)',
      q: 'Apakah kaedah masyhur yang ditegaskan dalam Fasal 10 Muhimmatunā ("Andai Kita Mempunyai Kerajaan Islam yang Sejati")?',
      opts: [
        'Kuasa pemerintahan boleh dicapai walaupun tanpa persediaan rakyat dan akhlak',
        'Orang yang tidak memiliki sesuatu tidak mungkin dapat memberikannya ("fāqid al-syai’ lā yu‘ṭīh") — kerajaan yang jahil roh Islam tidak akan mampu membangkitkan Islam melainkan dengan kerajaan yang merdeka jiwanya dan faham keagungan syariat',
        'Syariat Islam tidak relevan dalam pentadbiran moden',
        'Penubuhan kerajaan Islam wajib meninggalkan keadilan terhadap rakyat bukan Islam'
      ],
      ans: 1,
      exp: 'Kerajaan yang mampu memulihkan tamadun mestilah berdaulat pemikirannya, faham manhaj Islam dan bebas daripada tunduk kepada acuan penjajah.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'single',
      topic: 'Hakikat & Identiti Fikrah Kami (Fasal 11)',
      q: 'Bagaimanakah Fasal 11 Muhimmatunā mendefinisikan identiti sebenar dakwah Ikhwan berbanding label organisasi moden yang terhad?',
      opts: [
        'Sekadar sebuah kelab sukan tempatan atau persatuan kebajikan kecil',
        'Fikrah Islam yang syumul dan menyentuh segala urusan hidup — bukan sekadar parti politik partisan, persatuan kebajikan biasa, tarekat sufi pasif, atau kelab belia semata-mata',
        'Sebuah parti politik sekular yang mengabaikan ibadah malam',
        'Gerakan falsafah abstrak tanpa usaha amal'
      ],
      ans: 1,
      exp: 'Kesyumulan Fikrah Islam menghimpunkan dakwah salafiyyah, tarbiah jiwa, organisasi amali, pertubuhan ekonomi, dan tanggungjawab kemasyarakatan.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'single',
      topic: 'Khatimah Haraki & Bai‘ah Perjuangan (Fasal 12)',
      q: 'Apakah pesanan terakhir Imam Hasan al-Banna dalam Fasal 12 Muhimmatunā kepada para pejuang dakwah?',
      opts: [
        'Berhenti beramal sekiranya berhadapan kritikan media',
        'Tidak merendahkan martabat dakwah atau berkompromi dengan kebatilan, serta meneguhkan bai‘ah amal, kesabaran menghadapi tribulasi dan keteguhan langkah',
        'Mengubah prinsip akidah demi meraih pujian pengkritik',
        'Menyerahkan tugas dakwah kepada generasi akan datang sepenuhnya'
      ],
      ans: 1,
      exp: 'Khatimah Muhimmatunā mengikat para pejuang dengan keutuhan prinsip, kesabaran panjang dan keyakinan kepada pertolongan Allah.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'multi',
      topic: 'Menilai Tamadun Materialistik Barat (Fasal 3–5)',
      q: 'Pilih penilaian objektif Imam Hasan al-Banna terhadap Taklid Buta dan Tamadun Barat dalam Fasal 3–5 Muhimmatunā:',
      opts: [
        'Berlaku jurang pemisah dalam 8 bidang sistem hidup umat apabila al-Quran dipinggirkan daripada realiti pentadbiran dan sosial',
        'Taklid buta terhadap gaya hidup Barat meruntuhkan keperibadian Islam dan membunuh kemandirian generasi muda',
        'Walaupun Barat maju dalam sains dan kebendaan, tamadun materialistiknya mengalami kebangkrapan rohani dan krisis moral',
        'Sains dan teknologi moden wajib ditolak bulat-bulat walaupun bermanfaat untuk kemudahan hidup manusia'
      ],
      ans: [0, 1, 2],
      exp: 'Pengarang menilai Barat secara adil: menolak taklid budaya sekular dan kebangkrapan rohaninya tanpa memusuhi penemuan sains yang bermanfaat.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'multi',
      topic: 'Rantaian 6 Peringkat Sasaran (Marātib al-‘Amal, Fasal 7)',
      q: 'Tandakan peringkat-peringkat sasaran bertahap (Marātib al-‘Amal) yang digariskan dalam Fasal 7 Muhimmatunā:',
      opts: [
        'Pembentukan Individu Muslim dan Rumah Tangga Muslim yang berakhlak Islam',
        'Membimbing Masyarakat Muslim, membebaskan Tanah Air dan mendirikan Kerajaan Islam',
        'Menyatukan entiti umat hingga Islam memimpin sebagai Ustādhiyyat al-‘Ālam',
        'Melangkau terus pembinaan individu dan keluarga untuk berebut jawatan peringkat antarabangsa terlebih dahulu'
      ],
      ans: [0, 1, 2],
      exp: 'Marātib al-‘Amal bermula daripada Individu → Keluarga → Masyarakat → Pembebasan Watan → Kerajaan Islam → Kesatuan Umat & Kepimpinan Dunia.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'match',
      topic: 'Padanan Tahap Sasaran & Bekalan Muhimmatunā',
      q: 'Padankan konsep penting dalam Muhimmatunā (Kolum A) dengan penjelasannya (Kolum B):',
      pairs: [
        { a: 'Suara Tenang (Fasal 1)', b: 'Teguh laksana gunung di tengah hiruk-pikuk kepartian berebut kuasa' },
        { a: 'Marātib al-‘Amal (Fasal 7)', b: '6 peringkat pembinaan daripada individu muslim hingga kepimpinan dunia' },
        { a: '‘Uddatunā (Fasal 8)', b: 'Bekalan keimanan kepada Allah, pertolongan-Nya serta ukhuwah tulus' },
        { a: 'Baina al-Khayāl wa al-Ḥaqīqah', b: 'Setiap tamadun besar bermula daripada cita-cita teguh yang dituduh khayalan' }
      ],
      exp: 'Peta kerja Muhimmatunā menggabungkan suara tenang, sasaran berperingkat dan bekalan iman yang kukuh.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'match',
      topic: 'Padanan Identiti Fikrah & Penilaian Sistem (Fasal 3–11)',
      q: 'Padankan pernyataan (Kolum A) dengan ketetapannya dalam Muhimmatunā (Kolum B):',
      pairs: [
        { a: 'Bukan Sekadar Parti Politik', b: 'Melangkaui perebutan kuasa sempit menuju pembinaan akidah dan umat' },
        { a: 'Bukan Tarekat Sufi Pasif', b: 'Menggabungkan rohaniah qiamullail dengan amal pembaikan masyarakat' },
        { a: 'Tamadun Barat Materialistik', b: 'Maju kebendaan dan teknologi namun gersang makna rohani serta akhlak' },
        { a: 'Misi Kedua Dakwah', b: 'Menawarkan manhaj Islam sebagai penyelamat kemanusiaan sejagat' }
      ],
      exp: 'Identiti fikrah syumul ini menghalang pendakwah terjerumus dalam kesempitan takrif.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'tf',
      topic: 'Antara Khayalan dan Hakikat Sejarah (Fasal 9)',
      q: 'Dalam Fasal 9 ("Baina al-Khayāl wa al-Ḥaqīqah"), Imam Hasan al-Banna membuktikan melalui sunnatullah sejarah bahawa gagasan besar kebangkitan umat yang hari ini diperlekeh sebagai khayalan mampu menjadi kenyataan apabila digerakkan dengan iman, ilmu, dan kesabaran berterusan.',
      ans: true,
      exp: 'Benar! Kebangkitan negara dan peradaban besar sepanjang sejarah manusia sentiasa bermula daripada cita-cita yang disangka mustahil oleh orang pesimis.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'fill',
      topic: 'Lengkapkan Marātib al-‘Amal (Fasal 7 Muhimmatunā)',
      q: 'Lengkapkan urutan awal rantaian 6 peringkat sasaran dakwah:',
      parts: [
        'Rantaian pembinaan tamadun (Marātib al-‘Amal) dalam Fasal 7 Muhimmatunā dimulakan dengan membaiki diri sebagai [0] Muslim, kemudian membina [1] Muslim sebelum melangkah membimbing masyarakat, membebaskan tanah air dan menegakkan kerajaan adil.'
      ],
      blanks: [
        { opts: ['Individu', 'Empayar', 'Parti'], ans: 0 },
        { opts: ['Rumah Tangga', 'Kilang senjata', 'Akhbar hiburan'], ans: 0 }
      ],
      exp: 'Asas pembinaan sentiasa bermula daripada peribadi Muslim dan institusi keluarga Muslim.'
    },
    {
      groupId: 'muhimmatuna',
      type: 'fill',
      topic: 'Lengkapkan Identiti Fikrah & Dua Misi (Fasal 6 & 11)',
      q: 'Isikan tempat kosong berkaitan misi dan identiti dalam Muhimmatunā:',
      parts: [
        'Misi utama kita ialah membendung arus [0] di tanah air umat Islam serta menawarkan Islam sebagai penyelamat dunia; dilaksanakan melalui fikrah Islam yang [1] — bukan sekadar parti politik partisan atau persatuan kebajikan terhad.'
      ],
      blanks: [
        { opts: ['kebendaan (materialisme)', 'bahasa Arab', 'ilmu sains'], ans: 0 },
        { opts: ['syumul (menyeluruh)', 'pasif terasing', 'fanatik sempit'], ans: 0 }
      ],
      exp: 'Menangkis materialisme dan menegakkan fikrah Islam yang syumul ialah teras Risalah Muhimmatunā.'
    }
  ];
})();
