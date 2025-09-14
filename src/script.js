const dataProfile = [
  {
    img: "./assets/icon-youtube.svg",
    title: "Paham materi belajar lebih seru",
    description:
      "Video belajar animasi dijamin buat belajarmu jadi menyenangkan," +
      "dilengkapi dengan Rangkuman, Infografis, Flash card, dan Kuis" +
      "supaya belajarmu makin efektif",
  },
  {
    img: "./assets/icon-latihan.svg",
    title: "Lebih siap taklukkan ujian",
    description: `Latihan soal dan simulasi ujian di fitur Bank Soal, Sikat Soal, Try Out, hingga Pegasus bakal bantu persiapanmu hadapi ujian tengah dan akhir semester, UTBK, hingga Ujian Mandiri masuk kampus`,
  },
  {
    img: "./assets/icon-bimbel.svg",
    title: "Bimbel online persiapan UTBK paling lengkap",
    description: `Makin paham dan percaya diri lulus UTBK dengan bimbingan Rockstar Teacher berkualitas serta rasakan pengalaman kelas online interaktif yang seru bersama teman seperjuangan.`,
  },
  {
    img: "./assets/icon-discussion.svg",
    title: "Informasi pendidikan paling up-to-date",
    description: `Gausah khawatir cari informasi terkait sekolah dan persiapan masuk kampus, berbagai fasilitas seperti Info Kuliah dan Komunitas Siswa bantu sediakan berbagai informasi ter-update yang kamu butuhkan.`,
  },
];

$(document).ready(function () {
  const profileContainer = $("#profile-container");

  dataProfile.forEach((data) => {
    const profileDetails = `
    <div class="flex gap-5">
          <img src=".${data.img}" alt="" class="self-start" />
          <div>
            <h4 class="text-lg font-semibold max-w-40">
            ${data.title}
            </h4>
            <p class="max-w-45 text-start text-gray-500">
              ${data.description}
            </p>
          </div>
        </div>
    `;

    profileContainer.append(profileDetails);
  });
});

const dataSecondProfile = [
  {
    color: "text-blue-profile",
    img: `./assets/profile1.png`,
    title: `1 juta+`,
    subtitle: `Pelajar Indonesia`,
    desc: `yang sudah download aplikasi
Pahamify`,
  },
  {
    color: "text-purple-profile",
    img: `./assets/profil2.png`,
    title: `20.000+`,
    subtitle: `Jumlah Konten`,
    desc: `pembelajaran terbaru dan sesuai kurikulum`,
  },
  {
    color: "text-green-profile",
    img: `./assets/profil3.png`,
    title: `8/10`,
    subtitle: `Peserta`,
    desc: `Tryout Pahamify terbukti lolos PTN impian`,
  },
  {
    color: "text-orange-profile",
    img: `./assets/profil4.png`,
    title: `96%`,
    subtitle: `Pelajar`,
    desc: `merasa terbantu dengan Video Belajar`,
  },
];

$(document).ready(function () {
  const containerSecondProfile = $("#second-profile");
  dataSecondProfile.forEach((data) => {
    const secondProfile = `
     <div class="">
        <img src="${data.img}" alt="" />
        <h4 class="${data.color} font-extrabold text-3xl mt-5 mb-1">
          ${data.title}
        </h4>
        <h5 class="${data.color} font-extrabold mb-1">${data.subtitle}</h5>
        <p class="max-w-60">${data.desc}</p>
      </div>
    `;

    containerSecondProfile.append(secondProfile);
  });
});

const dataTestimoni = [
  {
    name: "Nabila Wildani",
    photoUrl: "./assets/pptestimoni1.jpg",
    text: "Sangat membantu sekali dalam belajar, mudah dipahami videonya, ada flashcard serta rangkumannya juga",
  },
  {
    name: "Ahya Silmi H",
    photoUrl: "./assets/pptestimoni2.jpg",
    text: "Worth it banget buat pelajar, mudah dipahami. metode pembelajaran pake quiz sama flashcardnya juga asik banget!",
  },
  {
    name: "Wahyu Adipratama",
    photoUrl: "./assets/pptestimoni3.jpg",
    text: "Belajar di Pahamily seru, dan juga harga langganannya nggak terlalu mahal",
  },
  {
    name: "Fiori Salsabila",
    photoUrl: "./assets/pptestimoni4.jpg",
    text: "App belajar termurah tapi gemes lucu gitu, terus kakak-kakaknya lucu-lucu gitu asik!",
  },
  {
    name: "Ghinna Fauziyah",
    photoUrl: "./assets/pptestimoni5.jpg",
    text: "Sangat membantu banget, apalagi waktu dapet diskon, pembelajaran cara ini yang aku cari selama ini, ada teks campur animasi, terimakasih mip!",
  },
  {
    name: "Rindu Regita",
    photoUrl: "./assets/pptestimoni6.jpg",
    text: "Cepat-cepat lengkap materinya, dan juga harga paketnya sesuai kantong pelajar ya, disitu alhamdulillah ada paket Rp 50.0000 semoga bermanfaat dan seneng banget bisa diakses di laptop",
  },
];

$(document).ready(function () {
  const containerTestimoni = $("#testimoni");
  dataTestimoni.forEach((data) => {
    const testimoni = `
      <div class ="box-border ml-7">
      <div class=" bg-white py-7 px-5 rounded-2xl h-70 w-80 box-border">
            <div class="flex items-center gap-3">
              <img
                src="${data.photoUrl}"
                alt=""
                class="w-15 rounded-full"
              />
              <h4 class="text-lg font-semibold">${data.name}</h4>
            </div>
            <p class="max-w-65 text-start mt-7 pb-7">
              ${data.text}
            </p>
          </div>
        </div>
    `;
    containerTestimoni.append(testimoni);
  });

  $("#testimoni").slick({
    dots: true,
    infinite: false,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 3,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});

const dataTeacher = [
  {
    nama: 'Fitriana Ferhadija',
    posisi: 'Rockstar Teacher Bahasa Indonesia',
    universitas: 'Universitas Indonesia',
    prestasi: [
      'Juara 1 Lomba Berbalas Pantun, La Sastra SMAN 5 Bogor (2012)',
      'Pembicara Pararel International Conference on Language & Arts, Universitas Padang (2017)',
      'Pembicara Pararel International Young Scholars Symposium on Humanities & Arts, Universitas Indonesia (2017)',
    ],
    image: "./assets/teacher1.png"
  },
  {
    nama: 'Arini Soesatyo Putri',
    posisi: 'Rockstar Teacher Matematika',
    universitas: 'Institut Teknologi Bandung',
    prestasi: [
      'The Highest Grade in Mathematics Major, 2016',
      'Bronze Medal, Mathematical Analysis and Geometry Day ITB, 2015',
      'Juara 2 Olimpiade Kalkulus, Universitas Islam Negeri Sunan Gunung Djati Bandung, 2013',
      'Participant, MYSAGA Institut Teknologi Bandung, 2019',
      'Mentor, Mathematical Analysis and Geometry Day Institut Teknologi Bandung, 2017',
    ],
    image: "./assets/teacher2.png"
  },
  {
    nama: 'Rikha Kurnia Rahmawati',
    posisi: 'Rockstar Teacher Matematika',
    universitas: 'International Islamic University Malaysia',
    prestasi: [
      'Ancora-Khazanah Asia Scholarship awardee 2012',
      'Bronze Medal recipient Mathematics Olympiad 2014, Universiti Malaysia Terengganu',
    ],
    image: "./assets/teacher3.png"
  },
  {
    nama: 'Triyuli Syaftunia Rachmah',
    posisi: 'Rockstar Teacher Kimia',
    universitas: 'Institut Pertanian Bogor',
    prestasi: [
      'Awardee Beasiswa Peningkatan Prestasi Akademik (PPA) tahun 2014-2016',
    ],
    image: "./assets/teacher4.png"
  },
  {
    nama: 'Faruk Rokhman',
    posisi: 'Rockstar Teacher Biologi',
    universitas: 'Universitas Gadjah Mada',
    prestasi: [
      'Pemakalah di International Conference Postgraduate School 2021 Juara 2 Pimnas kategori presentasi poster',
      'Pendanaan PKM bidang Penelitian Dikti tahun 2014 dan 2015',
      'Pendanaan PKM bidang Pengabdian masyarakat Dikti tahun 2014',
      'Pembicara dan pemakalah di seminar nasional masyarakat biodiversitas dan Biologi Tropika',
    ],
    image: "./assets/teacher5.png"
  },
  {
    nama: 'Asriyanti Dwi Yuningsih',
    posisi: 'Rockstar Teacher Ekonomi',
    universitas: 'Universitas Negeri Yogyakarta',
    prestasi: [
      'Juara II Pidato Bahasa Inggris Tingkat Wilayah 3 Cirebon (SMA)',
    ],
    image: "./assets/teacher6.png"
  },
  {
    nama: 'Ulfaturoifah',
    posisi: 'Rockstar Teacher Bahasa Inggris',
    universitas: 'Universitas Diponegoro',
    prestasi: [
      'Quarter-Finalist of National English Education Debate (NEED), 2017',
      'Participant of Edcom Edu Fest (EEF), 2017',
      'Participant of INTERFACT Undip, 2016',
      'Juara 3 Olimpiade Bahasa Inggris Kebumen, 2015',
    ],
    image: "./assets/teacher7.png"
  },
  {
    nama: 'Shafira Fitri Hazairin',
    posisi: 'Rockstar Teacher Matematika',
    universitas: 'Universitas Negeri Jakarta',
    prestasi: [
      'Master of Ceremonies (MC) di World Indonesia Scholarship Forum 2018, bekerja sama dengan Kemendikbud',
    ],
    image: "./assets/teacher8.png"
  },
  {
    nama: 'Fahmi Juliansyah',
    posisi: 'Rockstar Teacher Fisika',
    universitas: 'Universitas Pendidikan Indonesia',
    prestasi: [
      'Sekretaris Bidang Sosial Politik HMF FPMIPA UPI 2016',
      'Direktur Jendral Kajian Isu Kampus BEM Rema UPI 2017',
    ],
    image: "./assets/teacher9.png"
  },
  {
    nama: 'Alanis Sofia Anjani P.',
    posisi: 'Rockstar Teacher Matematika',
    universitas: 'Institut Pertanian Bogor',
    prestasi: [
      'Best Business Plan, International Student Conference of Business and Culture, Bangkok 2018',
      'Juara 3 Olimpiade Sains Nasional 2013 tingkat Kabupaten Cirebon bidang Komputer',
    ],
    image: "./assets/teacher10.png"
  },
  {
    nama: 'Rina Amaliyah',
    posisi: 'Rockstar Teacher Geografi',
    universitas: 'Institut Pertanian Bogor',
    prestasi: [
      '2011-2014 awardee beasiswa PPA Kemenristekdikti',
      'Finalist OSK Geografi 2008',
      'Finalist Pesta Sains IPB University 2008',
    ],
    image: "./assets/teacher11.png"
  },
  {
    nama: 'Ardian Eka Putra',
    posisi: 'Rockstar Teacher Sejarah',
    universitas: 'Universitas Sebelas Maret',
    prestasi: [
      '2011-2012 awardee beasiswa PPA Kemenristekdikti',
      '2012-2013 awardee beasiswa PPA Kemenristekdikti',
      '2017 Lulus dengan Cumlaude',
    ],
    image: "./assets/teacher12.png"
  },
  {
    nama: 'Annisa Dwi Apsari',
    posisi: 'Rockstar Teacher Sosiologi',
    universitas: 'Universitas Negeri Malang',
    prestasi: [
      'Presenter International Conference On The Dynamics and Empowerment of Rural Society in Asia (2016)',
    ],
    image: "./assets/teacher13.png"
  },
  {
    nama: 'Kharisma Destia Nurzana',
    posisi: 'Rockstar Teacher Bahasa Indonesia',
    universitas: 'Universitas Indonesia',
    prestasi: [
      'Lulus dengan predikat cumlaude',
      'Awardee of Beasiswa PPA Kemenristekdikti',
      'Awardee of Beasiswa Bantuan Biaya Pendidikan Pemprov Jawa Barat TA 2017/2018',
    ],
    image: "./assets/teacher14.png"
  },
];

$(document).ready(function () {
  const containerTeacher = $("#container-teacher");
  dataTeacher.forEach((data) => {
    const prestasi = data.prestasi
      .map(
        (pres) =>
          `
      <li class="mt-3">
          ${pres}
      </li>
      `
      )
      .join("");

    const teacher = `
    <div class="box-border px-2">
      <div class="bg-white rounded-2xl h-150">
          <div class="flex items-center bg-grayback rounded-2xl ">
            <img src="${data.image}" alt="" class="w-1/4 h-1/4" />
            <div class="">
              <h4 class="text-xl font-semibold">${data.nama}</h4>
              <h5 class="max-w-50 ">${data.posisi}</h5>
              <p class="font-extralight max-w-50 text-start">${data.universitas}</p>
            </div>
          </div>
          <ul class="list-items flex flex-col gap-3 list-disc px-7 pt-3 pb-20 text-gray-500" id="list-prestasi"> 
            ${prestasi}
          </ul>
        </div>
        </div>
    `;
    containerTeacher.append(teacher);
  });

  $("#container-teacher").slick({
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 3,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
