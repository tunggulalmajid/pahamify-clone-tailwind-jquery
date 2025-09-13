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
     <div class=" bg-white py-7 px-5 rounded-2xl h-75 ">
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
    `;
    containerTestimoni.append(testimoni);
  });

  $("#testimoni").slick({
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
