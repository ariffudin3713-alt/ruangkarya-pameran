const recipes = [
    {
        id: 1,
        title: "Rendang Sapi",
        region: "Sumatera Barat",
        image: "data:image/jpeg;base64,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",
        ingredients: ["1 kg Daging Sapi", "1 liter Santan kental", "2 batang Serai, memarkan", "4 lembar Daun jeruk", "Bumbu halus (bawang merah, bawang putih, cabai, kemiri, jahe, lengkuas)"],
        steps: ["Potong daging sesuai selera.", "Tumis bumbu halus bersama serai dan daun jeruk hingga harum.", "Masukkan santan dan daging, masak dengan api sedang sambil diaduk.", "Kecilkan api setelah santan berminyak, masak terus hingga daging empuk dan berwarna cokelat gelap."]
    },
    {
        id: 2,
        title: "Nasi Goreng Spesial",
        region: "DKI Jakarta / Nasional",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
        ingredients: ["2 piring Nasi putih", "2 butir Telur", "3 siung Bawang merah, cincang", "2 siung Bawang putih, cincang", "Kecap manis, garam, dan kaldu bubuk secukupnya"],
        steps: ["Tumis bawang merah dan bawang putih hingga harum.", "Sisihkan di pinggir wajan, buat orak-arik telur.", "Masukkan nasi putih, aduk rata dengan bumbu dan telur.", "Tambahkan kecap manis, garam, dan kaldu bubuk. Aduk rata hingga matang dan sajikan."]
    },
    {
        id: 3,
        title: "Sate Ayam Madura",
        region: "Jawa Timur",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2J4LgwmLLXM_uG0sptd5m791zqrwWx8c0XZYYVHhZiw&s=10",
        ingredients: ["500 gr Daging ayam, potong dadu", "Kacang tanah goreng (untuk bumbu kacang)", "Kecap manis", "Bawang merah dan jeruk limo"],
        steps: ["Tusuk daging ayam menggunakan tusuk sate.", "Bakar sate di atas bara api setengah matang, olesi dengan kecap dan minyak.", "Haluskan kacang tanah, campur dengan air hangat dan kecap.", "Sajikan sate dengan bumbu kacang, irisan bawang merah, dan jeruk limo."]
    },
    {
        id: 4,
        title: "Gudeg",
        region: "DI Yogyakarta",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe1_WLno8W-HFAgOhqSZWzNsEqUd5is6BpQljpMk64YA&s=10",
        ingredients: ["1 kg Nangka muda, potong-potong", "Santan kelapa", "Gula jawa", "Daun salam dan lengkuas", "Bumbu halus (bawang merah, bawang putih, kemiri, ketumbar)"],
        steps: ["Susun daun salam dan lengkuas di dasar panci.", "Masukkan nangka muda, bumbu halus, gula jawa, dan santan.", "Rebus dengan api kecil tertutup selama beberapa jam hingga nangka empuk dan berwarna kemerahan."]
    },
    {
        id: 5,
        title: "Papeda Ikan Kuah Kuning",
        region: "Papua & Maluku",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNK2L32dua1i_bEIxu39dBu-ujtlx0aa46ZtX8n8RjjQ&s=10",
        ingredients: ["Tepung sagu", "Ikan tongkol / mubara", "Bumbu kuah kuning (kunyit, jahe, serai, jeruk nipis)", "Kemangi dan cabai rawit"],
        steps: ["Masak ikan dengan bumbu kuah kuning hingga matang.", "Seduh tepung sagu dengan air mendidih sambil diaduk cepat hingga mengental bening (seperti lem).", "Sajikan papeda hangat bersama kuah kuning ikan."]
    },
    {
        id: 6,
        title: "Ayam Betutu",
        region: "Bali",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ01iib5z7SM_w_JhS10sxvu96Nk5Ziy9IZjtlRyolvpw&s=10",
        ingredients: ["1 ekor Ayam, potong 8 bagian", "Bumbu halus (bawang merah, bawang putih, kemiri, ketumbar)", "Santan kelapa", "Daun salam dan lengkuas", "Gula jawa", "Kecap manis"],
        steps: ["Tumis bumbu halus hingga harum.", "Masukkan ayam, tumis hingga berubah warna.", "Tambahkan santan, daun salam, lengkuas, gula jawa, dan kecap manis.", "Rebus dengan api kecil tertutup selama beberapa jam hingga ayam empuk dan bumbu meresap."]
    },
    {
        id: 7,
        title: "Ayam Taliwang",
        region: "Nusa Tenggara Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4VxgHvW5K4w1Vpsi8A6aFBZD9IXmcZAb4r8MU92tGwQ&s=10",
        ingredients: ["1 ekor Ayam kampung, belah menjadi 2 bagian", "Bumbu halus (bawang merah, bawang putih, cabai merah, terasi, kemiri)", "Minyak goreng", "Garam dan gula secukupnya"],
        steps: ["Lumuri ayam dengan garam dan bumbu halus.", "Diamkan selama 30 menit agar bumbu meresap.", "Bakar ayam di atas bara api sambil diolesi minyak goreng hingga matang dan berwarna kecokelatan.", "Sajikan ayam taliwang dengan sambal khas Lombok."]
    },
    {
        id: 8,
        title: "Sate Padang",
        region: "Sumatera Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEQ-lIVbFg2ZetvtXivQUsxTUOrch-W2f0i3zFok0zrw&s=10",
        ingredients: ["500 gr Daging sapi, potong dadu", "Bumbu sate Padang (cabai merah, bawang merah, bawang putih, kunyit, jahe, ketumbar)", "Kecap manis", "Santan kelapa", "Daun jeruk dan serai"],
        steps: ["Tumis bumbu sate Padang hingga harum.", "Masukkan daging sapi, aduk rata hingga berubah warna.", "Tambahkan santan, daun jeruk, dan serai. Masak hingga daging empuk dan bumbu meresap.", "Tusuk daging dengan tusuk sate, bakar di atas bara api sambil diolesi bumbu hingga matang.", "Sajikan sate Padang dengan kuah kental khas Padang."]
    },
    {
        id: 9,
        title: "Mie Aceh",
        region: "Aceh",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeE4j1XcWR2CWSRkSBQkmhxUGy2HCtKEWsM_xvqKYbZw&s=10",
        ingredients: ["200 gr Mie kuning Aceh", "150 gr Daging sapi atau kambing, potong dadu", "Bumbu mie Aceh (bawang merah, bawang putih, cabai merah, kunyit, jahe, ketumbar)", "Santan kelapa", "Daun bawang dan seledri"],
        steps: ["Rebus mie kuning Aceh hingga matang, tiriskan.", "Tumis bumbu mie Aceh hingga harum.", "Masukkan daging sapi atau kambing, aduk rata hingga berubah warna.", "Tambahkan santan, daun bawang, dan seledri. Masak hingga daging empuk dan bumbu meresap.", "Sajikan mie Aceh dengan kuah kental dan taburan bawang goreng."]
    },
    {
        id: 10,
        title: "Ayam Pop",
        region: "Sumatera Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIoXRr4aRMbvdQ2Di2TVGSRY1gZxAWhQphKE4dkBl_xw&s=10",
        ingredients: ["1 ekor Ayam kampung, potong menjadi 8 bagian", "Bumbu halus (bawang merah, bawang putih, kemiri, ketumbar)", "Santan kelapa", "Daun salam dan lengkuas", "Garam dan gula secukupnya"],
        steps: ["Tumis bumbu halus hingga harum.", "Masukkan ayam, tumis hingga berubah warna.", "Tambahkan santan, daun salam, lengkuas, garam, dan gula. Rebus dengan api kecil tertutup selama beberapa jam hingga ayam empuk dan bumbu meresap.", "Sajikan ayam pop dengan kuah santan yang gurih."]
    },
    {
        id: 11,
        title: "Ketoprak",
        region: "DKI Jakarta",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRams0zAiihHq3DOgh06U5w624xDGh8xC97faFHK28yzQ&s=10",
        ingredients: ["Tahu goreng", "Lontong", "Bihun", "Kecambah", "Bumbu kacang (kacang tanah, cabai, gula merah, garam)"],
        steps: ["Siapkan tahu goreng, lontong, bihun, dan kecambah.", "Haluskan bumbu kacang dengan blender atau ulekan.", "Campurkan bumbu kacang dengan air hangat hingga kental.", "Sajikan ketoprak dengan menyusun tahu, lontong, bihun, dan kecambah di piring, lalu siram dengan bumbu kacang."]
    },
    {
        id: 12,
        title: "Tahu Gejrot",
        region: "Jawa Barat",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnEHDHLtNI2Q-5yNEcCL84mmYwZcv4ZW9_6to9J5baxw&s=10",
        ingredients: ["Tahu goreng", "Bawang merah", "Cabai rawit", "Kecap manis", "Air asam jawa"],
        steps: ["Potong tahu goreng menjadi ukuran kecil.", "Haluskan bawang merah dan cabai rawit, lalu campurkan dengan kecap manis dan air asam jawa.", "Sirami potongan tahu dengan bumbu yang telah dibuat.", "Sajikan tahu gejrot dalam piring saji."]
    },
    {
        id: 13,
        title: "Soto Betawi",
        region: "DKI Jakarta",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp2ujIhWvsJoY00sOmVrWDaFQBMIilWkEv1rjV_1rNIg&s=10",
        ingredients: ["500 gr Daging sapi", "Santan kelapa", "Bumbu soto (bawang merah, bawang putih, kemiri, jahe, kunyit)", "Daun salam dan serai", "Garam dan merica secukupnya"],
        steps: ["Rebus daging sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu soto hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun salam, serai, garam, dan merica. Masak hingga mendidih.", "Sajikan soto betawi dengan potongan daging sapi, taburan bawang goreng, dan sambal."]
    },
    {
        id: 14,
        title: "Mie Ayam Wonogiri",
        region: "Jawa Tengah",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG5AkNfD5I7H7e9lGjol8K-4BsCNDyET1bo_2DIGSVdA&s=10",
        ingredients: ["200 gr Mie telur", "150 gr Daging ayam, cincang", "Bumbu mie ayam (bawang merah, bawang putih, kecap manis, saus tiram)", "Daun bawang dan seledri"],
        steps: ["Rebus mie telur hingga matang, tiriskan.", "Tumis bumbu mie ayam hingga harum.", "Masukkan daging ayam cincang dan saus tiram, aduk rata.", "Sajikan mie ayam dengan topping daun bawang dan seledri."]
    },
    {
        id: 15,
        title: "Bakso Malang",
        region: "Jawa Timur",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrudz6PKD2hdkfHnU9ENMi9LVz4IZf5GL4H1PyFkhPDg&s=10",
        ingredients: ["500 gr Daging sapi giling", "Tepung tapioka", "Bawang putih", "Garam dan merica secukupnya", "Kuah kaldu sapi"],
        steps: ["Campur daging sapi giling dengan tepung tapioka, bawang putih, garam, dan merica. Uleni hingga kalis.", "Bentuk adonan menjadi bola-bola bakso.", "Rebus bakso dalam air mendidih hingga mengapung, angkat dan tiriskan.", "Sajikan bakso dengan kuah kaldu sapi hangat."]
    },
    {
        id: 16,
        title: "Tongseng Kambing",
        region: "Jawa Tengah",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpDjaTqfZmYrXUzNAf19nmJiNMT9di_u7cNm3v-ZxtBw&s=10",
        ingredients: ["500 gr Daging kambing, potong dadu", "Santan kelapa", "Bumbu tongseng (bawang merah, bawang putih, cabai merah, ketumbar, jahe)", "Kecap manis", "Daun kol dan tomat"],
        steps: ["Tumis bumbu tongseng hingga harum.", "Masukkan daging kambing, aduk rata hingga berubah warna.", "Tambahkan santan, kecap manis, daun kol, dan tomat. Masak hingga daging empuk dan bumbu meresap.", "Sajikan tongseng kambing hangat dengan nasi putih."]
    },
    {
        id: 17,
        title: "Sate Maranggi",
        region: "Jawa Timur",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRJsDC3XQMtGdAUtvkMDX4ecpzhIrZmO9mOwiMNBA_GQ&s=10",
        ingredients: ["500 gr Daging sapi, potong dadu", "Bumbu sate Marangi (bawang merah, bawang putih, cabai merah, ketumbar, kemiri)", "Kecap manis", "Santan kelapa", "Daun jeruk dan serai"],
        steps: ["Tumis bumbu sate Marangi hingga harum.", "Masukkan daging sapi, aduk rata hingga berubah warna.", "Tambahkan santan, daun jeruk, dan serai. Masak hingga daging empuk dan bumbu meresap.", "Tusuk daging dengan tusuk sate, bakar di atas bara api sambil diolesi bumbu hingga matang.", "Sajikan sate Marangi dengan kuah kental khas Marangi."]
    },
    {
        id: 18,
        title: "Sop Buntut",
        region: "DKI Jakarta",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL876oTZVJevm9IZGFAj1akUIcJXF2zUvvIeygyRl6qg&s=10",
        ingredients: ["500 gr Buntut sapi, potong-potong", "Santan kelapa", "Bumbu sop (bawang merah, bawang putih, jahe, merica)", "Daun bawang dan seledri", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus buntut sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu sop hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun bawang, seledri, garam, dan kaldu bubuk. Masak hingga mendidih.", "Sajikan sop buntut dengan potongan buntut sapi, taburan bawang goreng, dan sambal."]
    },
    {
        id: 19,
        title: "Batagor",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUpKnENZVQl-V8oGy3lEeRHII8tJB6-gc_uglVVKhrXA&s=10",
        ingredients: ["Tahu goreng", "Ikan tenggiri cincang", "Tepung tapioka", "Bumbu kacang (kacang tanah, cabai, gula merah, garam)", "Kecap manis dan air asam jawa"],
        steps: ["Campur ikan tenggiri cincang dengan tepung tapioka, garam, dan merica. Bentuk adonan menjadi bola-bola.", "Masukkan bola ikan ke dalam tahu goreng yang telah dibelah.", "Goreng batagor hingga matang dan berwarna kecokelatan.", "Haluskan bumbu kacang dengan blender atau ulekan, campurkan dengan air hangat hingga kental.", "Sajikan batagor dengan siraman bumbu kacang, kecap manis, dan air asam jawa."]
    },
    {
        id: 20,
        title: "Nasi Kuning",
        region: "DKI Jakarta / Nasional",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpp84by1Ilo1IlXTAzulN5M4aU59Qu9oR6AHNFR0vtXA&s=10",
        ingredients: ["2 gelas Beras", "Santan kelapa", "Kunyit bubuk", "Daun salam dan serai", "Garam secukupnya"],
        steps: ["Cuci beras hingga bersih, tiriskan.", "Campurkan beras dengan santan, kunyit bubuk, daun salam, serai, dan garam.", "Masak beras dengan api kecil hingga santan terserap dan nasi matang.", "Sajikan nasi kuning dengan lauk pauk sesuai selera."]
    },
    {
        id: 21,
        title: "Pempek Palembang",
        region: "Sumatera Selatan",
        image: "https://www.pinterpolitik.com/wp-content/uploads/2023/09/foto-radarmukomuko-dot-disway-dot-id.webp",
        ingredients: ["500 gr Ikan tenggiri, haluskan", "Tepung sagu", "Bawang putih", "Garam dan merica secukupnya", "Kuah cuko (gula merah, cabai, bawang putih, asam jawa)"],
        steps: ["Campur ikan tenggiri halus dengan tepung sagu, bawang putih, garam, dan merica. Uleni hingga kalis.", "Bentuk adonan menjadi pempek sesuai selera (lenjer, kapal selam, adaan).", "Rebus pempek dalam air mendidih hingga mengapung, angkat dan tiriskan.", "Sajikan pempek dengan kuah cuko yang telah dibuat."]
    },
    {
        id: 22,
        title: "Nasi Campur Bali",
        region: "Bali",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXdZ32QNhYAO4j2u3FqmrZh5B_mr1qlZukKJkKVkP0rg&s=10",
        ingredients: ["Nasi putih", "Ayam betutu", "Sate lilit", "Lawar (sayuran dan daging cincang)", "Sambal matah"],
        steps: ["Siapkan nasi putih sebagai dasar.", "Tambahkan ayam betutu, sate lilit, lawar, dan sambal matah di atas nasi.", "Sajikan nasi campur Bali dengan pelengkap sesuai selera."]
    },
    {
        id: 23,
        title: "Gulai Ayam",
        region: "Sumatera Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLylMP18aX3TchkKmh9EdpbLvZ6dcrKSzHMp3bYtxheg&s=10",
        ingredients: ["1 ekor Ayam, potong menjadi 8 bagian", "Santan kelapa", "Bumbu gulai (bawang merah, bawang putih, cabai merah, kunyit, jahe)", "Daun salam dan serai", "Garam dan gula secukupnya"],
        steps: ["Tumis bumbu gulai hingga harum.", "Masukkan ayam, aduk rata hingga berubah warna.", "Tambahkan santan, daun salam, dan serai. Masak dengan api kecil hingga ayam empuk dan bumbu meresap.", "Sajikan gulai ayam hangat dengan nasi putih."]
    },
    {
        id: 24,
        title: "Nasi Uduk",
        region: "DKI Jakarta",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvhBRmSYPNYUgzK68x0yp1PFJYxqy1TODH_8AFDoF7EQ&s=10",
        ingredients: ["2 gelas Beras", "Santan kelapa", "Daun pandan", "Daun salam dan serai", "Garam secukupnya"],
        steps: ["Cuci beras hingga bersih, tiriskan.", "Campurkan beras dengan santan, daun pandan, daun salam, serai, dan garam.", "Masak beras dengan api kecil hingga santan terserap dan nasi matang.", "Sajikan nasi uduk dengan lauk pauk sesuai selera."]
    },
    {
        id: 25,
        title: "Mie Kocok",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLqeaXSkpKHeTmtowr8Ga8I_z8pHZre6_UdqujCiUYwg&s=10",
        ingredients: ["200 gr Mie kuning", "150 gr Daging sapi, iris tipis", "Bumbu mie kocok (bawang merah, bawang putih, cabai merah, ketumbar)", "Kuah kaldu sapi", "Tauge dan daun bawang"],
        steps: ["Rebus mie kuning hingga matang, tiriskan.", "Tumis bumbu mie kocok hingga harum.", "Masukkan daging sapi, aduk rata hingga berubah warna.", "Tambahkan kuah kaldu sapi, tauge, dan daun bawang. Masak hingga mendidih.", "Sajikan mie kocok dengan kuah panas."]
    },
    {
        id: 26,
        title: "Coto Makassar",
        region: "Sulawesi Selatan",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDjNxbLzj3kZ-DoX8fQB7MVu0j6Sm7rblWfWVtBGHe2Q&s=10",
        ingredients: ["500 gr Daging sapi", "Santan kelapa", "Bumbu coto (bawang merah, bawang putih, ketumbar, jintan)", "Daun bawang dan seledri", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus daging sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu coto hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun bawang, seledri, garam, dan kaldu bubuk. Masak hingga mendidih.", "Sajikan coto Makassar dengan potongan daging sapi, taburan bawang goreng, dan sambal."]
    },
    {
        id: 27,
        title: "Rawon",
        region: "Jawa Timur",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe2wkUQUPBno4jqGwjVey0xla3nHfpueC_GYIp7tw-3Q&s=10",
        ingredients: ["500 gr Daging sapi", "Bumbu rawon (bawang merah, bawang putih, kluwek, cabai merah)", "Santan kelapa", "Daun bawang dan seledri", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus daging sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu rawon hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun bawang, seledri, garam, dan kaldu bubuk. Masak hingga mendidih.", "Sajikan rawon dengan potongan daging sapi, taburan bawang goreng, dan sambal."]
    },
    {
        id: 28,
        title: "Dendeng Balado",
        region: "Sumatera Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHXcDQzhMpSc5TgYLKq4zlY-niu-ThXQBiyh6AdML7Y9_IDoegdAO0kijT&s=10",
        ingredients: ["500 gr Daging sapi, iris tipis", "Bumbu balado (cabai merah, bawang merah, bawang putih, tomat)", "Minyak goreng", "Garam dan gula secukupnya"],
        steps: ["Goreng irisan daging sapi hingga kering dan renyah.", "Haluskan bumbu balado dengan blender atau ulekan.", "Tumis bumbu balado hingga harum, lalu masukkan dendeng goreng.", "Aduk rata hingga dendeng terbalut bumbu balado.", "Sajikan dendeng balado hangat dengan nasi putih."]
    },
    {
        id: 29,
        title: "Opor Ayam",
        region: "Jawa Tengah",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdZoHqfMjTyjvl4ic94Y6G_F_IL5v_qdTfJgPRy6qzsA&s=10",
        ingredients: ["1 ekor Ayam, potong menjadi 8 bagian", "Santan kelapa", "Bumbu opor (bawang merah, bawang putih, kemiri, ketumbar)", "Daun salam dan serai", "Garam dan gula secukupnya"],
        steps: ["Tumis bumbu opor hingga harum.", "Masukkan ayam, aduk rata hingga berubah warna.", "Tambahkan santan, daun salam, dan serai. Masak dengan api kecil hingga ayam empuk dan bumbu meresap.", "Sajikan opor ayam hangat dengan nasi putih."]
    },
    {
        id: 30,
        title: "Ayam Goreng Kalasan",
        region: "Jawa Tengah",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTv35O_v03GRLOptPisVMhfghiR9uJndRAitTZERR8EQ&s=10",
        ingredients: ["1 ekor Ayam, potong menjadi 8 bagian", "Bumbu kalasan (bawang merah, bawang putih, ketumbar, kemiri)", "Santan kelapa", "Daun salam dan serai", "Garam dan gula secukupnya"],
        steps: ["Tumis bumbu kalasan hingga harum.", "Masukkan ayam, aduk rata hingga berubah warna.", "Tambahkan santan, daun salam, dan serai. Masak dengan api kecil hingga ayam empuk dan bumbu meresap.", "Sajikan ayam goreng Kalasan hangat dengan nasi putih."]
    },
    {
        id: 31,
        title: "Sate Lilit Kambing",
        region: "Bali",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDFdOpeed3283KMm3WAOOUFMHx18aE0qU-4fmt6GAXxQ&s=10",
        ingredients: ["500 gr Kambing cincang", "Kelapa parut sangrai", "Bumbu sate lilit (bawang merah, bawang putih, cabai merah, ketumbar)", "Daun jeruk dan serai", "Tusuk sate"],
        steps: ["Campurkan semua bahan bumbu sate lilit.", "Tambahkan daging kambing cincang, aduk rata.", "Bentuk adonan menjadi sate lilit.", "Bakar sate lilit hingga matang dan berwarna kecoklatan.", "Sajikan sate lilit hangat dengan nasi putih."]
    },
    {
        id: 32,
        title: "Gado-gado",
        region: "DKI Jakarta",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNw-N6Zlyy73tsRNRtr986wFSEqP5xyORGf1umaCsuoA&s=10",
        ingredients: ["Sayuran rebus (kentang, kacang panjang, tauge, kol)", "Tahu dan tempe goreng", "Telur rebus", "Bumbu kacang (kacang tanah, cabai, gula merah, garam)", "Kerupuk"],
        steps: ["Rebus sayuran hingga matang, tiriskan.", "Goreng tahu dan tempe hingga kecoklatan.", "Haluskan bumbu kacang dengan blender atau ulekan, campurkan dengan air hangat hingga kental.", "Sajikan gado-gado dengan menyusun sayuran, tahu, tempe, dan telur di piring, lalu siram dengan bumbu kacang dan taburi kerupuk."]
    },
    {
        id: 33,
        title: "Sop Kambing",
        region: "Jawa Timur",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBDdEarWMM1ikR2Lt4SOdM-e40tGsi73oCqkN3A_XonA&s=10",
        ingredients: ["500 gr Daging kambing", "Bumbu sop (bawang merah, bawang putih, jahe, merica)", "Santan kelapa", "Daun bawang dan seledri", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus daging kambing hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu sop hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun bawang, seledri, garam, dan kaldu bubuk. Masak hingga mendidih.", "Sajikan sop kambing dengan potongan daging kambing, taburan bawang goreng, dan sambal."]
    },
    {
        id: 34,
        title: "Empal Gentong",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvmYbiCmYBrcCZIImcF-4pUsryDHCiRuSszb1HTKEIew&s=10",
        ingredients: ["500 gr Daging sapi", "Santan kelapa", "Bumbu empal gentong (bawang merah, bawang putih, cabai merah, ketumbar, jahe)", "Daun salam dan serai", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus daging sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu empal gentong hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun salam, serai, garam, dan kaldu bubuk. Masak hingga mendidih.", "Sajikan empal gentong dengan potongan daging sapi, taburan bawang goreng, dan sambal."]
    },
    {
        id: 35,
        title: "Sei Sapi",
        region: "Nusa Tenggara Timur",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThI-85paBDCntbrWNgVN8D-X40H-7kxwUh_fJWsPYMwQ&s=10",
        ingredients: ["500 gr Daging sapi", "Santan kelapa", "Bumbu sei sapi (bawang merah, bawang putih, cabai merah, ketumbar, jahe)", "Daun salam dan serai", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus daging sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu sei sapi hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun salam, serai, garam, dan kaldu bubuk. Masak hingga mendidih.", "Sajikan sei sapi dengan potongan daging sapi, taburan bawang goreng, dan sambal."]
    },
    {
        id: 36,
        title: "Sop Konro",
        region: "Sulawesi Selatan",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAkGZZm1WXA2xGMC5W9hmDy3JMX2VZzgWcSawgg52SAw&s=10",
        ingredients: ["500 gr Iga sapi", "Bumbu sop konro (bawang merah, bawang putih, ketumbar, jintan, pala)", "Santan kelapa", "Daun bawang dan seledri", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus iga sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu sop konro hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun bawang, seledri, garam, dan kaldu bubuk. Masak hingga mendidih.", "Sajikan sop konro dengan potongan iga sapi, taburan bawang goreng, dan sambal."]
    },
    {
        id: 37,
        title: "Ayam Rica-Rica",
        region: "Sulawesi Utara",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKEj_rm0cE8OiHZ4uEdtfbyA6YTz8c00mWw_DEQ3sGoA&s=10",
        ingredients: ["1 ekor Ayam, potong menjadi 8 bagian", "Bumbu rica-rica (bawang merah, bawang putih, cabai merah, tomat)", "Daun jeruk dan serai", "Garam dan gula secukupnya"],
        steps: ["Tumis bumbu rica-rica hingga harum.", "Masukkan ayam, aduk rata hingga berubah warna.", "Tambahkan daun jeruk dan serai. Masak dengan api kecil hingga ayam empuk dan bumbu meresap.", "Sajikan ayam rica-rica hangat dengan nasi putih."]
    },
    {
        id: 38,
        title: "Ikan Bakar Jimbaran",
        region: "Bali",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhLM7yWECfaThCIj0OOBSb8oES00IKCrE-_s0-9vJbZw&s=10",
        ingredients: ["500 gr Ikan segar (misalnya ikan kerapu atau ikan kakap)", "Bumbu marinasi (bawang merah, bawang putih, cabai merah, ketumbar, jeruk nipis)", "Daun pisang untuk membungkus", "Garam dan gula secukupnya"],
        steps: ["Haluskan bumbu marinasi dengan blender atau ulekan.", "Lumuri ikan dengan bumbu marinasi, diamkan selama 30 menit agar bumbu meresap.", "Bungkus ikan dengan daun pisang dan bakar di atas bara api hingga matang.", "Sajikan ikan bakar Jimbaran hangat dengan sambal dan nasi putih."]
    },
    {
        id: 39,
        title: "Pindang Patin",
        region: "Sumatera Selatan",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0LoqBfLubvdJDx5IRS1kCrY7kcdHnoBAtNh8BER9O7Q&s=10",
        ingredients: ["500 gr Ikan patin", "Bumbu pindang (bawang merah, bawang putih, cabai merah, asam jawa)", "Santan kelapa", "Daun salam dan serai", "Garam dan gula secukupnya"],
        steps: ["Rebus ikan patin hingga matang, tiriskan.", "Tumis bumbu pindang hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun salam, serai, garam, dan gula. Masak hingga mendidih.", "Sajikan pindang patin dengan kuah hangat dan nasi putih."]
    },
    {
        id: 40,
        title: "Ikan Sambal Matah",
        region: "Bali",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkblhfVJ94VOUUs17g7hzl3gjGwIXxPdbZUjKq_m-qug&s=10",
        ingredients: ["500 gr Ikan segar (misalnya ikan kakap atau ikan kerapu)", "Bumbu sambal matah (bawang merah, cabai rawit, serai, daun jeruk, jeruk nipis)", "Minyak goreng", "Garam dan gula secukupnya"],
        steps: ["Haluskan bumbu sambal matah dengan blender atau ulekan.", "Panaskan minyak goreng, lalu siramkan ke dalam bumbu sambal matah.", "Lumuri ikan dengan bumbu sambal matah, diamkan selama 15 menit agar bumbu meresap.", "Goreng ikan hingga matang dan berwarna kecoklatan.", "Sajikan ikan sambal matah hangat dengan nasi putih."]
    },
    {
        id: 41,
        title: "Sate Bandeng",
        region: "Banten",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlopdBxNyMs62oeeqlnxyBxMuPYvlA2772kzXq8YTPmw&s=10",
        ingredients: ["500 gr Ikan bandeng", "Bumbu sate (bawang merah, bawang putih, cabai merah, ketumbar)", "Kecap manis", "Tusuk sate", "Garam dan gula secukupnya"],
        steps: ["Haluskan bumbu sate dengan blender atau ulekan.", "Lumuri ikan bandeng dengan bumbu sate, diamkan selama 30 menit agar bumbu meresap.", "Tusuk ikan bandeng dengan tusuk sate.", "Bakar sate bandeng di atas bara api sambil diolesi kecap manis."]
    },
    {
        id: 42,
        title: "Sop Ikan Batam",
        region: "Kepulauan Riau",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbiOvBxVECyR3swzJGO0UARzzB4Z_x74HBCM1Bh78wcQ&s=10",
        ingredients: ["500 gr Ikan segar (misalnya ikan kakap atau ikan kerapu)", "Bumbu sop (bawang merah, bawang putih, jahe, merica)", "Santan kelapa", "Daun bawang dan seledri", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus ikan hingga matang, tiriskan.", "Tumis bumbu sop hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun bawang, seledri, garam dan kaldu bubuk. Masak hingga mendidih.", "Sajikan sop ikan batam dengan kuah hangat dan nasi putih."]
    },
    {
        id: 43,
        title: "Soto Lamongan",
        region: "Jawa Timur",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOMDoHNa1TVyrxMq_vovWTLXhcqCr0UEUascgkyNYZEg&s=10",
        ingredients: ["500 gr Daging ayam", "Bumbu soto (bawang merah, bawang putih, kunyit, jahe)", "Santan kelapa", "Daun bawang dan seledri", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus daging ayam hingga matang, tiriskan dan suwir-suwir.", "Tumis bumbu soto hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun bawang and seledri, garam dan kaldu bubuk. Masak hingga mendidih.", "Sajikan soto lamongan dengan kuah hangat dan nasi putih."]
    },
    {
        id: 44,
        title: "Nasi Timbel",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1GXyjQsZ5P9b-9L5ZyAQln681gf0ffkwyMkm5cB-jnQ&s=10",
        ingredients: ["2 gelas Beras", "Daun pisang untuk membungkus", "Garam secukupnya"],
        steps: ["Cuci beras hingga bersih, tiriskan.", "Tambahkan garam secukupnya ke dalam beras.", "Bungkus beras dengan daun pisang dan kukus hingga matang.", "Sajikan nasi timbel dengan lauk pauk sesuai selera."]
    },
    {
        id: 45,
        title: "Tekwan",
        region: "Sumatera Selatan",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsMVlpBs1_2539n7UAs-EctH-ZVCKqTtgg1DukLiTPPA&s=10",
        ingredients: ["500 gr Ikan tenggiri, haluskan", "Tepung sagu", "Bawang putih", "Garam dan merica secukupnya", "Kuah kaldu ikan"],
        steps: ["Campur ikan tenggiri halus dengan tepung sagu, bawang putih, garam, dan merica. Uleni hingga kalis.", "Bentuk adonan menjadi bola-bola kecil (tekwan).", "Rebus tekwan dalam air mendidih hingga mengapung, angkat dan tiriskan.", "Sajikan tekwan dengan kuah kaldu ikan hangat."]
    },
    {
        id: 46,
        title: "Lontong Sayur",
        region: "Sumatera Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRB60z4r3-fSCtaAZtctWGrJ_q-ixMtTB8LGMk2aqzrQ&s=10",
        ingredients: ["Lontong (nasi yang dikukus dalam daun pisang)", "Sayur labu siam", "Bumbu sayur (bawang merah, bawang putih, cabai merah, santan)", "Telur rebus", "Kerupuk"],
        steps: ["Siapkan lontong sebagai dasar.", "Masak sayur labu siam dengan bumbu sayur hingga matang.", "Sajikan lontong dengan sayur labu siam, telur rebus, dan taburi kerupuk."]
    },
    {
        id: 47,
        title: "Lotek",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT1XOQiGclfCYzKKk8QqHFHzz6vj2eoueOeiJfOCJB6Q&s=10",
        ingredients: ["Sayuran rebus (bayam, kacang panjang, tauge, kol)", "Tahu dan tempe goreng", "Bumbu lotek (kacang tanah, cabai, gula merah, garam)", "Kerupuk"],
        steps: ["Rebus sayuran hingga matang, tiriskan.", "Goreng tahu dan tempe hingga kecoklatan.", "Haluskan bumbu lotek dengan blender atau ulekan, campurkan dengan air hangat hingga kental.", "Sajikan lotek dengan menyusun sayuran, tahu, dan tempe di piring, lalu siram dengan bumbu lotek dan taburi kerupuk."]
    },
    {
        id: 48,
        title: "Sayur Asem",
        region: "Jawa Tengah",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIVcrJ3AE1Pg9w2lQNFUTwvy0SCq4vYdSyl4ndCZfKvQ&s=10", 
        ingredients: ["Sayur asem (kacang panjang, labu siam, tomat)", "Bumbu asem (bawang merah, bawang putih, cabai merah, kunyit)", "Santan kelapa", "Garam dan gula secukupnya"],
        steps: ["Rebus sayur asem hingga matang, tiriskan.", "Tumis bumbu asem hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan garam dan gula. Masak hingga mendidih.", "Sajikan sayur asem dengan kuah yang kental."]
    },
    {
        id: 49,
        title: "Cumi Saos Padang",
        region: "Sumatera Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb7qhpEnESFde6hLcL_A9aAtQpK43F3arfwufk_uKnvg&s=10",
        ingredients: ["500 gr Cumi segar", "Bumbu saos Padang (bawang merah, bawang putih, cabai merah, saus tomat)", "Daun bawang dan seledri", "Garam dan gula secukupnya"],
        steps: ["Bersihkan cumi dan potong-potong.", "Tumis bumbu saos Padang hingga harum.", "Masukkan cumi, aduk rata hingga berubah warna.", "Tambahkan daun bawang, seledri, garam, dan gula. Masak hingga cumi matang dan bumbu meresap.", "Sajikan cumi saos Padang hangat dengan nasi putih."]
    },
    {
        id: 50,
        title: "Sayur Lodeh",
        region: "Jawa Tengah",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJTcgIgpD3iqX9kpqOjrQNad2LGNOV5E3d17n4dqgByWgTvPZdVkHowhE&s=10",
        ingredients: ["Sayur lodeh (labu siam, kacang panjang, terong)", "Bumbu lodeh (bawang merah, bawang putih, cabai merah, santan)", "Daun salam dan serai", "Garam dan gula secukupnya"],
        steps: ["Rebus sayur lodeh hingga matang, tiriskan.", "Tumis bumbu lodeh hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun salam, serai, garam, dan gula. Masak hingga mendidih.", "Sajikan sayur lodeh dengan kuah yang kental."]
    },
    {
        id: 51,
        title: "Semur Daging",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqSQpSDgW_Lmt_CILOhn-tMAsPxeJ93o2fXE0w3f-GuA&s=10",
        ingredients: ["500 gr Daging sapi", "Bumbu semur (bawang merah, bawang putih, kecap manis, pala)", "Daun salam dan serai", "Garam dan gula secukupnya"],
        steps: ["Rebus daging sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu semur hingga harum, lalu masukkan ke dalam panci berisi daging sapi.", "Tambahkan daun salam, serai, garam, dan gula. Masak dengan api kecil hingga bumbu meresap.", "Sajikan semur daging hangat dengan nasi putih."]
    },
    {
        id: 52,
        title: "Bubur Ayam",
        region: "DKI Jakarta",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyUNa6Z6fn4XwfnBpiBjyrKxJ8PNYOt7I560qZl-iGvg&s=10",
        ingredients: ["Beras", "Daging ayam suwir", "Bawang goreng", "Kecap manis", "Sambal"],
        steps: ["Masak beras hingga menjadi bubur.", "Tambahkan daging ayam suwir ke dalam bubur.", "Sajikan bubur ayam dengan taburan bawang goreng, kecap manis, dan sambal sesuai selera."]
    },
    {
        id: 53,
        title: "Otak-otak",
        region: "Sumatera Selatan",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwfd5piEOThj0by0Jyp-sIoy6AydjHFCHISmHtvbJerQ&s=10",
        ingredients: ["500 gr Ikan tenggiri, haluskan", "Tepung sagu", "Bumbu otak-otak (bawang merah, bawang putih, cabai merah)", "Daun pisang untuk membungkus", "Garam dan gula secukupnya"],
        steps: ["Campur ikan tenggiri halus dengan tepung sagu, bumbu otak-otak, garam, dan gula. Uleni hingga kalis.", "Bentuk adonan menjadi otak-otak dan bungkus dengan daun pisang.", "Bakar otak-otak di atas bara api hingga matang dan berwarna kecoklatan.", "Sajikan otak-otak hangat dengan sambal sesuai selera."]
    },
    {
        id: 54,
        title: "Kerak Telor",
        region: "DKI Jakarta",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThle2w9lPsqifFX845IfL6oworUcS0g17p4IK_B8dhJQ&s=10",
        ingredients: ["Telur ayam", "Beras ketan", "Serundeng kelapa", "Bawang goreng", "Garam dan gula secukupnya"],
        steps: ["Campur telur ayam dengan beras ketan, serundeng kelapa, bawang goreng, garam, dan gula.", "Panaskan wajan anti lengket dan tuang adonan ke dalamnya.", "Masak kerak telor hingga matang dan berwarna kecoklatan.", "Sajikan kerak telor hangat dengan taburan bawang goreng."]
    },
    {
        id: 55,
        title: "Cireng",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWsCsbQBEigf2eHdSp7FbF_ng5Tweity2MHj-ywK1cTQ&s=10",
        ingredients: ["Tepung kanji", "Bawang putih", "Daun bawang", "Garam dan merica secukupnya", "Minyak goreng"],
        steps: ["Campur tepung kanji dengan bawang putih, daun bawang, garam, dan merica.", "Tambahkan air sedikit demi sedikit hingga adonan bisa dipulung.", "Panaskan minyak goreng dan bentuk adonan menjadi bulatan pipih.", "Goreng cireng hingga matang dan berwarna kecoklatan.", "Sajikan cireng hangat dengan sambal atau saus sesuai selera."]
    },
    {
        id: 56,
        title: "Risoles",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXkDZyi19fT2LphZ44aeoL4rhto044McouFrjjEpqbTg&s=10",
        ingredients: ["Kulit risoles (tepung terigu, telur, susu)", "Isian risoles (ayam suwir, sayuran, keju)", "Tepung panir", "Minyak goreng"],
        steps: ["Siapkan kulit risoles dengan mencampur tepung terigu, telur, dan susu.", "Siapkan isian risoles dengan mencampur ayam suwir, sayuran, dan keju.", "Ambil selembar kulit risoles, beri isian di tengahnya, lalu lipat dan gulungkan ke dalam tepung panir.", "Panaskan minyak goreng dan goreng risoles hingga matang dan berwarna kecoklatan.", "Sajikan risoles hangat dengan saus sambal atau mayones."]
    },
    {
        id: 57,
        title: "Pallubasa",
        region: "Sulawesi Selatan",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcxrQ6CYptqX4_bkyx2IdrbSMuUp1N0LQF2hqWuS9mag&s=10",
        ingredients: ["500 gr Daging sapi", "Bumbu pallubasa (bawang merah, bawang putih, cabai merah, ketumbar)", "Santan kelapa", "Daun bawang dan seledri", "Garam dan kaldu bubuk secukupnya"],
        steps: ["Rebus daging sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu pallubasa hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun bawang, seledri, garam, dan kaldu bubuk. Masak hingga mendidih.", "Sajikan pallubasa dengan potongan daging sapi, taburan bawang goreng, dan sambal."]
    },
    {
        id: 58,
        title: "Pepes Ikan Nila",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSc8z_cg278NkWXJJxoBVNndfyk_e6OhzkgInoWuWvmw&s=10",
        ingredients: ["500 gr Ikan nila", "Bumbu pepes (bawang merah, bawang putih, cabai merah, kemangi)", "Daun pisang untuk membungkus", "Garam dan gula secukupnya"],
        steps: ["Bersihkan ikan nila dan lumuri dengan garam dan gula.", "Haluskan bumbu pepes dengan blender atau ulekan.", "Lumuri ikan dengan bumbu pepes, bungkus dengan daun pisang.", "Kukus pepes ikan nila hingga matang.", "Sajikan pepes ikan nila hangat dengan nasi putih."]
    },
    {
        id: 59,
        title: "Laksa Medan",
        region: "Sumatera Utara",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbZsZgBullbs7ROdV2qxjp_2aCVxXxEY5LUTKoOcJbIA&s=10",
        ingredients: ["500 gr Mie laksa", "Kuah laksa (santan, bumbu laksa, daun jeruk)", "Tauge, telur rebus, dan daun bawang", "Garam dan gula secukupnya"],
        steps: ["Masak mie laksa sesuai petunjuk pada kemasan.", "Siapkan kuah laksa dengan mencampur santan, bumbu laksa, dan daun jeruk. Masak hingga mendidih.", "Sajikan mie laksa dengan kuah laksa, tauge, telur rebus, dan taburan daun bawang."]
    },
    {
        id: 60,
        title: "Nasi Liwet",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTU5ADKuWbfjYjogogFaO3FFYx7bX8DpAuHchcnCbr7A&s=10",
        ingredients: ["2 gelas Beras", "Santan kelapa", "Bumbu nasi liwet (bawang merah, bawang putih, daun salam, serai)", "Garam secukupnya"],
        steps: ["Cuci beras hingga bersih, tiriskan.", "Tambahkan santan kelapa dan bumbu nasi liwet ke dalam beras.", "Masak nasi liwet hingga matang dan harum.", "Sajikan nasi liwet hangat dengan lauk pauk sesuai selera."]
    },
    {
        id: 61,
        title: "Gulai Tunjang",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQuDMj_6OiA1UsmHV1HinhPVYTeKtIlm8vwGPdvp2tKw&s=10",
        region: "Sumatera Barat",
        ingredients: ["500 gr Tunjang sapi", "Bumbu gulai (bawang merah, bawang putih, cabai merah, kunyit)", "Santan kelapa", "Daun salam dan serai", "Garam dan gula secukupnya"],
        steps: ["Rebus tunjang sapi hingga empuk, tiriskan dan potong-potong.", "Tumis bumbu gulai hingga harum, lalu masukkan ke dalam panci berisi santan.", "Tambahkan daun salam, serai, garam, dan gula. Masak hingga mendidih.", "Sajikan gulai tunjang hangat dengan nasi putih."]
    },
    {
        id: 62,
        title: "Ikan Asap",
        region: "Kalimantan Timur",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkxotA1aQMpb7TRvVR5VhM1iL7hVo4rKrwFHekH6ZX8A&s=10",
        ingredients: ["500 gr Ikan segar (misalnya ikan tenggiri atau ikan kembung)", "Bumbu marinasi (bawang merah, bawang putih, cabai merah, ketumbar)", "Garam dan gula secukupnya"],
        steps: ["Bersihkan ikan dan lumuri dengan garam dan gula.", "Haluskan bumbu marinasi dengan blender atau ulekan.", "Lumuri ikan dengan bumbu marinasi dan diamkan selama 30 menit agar bumbu meresap.", "Asap ikan di atas bara api hingga matang dan berwarna kecoklatan.", "Sajikan ikan asap hangat dengan sambal dan nasi putih."]
    },
    {
        id: 63,
        title: "Tinutuan",
        region: "Sulawesi Utara",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRktUfEiiH9Cu0X1PGdyPqBVqdwp8Aa2TPtLMpzmcqqCg&s=10",
        ingredients: ["Beras", "Sayuran (bayam, kangkung, jagung manis)", "Bumbu tinutuan (bawang merah, bawang putih, cabai merah)", "Garam dan gula secukupnya"],
        steps: ["Masak beras hingga menjadi bubur.", "Tambahkan sayuran dan bumbu tinutuan ke dalam bubur.", "Masak hingga semua bahan matang dan tercampur rata.", "Sajikan tinutuan hangat dengan taburan bawang goreng."]
    },
    {
        id: 64,
        title: "Karedok",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ9P6NMXeEbAxbMSFWtULvaWjOay72dm5bbfmwyc5LiA&s=10",
        ingredients: ["Sayuran mentah (kol, kacang panjang, tauge, timun)", "Bumbu karedok (kacang tanah, cabai, gula merah, garam)", "Kerupuk"],
        steps: ["Cuci sayuran hingga bersih dan potong-potong sesuai selera.", "Haluskan bumbu karedok dengan blender atau ulekan, campurkan dengan air hangat hingga kental.", "Sajikan karedok dengan menyusun sayuran di piring, lalu siram dengan bumbu karedok dan taburi kerupuk."]
    },
    {
        id: 65,
        title: "Udang Balado",
        region: "Sumatera Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFPuupcuFcqO7LBzq3nZ8gCJtrt-Fjv4hZHaOIidaq9Q&s=10",
        ingredients: ["500 gr Udang segar", "Bumbu balado (bawang merah, bawang putih, cabai merah, tomat)", "Garam dan gula secukupnya"],
        steps: ["Bersihkan udang dan buang kepala serta kulitnya.", "Tumis bumbu balado hingga harum.", "Masukkan udang, aduk rata hingga berubah warna.", "Tambahkan garam dan gula. Masak hingga udang matang dan bumbu meresap.", "Sajikan udang balado hangat dengan nasi putih."]
    },
    {
        id: 66,
        title: "Siomay Bandung",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF7SjsJ3EpkNKPjYZBSE46kcO68UC_Q15PMdmPS2kjNA&s=10",
        ingredients: ["500 gr Ikan tenggiri, haluskan", "Tepung sagu", "Bumbu siomay (bawang merah, bawang putih, cabai merah)", "Sayuran (kol, kentang, wortel)", "Garam dan gula secukupnya"],
        steps: ["Campur ikan tenggiri halus dengan tepung sagu, bumbu siomay, garam, dan gula. Uleni hingga kalis.", "Bentuk adonan menjadi bola-bola kecil (siomay).", "Rebus siomay dalam air mendidih hingga mengapung, angkat dan tiriskan.", "Sajikan siomay dengan sayuran rebus dan saus kacang."]
    },
    {
        id: 67,
        title: "Seblak",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzlY6st2HHP1qvN34l2s8GYhQULPpIdmIjvA1uOrg1Sg&s=10",
        ingredients: ["Kerupuk basah", "Bumbu seblak (bawang merah, bawang putih, cabai merah, kencur)", "Sayuran (sawi, kol, wortel)", "Telur", "Garam dan gula secukupnya"],
        steps: ["Rendam kerupuk basah hingga lunak.", "Tumis bumbu seblak hingga harum.", "Masukkan sayuran dan telur, aduk rata hingga matang.", "Tambahkan kerupuk basah, garam, dan gula. Masak hingga semua bahan tercampur rata.", "Sajikan seblak hangat dengan taburan bawang goreng."]
    },
    {
        id: 68,
        title: "Martabak Telur",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT80caORr_RKOiGeO8DJIfaNQtI9NeEQ1IdYvW5HiXNDg&s=10",
        ingredients: ["Kulit martabak (tepung terigu, air, garam)", "Isian martabak (telur, daging cincang, daun bawang)", "Minyak goreng"],
        steps: ["Siapkan kulit martabak dengan mencampur tepung terigu, air, dan garam.", "Siapkan isian martabak dengan mencampur telur, daging cincang, dan daun bawang.", "Ambil selembar kulit martabak, beri isian di tengahnya, lalu lipat dan tekan hingga rapat.", "Panaskan minyak goreng dan goreng martabak hingga matang dan berwarna kecoklatan.", "Sajikan martabak telur hangat dengan acar atau saus sambal."]
    },
    {
        id: 69,
        title: "Martabak Manis",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2m0PvPAHAqPh9wh2aPnvGx18nHZ9mj_cCmmduPmpjmg&s=10",
        ingredients: ["Tepung terigu", "Gula pasir", "Ragi instan", "Telur", "Susu cair", "Mentega", "Isian martabak manis (cokelat, keju, kacang, meses)"],
        steps: ["Campur tepung terigu, gula pasir, ragi instan, telur, dan susu cair hingga menjadi adonan kental.", "Diamkan adonan selama 30 menit hingga mengembang.", "Panaskan wajan anti lengket dan tuang adonan ke dalamnya.", "Masak martabak manis hingga matang dan berwarna kecoklatan.", "Olesi permukaan martabak manis dengan mentega, lalu beri isian sesuai selera (cokelat, keju, kacang, meses).", "Lipati martabak manis dan sajikan hangat."]
    },
    {
        id: 70,
        title: "Lumpia Semarang",
        region: "Jawa Tengah",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQaXb1kuaiIk3bGN-eLTf-l4KIzWa8etPzBR-aG9amXg&s=10",
        ingredients: ["Kulit lumpia", "Isian lumpia (rebung, ayam cincang, udang cincang)", "Bumbu lumpia (bawang putih, kecap manis, garam, merica)", "Minyak goreng"],
        steps: ["Siapkan kulit lumpia.", "Tumis bumbu lumpia hingga harum, lalu masukkan rebung, ayam cincang, dan udang cincang. Masak hingga matang.", "Ambil selembar kulit lumpia, beri isian di tengahnya, lalu lipat dan gulung hingga rapat.", "Panaskan minyak goreng dan goreng lumpia hingga matang dan berwarna kecoklatan.", "Sajikan lumpia Semarang hangat dengan saus sambal atau saus kacang."]
    },
    {
        id: 71,
        title: "Cilok",
        region: "Jawa Barat",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4a1eugNha_W8_YA8L0d8KvN80PM5ntHlTPpq3kfFnDg&s=10",
        ingredients: ["Tepung kanji", "Bawang putih", "Daun bawang", "Garam dan merica secukupnya", "Minyak goreng"],
        steps: ["Campur tepung kanji dengan bawang putih, daun bawang, garam, dan merica.", "Tambahkan air sedikit demi sedikit hingga adonan bisa dipulung.", "Panaskan minyak goreng dan bentuk adonan menjadi bulatan kecil (cilok).", "Rebus cilok dalam air mendidih hingga mengapung, angkat dan tiriskan.", "Sajikan cilok hangat dengan saus sambal atau saus kacang."]
    },
    {
        id: 72,
        title: "Tahu Tek",
        region: "Jawa Timur",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgev--QQeLac4E8okUVJD7cu3uHdMcGpGkgxB9zVZsIg&s=10",
        ingredients: ["Tahu goreng", "Lontong", "Bumbu tahu tek (bawang merah, bawang putih, cabai merah, kacang tanah)", "Kerupuk"],
        steps: ["Potong tahu goreng dan lontong sesuai selera.", "Haluskan bumbu tahu tek dengan blender atau ulekan, campurkan dengan air hangat hingga kental.", "Sajikan tahu goreng dan lontong di piring, lalu siram dengan bumbu tahu tek dan taburi kerupuk."]
    },
  

];

const recipeGrid = document.getElementById("recipeGrid");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("recipeModal");
const closeBtn = document.querySelector(".close-btn");
const modalTitle = document.getElementById("modalTitle");
const modalRegion = document.getElementById("modalRegion");
const modalIngredients = document.getElementById("modalIngredients");
const modalSteps = document.getElementById("modalSteps");

function displayRecipes(list) {
    recipeGrid.innerHTML = "";
    if (list.length === 0) {
        recipeGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#777;">Resep tidak ditemukan.</p>`;
        return;
    }

    list.forEach(recipe => {
        const card = document.createElement("div");
        card.classList.add("recipe-card");
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <div class="recipe-info">
                <span>${recipe.region}</span>
                <h4>${recipe.title}</h4>
            </div>
        `;
        card.addEventListener("click", () => openModal(recipe));
        recipeGrid.appendChild(card);
    });
}

function openModal(recipe) {
    modalTitle.innerText = recipe.title;
    modalRegion.innerText = `Asal Daerah: ${recipe.region}`;
    
    modalIngredients.innerHTML = "";
    recipe.ingredients.forEach(ing => {
        const li = document.createElement("li");
        li.innerText = ing;
        modalIngredients.appendChild(li);
    });

    modalSteps.innerHTML = "";
    recipe.steps.forEach(step => {
        const li = document.createElement("li");
        li.innerText = step;
        modalSteps.appendChild(li);
    });

    modal.style.display = "block";
}

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

searchInput.addEventListener("input", (e) => {
    const keyword = e.target.value.toLowerCase();
    const filtered = recipes.filter(recipe => 
        recipe.title.toLowerCase().includes(keyword) || 
        recipe.region.toLowerCase().includes(keyword)
    );
    displayRecipes(filtered);
});

displayRecipes(recipes);