export type DoaCategory =
  | 'Doa Sehari-hari'
  | 'Doa Al-Qur\'an'
  | 'Doa Ketenangan & Perlindungan';

export type AlmatsuratVariant = 'sugro' | 'kubro';
export type AlmatsuratTime = 'pagi' | 'petang';

export interface DzikirVerse {
  number: number;
  arabic: string;
}

export interface DzikirItem {
  id: string;
  title: string;
  arabic: string;
  verses?: DzikirVerse[];
  latin: string;
  translation: string;
  source: string;
  targetCount: number;
}

export interface DoaItem {
  id: string;
  title: string;
  category: DoaCategory;
  arabic: string;
  latin: string;
  translation: string;
  source: string;
}

interface TimeOverride {
  arabic: string;
  latin: string;
  translation: string;
}

const ALMATSURAT_OPENING: DzikirItem[] = [
  {
    "id": "open-01-al-fatihah-1-7",
    "title": "Al-Fatihah : 1-7",
    "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ مَٰلِكِ يَوۡمِ ٱلدِّينِ إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ",
    "latin": "Bismillaahir rahmaanir rahiim. Alhamdu lillaahi rabbil 'aalamiin. Ar-rahmaanir rahiim. Maaliki yaumid diin. Iyyaaka na'budu wa iyyaaka nasta'iin. Ihdinash shiraathal mustaqiim. Shiraathal ladziina an'amta 'alaihim ghairil maghdhuubi 'alaihim wa ladh dhaalliin.",
    "translation": "Dengan menyebut nama Allah Yang Maha Pemurah lagi Maha Penyayang Segala puji bagi Allah, Tuhan semesta alam Maha Pemurah lagi Maha Penyayang Yang menguasai hari pembalasan Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan Tunjukilah kami jalan yang lurus (yaitu) jalan orang-orang yang telah Engkau anugerahkan nikmat kepada mereka, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) mereka yang sesat",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 1,
        "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ"
      },
      {
        "number": 2,
        "arabic": "ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ"
      },
      {
        "number": 3,
        "arabic": "ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ"
      },
      {
        "number": 4,
        "arabic": "مَٰلِكِ يَوۡمِ ٱلدِّينِ"
      },
      {
        "number": 5,
        "arabic": "إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ"
      },
      {
        "number": 6,
        "arabic": "ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ"
      },
      {
        "number": 7,
        "arabic": "صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ"
      }
    ]
  },
  {
    "id": "open-02-al-baqarah-1-5",
    "title": "Al-Baqarah : 1-5",
    "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ الٓمٓ ذَٰلِكَ ٱلۡكِتَٰبُ لَا رَيۡبَۛ فِيهِۛ هُدٗى لِّلۡمُتَّقِينَ ٱلَّذِينَ يُؤۡمِنُونَ بِٱلۡغَيۡبِ وَيُقِيمُونَ ٱلصَّلَوٰةَ وَمِمَّا رَزَقۡنَٰهُمۡ يُنفِقُونَ وَٱلَّذِينَ يُؤۡمِنُونَ بِمَآ أُنزِلَ إِلَيۡكَ وَمَآ أُنزِلَ مِن قَبۡلِكَ وَبِٱلۡأٓخِرَةِ هُمۡ يُوقِنُونَ أُوْلَٰٓئِكَ عَلَىٰ هُدٗى مِّن رَّبِّهِمۡۖ وَأُوْلَٰٓئِكَ هُمُ ٱلۡمُفۡلِحُونَ",
    "latin": "Bismillaahir rahmaanir rahiim. Alif Laam Miim. Dzaalikal kitaabu laa raiba fiih, hudal lil muttaqiin. Alladziina yu'minuuna bil ghaibi wa yuqiimuunash shalaata wa mimmaa razaqnaahum yunfiquun. Walladziina yu'minuuna bimaa unzila ilaika wa maa unzila min qablika wa bil aakhirati hum yuuqinuun. Ulaa'ika 'alaa hudam mir rabbihim wa ulaa'ika humul muflihuun.",
    "translation": "Alif Laam Miim Kitab (Al Qur'an) ini tidak ada keraguan padanya; petunjuk bagi mereka yang bertakwa (yaitu) mereka yang beriman kepada yang gaib, yang mendirikan shalat dan menafkahkan sebahagian rezki yang Kami anugerahkan kepada mereka Dan mereka yang beriman kepada Kitab (AlQur'an) yang telah diturunkan kepadamu dan Kitab-kitab yang telah diturunkan sebelummu, serta mereka yakin akan adanya (kehidupan) akhirat Mereka itulah yang tetap mendapat petunjuk dari Tuhan mereka, dan merekalah orang-orang yang beruntung",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 1,
        "arabic": "الٓمٓ"
      },
      {
        "number": 2,
        "arabic": "ذَٰلِكَ ٱلۡكِتَٰبُ لَا رَيۡبَۛ فِيهِۛ هُدٗى لِّلۡمُتَّقِينَ"
      },
      {
        "number": 3,
        "arabic": "ٱلَّذِينَ يُؤۡمِنُونَ بِٱلۡغَيۡبِ وَيُقِيمُونَ ٱلصَّلَوٰةَ وَمِمَّا رَزَقۡنَٰهُمۡ يُنفِقُونَ"
      },
      {
        "number": 4,
        "arabic": "وَٱلَّذِينَ يُؤۡمِنُونَ بِمَآ أُنزِلَ إِلَيۡكَ وَمَآ أُنزِلَ مِن قَبۡلِكَ وَبِٱلۡأٓخِرَةِ هُمۡ يُوقِنُونَ"
      },
      {
        "number": 5,
        "arabic": "أُوْلَٰٓئِكَ عَلَىٰ هُدٗى مِّن رَّبِّهِمۡۖ وَأُوْلَٰٓئِكَ هُمُ ٱلۡمُفۡلِحُونَ"
      }
    ]
  },
  {
    "id": "open-03-al-baqarah-255-257",
    "title": "Al-Baqarah : 255-257",
    "arabic": "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَايَئُودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ لَآ إِكۡرَاهَ فِي ٱلدِّينِۖ قَد تَّبَيَّنَ ٱلرُّشۡدُ مِنَ ٱلۡغَيِّۚ فَمَن يَكۡفُرۡ بِٱلطَّٰغُوتِ وَيُؤۡمِنۢ بِٱللَّهِ فَقَدِ ٱسۡتَمۡسَكَ بِٱلۡعُرۡوَةِ ٱلۡوُثۡقَىٰ لَا ٱنفِصَامَ لَهَاۗ وَٱللَّهُ سَمِيعٌ عَلِيمٌ ٱللَّهُ وَلِيُّ ٱلَّذِينَ ءَامَنُواْ يُخۡرِجُهُم مِّنَ ٱلظُّلُمَٰتِ إِلَى ٱلنُّورِۖ وَٱلَّذِينَ كَفَرُوٓاْ أَوۡلِيَآؤُهُمُ ٱلطَّٰغُوتُ يُخۡرِجُونَهُم مِّنَ ٱلنُّورِ إِلَى ٱلظُّلُمَٰتِۗ أُوْلَٰٓئِكَ أَصۡحَٰبُ ٱلنَّارِۖ هُمۡ فِيهَا خَٰلِدُونَ",
    "latin": "Allaahu laa ilaaha illaa huwal hayyul qayyuum, laa ta'khudzuhuu sinatuw wa laa nauum, lahuu maa fis samaawaati wa maa fil ardh, man dzal ladzii yasyfa'u 'indahuu illaa bi idznih, ya'lamu maa baina aidiihim wa maa khalfahum, wa laa yuhiithuuna bisyai'im min 'ilmihii illaa bimaa syaa', wasi'a kursiyyuhus samaawaati wal ardh, wa laa ya'uuduhuu hifzhuhumaa wa huwal 'aliyyul 'azhiim. Laa ikraaha fid diin, qad tabayyanar rusydu minal ghayy, famay yakfur bith thaaghuuti wa yu'mim billaahi faqadistamsaka bil 'urwatil wutsqaa lanfishaama lahaa, wallaahu samii'un 'aliim. Allaahu waliyyul ladziina aamanuu yukhrijuhum minazh zhulumaati ilan nuur, walladziina kafaruu auliyaa'uhumuth thaaghuutu yukhrijuunahum minan nuuri ilazh zhulumaat, ulaa'ika ash-haabun naari hum fiihaa khaaliduun.",
    "translation": "Allah, tidak ada Tuhan (yang berhak disembah) melainkan Dia Yang Hidup kekal lagi terus menerus mengurus (makhluk-Nya); tidak mengantuk dan tidak tidur. Kepunyaan-Nya apa yang di langit dan di bumi. Tiada yang dapat memberi syafaat di sisi Allah tanpa izin-Nya. Allah mengetahui apa-apa yang di hadapan mereka dan di belakang mereka, dan mereka tidak mengetahui apa-apa dari ilmu Allah melainkan apa yang dikehendaki-Nya. Kursi Allah meliputi langit dan bumi. Dan Allah tidak merasa berat memelihara keduanya, dan Allah Maha Tinggi lagi Maha Besar Tidak ada paksaan untuk (memasuki) agama (Islam); sesungguhnya telah jelas jalan yang benar daripada jalan yang sesat. Karena itu barang siapa yang ingkar kepada Thaghut dan beriman kepada Allah, maka sesungguhnya ia telah berpegang kepada buhu tali yang amat kuat yang tidak akan putus. Dan Allah Maha Mendengar lagi Maha Mengetahui. Allah Pelindung orang-orang yang beriman; Dia mengeluarkan mereka dari kegelapan (kekafiran) kepada cahaya (iman). Dan orang-orang yang kafir, pelindung-pelindungnya ialah setan, yang mengeluarkan mereka dari cahaya kepada kegelapan (kekafiran). Mereka itu adalah penghuni neraka; mereka kekal di dalamnya",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 255,
        "arabic": "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُۚ لَا تَأۡخُذُهُۥ سِنَةٞ وَلَا نَوۡمٞۚ لَّهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ مَن ذَا ٱلَّذِي يَشۡفَعُ عِندَهُۥٓ إِلَّا بِإِذۡنِهِۦۚ يَعۡلَمُ مَا بَيۡنَ أَيۡدِيهِمۡ وَمَا خَلۡفَهُمۡۖ وَلَا يُحِيطُونَ بِشَيۡءٖ مِّنۡ عِلۡمِهِۦٓ إِلَّا بِمَا شَآءَۚ وَسِعَ كُرۡسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَۖ وَلَايَئُودُهُۥ حِفۡظُهُمَاۚ وَهُوَ ٱلۡعَلِيُّ ٱلۡعَظِيمُ"
      },
      {
        "number": 256,
        "arabic": "لَآ إِكۡرَاهَ فِي ٱلدِّينِۖ قَد تَّبَيَّنَ ٱلرُّشۡدُ مِنَ ٱلۡغَيِّۚ فَمَن يَكۡفُرۡ بِٱلطَّٰغُوتِ وَيُؤۡمِنۢ بِٱللَّهِ فَقَدِ ٱسۡتَمۡسَكَ بِٱلۡعُرۡوَةِ ٱلۡوُثۡقَىٰ لَا ٱنفِصَامَ لَهَاۗ وَٱللَّهُ سَمِيعٌ عَلِيمٌ"
      },
      {
        "number": 257,
        "arabic": "ٱللَّهُ وَلِيُّ ٱلَّذِينَ ءَامَنُواْ يُخۡرِجُهُم مِّنَ ٱلظُّلُمَٰتِ إِلَى ٱلنُّورِۖ وَٱلَّذِينَ كَفَرُوٓاْ أَوۡلِيَآؤُهُمُ ٱلطَّٰغُوتُ يُخۡرِجُونَهُم مِّنَ ٱلنُّورِ إِلَى ٱلظُّلُمَٰتِۗ أُوْلَٰٓئِكَ أَصۡحَٰبُ ٱلنَّارِۖ هُمۡ فِيهَا خَٰلِدُونَ"
      }
    ]
  },
  {
    "id": "open-04-al-baqarah-284-286",
    "title": "Al-Baqarah : 284-286",
    "arabic": "لِّلَّهِ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ وَإِن تُبۡدُواْ مَا فِيٓ أَنفُسِكُمۡ أَوۡ تُخۡفُوهُ يُحَاسِبۡكُم بِهِ ٱللَّهُۖ فَيَغۡفِرُ لِمَن يَشَآءُ وَيُعَذِّبُ مَن يَشَآءُۗ وَٱللَّهُ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٌ ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيۡهِ مِن رَّبِّهِۦ وَٱلۡمُؤۡمِنُونَۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيۡنَ أَحَدٖ مِّن رُّسُلِهِۦۚ وَقَالُواْ سَمِعۡنَا وَأَطَعۡنَاۖ غُفۡرَانَكَ رَبَّنَا وَإِلَيۡكَ ٱلۡمَصِيرُ لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ",
    "latin": "Lillaahi maa fis samaawaati wa maa fil ardh, wa in tubduu maa fii anfusikum au tukhfuuhu yuhaasibkum bihillaah, fayaghfiru limay yasyaa'u wa yu'adzdzibu may yasyaa', wallaahu 'alaa kulli syai'in qadiir. Aamanar rasuulu bimaa unzila ilaihi mir rabbihii wal mu'minuun, kullun aamana billaahi wa malaa'ikatihii wa kutubihii wa rusulih, laa nufarriqu baina ahadim mir rusulih, wa qaaluu sami'naa wa atha'naa ghufraanaka rabbanaa wa ilaikal mashiir. Laa yukallifullaahu nafsan illaa wus'ahaa, lahaa maa kasabat wa 'alaihaa maktasabat, rabbanaa laa tu'aakhidznaa in nasiinaa au akhtha'naa, rabbanaa wa laa tahmil 'alainaa ishran kamaa hamaltahuu 'alal ladziina min qablinaa, rabbanaa wa laa tuhammilnaa maa laa thaaqata lanaa bih, wa'fu 'annaa waghfir lanaa warhamnaa, anta maulaanaa fanshurnaa 'alal qaumil kaafiriin.",
    "translation": "Kepunyaan Allah-lah segala apa yang ada di langit dan apa yang ada di bumi. Dan jika kamu melahirkan apa yang ada di dalam hatimu atau kamu menyembunyikannya, niscaya Allah akan membuat perhitungan dengan kamu tentang perbuatanmu itu. Maka Allah mengampuni siapa yang dikehendaki-Nya dan menyiksa siapa yang dikehendaki-Nya; dan Allah Maha Kuasa atas segala sesuatu Rasul telah beriman kepada Al Qur'an yang diturunkan kepadanya dari Tuhannya, demikian pula orang-orang yang beriman. Semuanya beriman kepada Allah, malaikat-malaikat-Nya, kitab-kitab-Nya dan rasul-rasul-Nya. (Mereka mengatakan): \"Kami tidak membeda-bedakan antara seseorang pun (dengan yang lain) dari rasul rasul-Nya\", dan mereka mengatakan: \"Kami dengar dan kami taat\". (Mereka berdoa):\"Ampunilah kami ya Tuhan kami dan kepada Engkaulah tempat kembali\" Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya. Ia mendapat pahala (dari kebajikan) yang diusahakannya dan ia mendapat siksa (dari kejahatan) yang dikerjakannya. (Mereka berdo`a): \"Ya Tuhan kami, janganlah Engkau hukum kami jika kami lupa atau kami tersalah. Ya Tuhan kami, janganlah Engkau bebankan kepada kami beban yang berat sebagaimana Engkau bebankan kepada orang-orang yang sebelum kami. Ya Tuhan kami, janganlah Engkau pikulkan kepada kami apa yang tak sanggup kami memikulnya. Beri maaflah kami; ampunilah kami; dan rahmatilah kami. Engkaulah Penolong kami, maka tolonglah kami terhadap kaum yang kafir\"",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 284,
        "arabic": "لِّلَّهِ مَا فِي ٱلسَّمَٰوَٰتِ وَمَا فِي ٱلۡأَرۡضِۗ وَإِن تُبۡدُواْ مَا فِيٓ أَنفُسِكُمۡ أَوۡ تُخۡفُوهُ يُحَاسِبۡكُم بِهِ ٱللَّهُۖ فَيَغۡفِرُ لِمَن يَشَآءُ وَيُعَذِّبُ مَن يَشَآءُۗ وَٱللَّهُ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٌ"
      },
      {
        "number": 285,
        "arabic": "ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيۡهِ مِن رَّبِّهِۦ وَٱلۡمُؤۡمِنُونَۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيۡنَ أَحَدٖ مِّن رُّسُلِهِۦۚ وَقَالُواْ سَمِعۡنَا وَأَطَعۡنَاۖ غُفۡرَانَكَ رَبَّنَا وَإِلَيۡكَ ٱلۡمَصِيرُ"
      },
      {
        "number": 286,
        "arabic": "لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا وُسۡعَهَاۚ لَهَا مَا كَسَبَتۡ وَعَلَيۡهَا مَا ٱكۡتَسَبَتۡۗ رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ"
      }
    ]
  }
];

const ALMATSURAT_KUBRO_VERSES: DzikirItem[] = [
  {
    "id": "kubro-01-ali-imran-1-2",
    "title": "Ali Imran : 1-2",
    "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ الٓمٓ ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُ",
    "latin": "Bismillaahir rahmaanir rahiim. Alif Laam Miim. Allaahu laa ilaaha illaa huwal hayyul qayyuum.",
    "translation": "Alif Lam Mim Allah, tidak ada Tuhan (yang berhak disembah) melainkan Dia. Yang Hidup kekal lagi terus menerus mengurus makhluk-Nya",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 1,
        "arabic": "الٓمٓ"
      },
      {
        "number": 2,
        "arabic": "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡحَيُّ ٱلۡقَيُّومُ"
      }
    ]
  },
  {
    "id": "kubro-02-thoha-111-112",
    "title": "Thoha : 111-112",
    "arabic": "وَعَنَتِ ٱلۡوُجُوهُ لِلۡحَيِّ ٱلۡقَيُّومِۖ وَقَدۡ خَابَ مَنۡ حَمَلَ ظُلۡمٗا وَمَن يَعۡمَلۡ مِنَ ٱلصَّٰلِحَٰتِ وَهُوَ مُؤۡمِنٞ فَلَا يَخَافُ ظُلۡمٗا وَلَا هَضۡمٗا",
    "latin": "Wa 'anatil wujuuhu lil hayyil qayyuum, wa qad khaaba man hamala zhulmaa. Wa may ya'mal minash shaalihaati wa huwa mu'minun falaa yakhaafu zhulmaw wa laa hadhmaa.",
    "translation": "Dan tunduklah semua muka (dengan berendah diri) kepada Tuhan Yang Hidup Kekal lagi senantiasa mengurus (makhluk-Nya). Dan sesungguhnya telah merugilah orang yang melakukan kelaliman Dan barang siapa mengerjakan amal-amal yang saleh dan ia dalam keadaan beriman, maka ia tidak khawatir akan perlakuan yang tidak adil (terhadapnya) dan tidak (pula) akan pengurangan haknya",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 111,
        "arabic": "وَعَنَتِ ٱلۡوُجُوهُ لِلۡحَيِّ ٱلۡقَيُّومِۖ وَقَدۡ خَابَ مَنۡ حَمَلَ ظُلۡمٗا"
      },
      {
        "number": 112,
        "arabic": "وَمَن يَعۡمَلۡ مِنَ ٱلصَّٰلِحَٰتِ وَهُوَ مُؤۡمِنٞ فَلَا يَخَافُ ظُلۡمٗا وَلَا هَضۡمٗا"
      }
    ]
  },
  {
    "id": "kubro-03-at-taubah-129",
    "title": "At-Taubah : 129",
    "arabic": "حَسۡبِيَ ٱللَّهُ لَآإِلَٰهَ إِلَّاهُوَۖ عَلَيۡهِ تَوَكَّلۡتُۖ وَهُوَ رَبُّ ٱلۡعَرۡشِ ٱلۡعَظِيمِ",
    "latin": "Fa in tawallau faqul hasbiyallaahu laa ilaaha illaa huwa 'alaihi tawakkaltu wa huwa rabbul 'arsyil 'azhiim.",
    "translation": "\"Cukuplah Allah bagiku; tidak ada Tuhanselain Dia. Hanya kepada-Nya aku bertawakal dan Dia adalah Tuhan yang memiliki Arasy yang agung\"",
    "source": "Dibaca 7x",
    "targetCount": 7,
    "verses": [
      {
        "number": 129,
        "arabic": "حَسۡبِيَ ٱللَّهُ لَآإِلَٰهَ إِلَّاهُوَۖ عَلَيۡهِ تَوَكَّلۡتُۖ وَهُوَ رَبُّ ٱلۡعَرۡشِ ٱلۡعَظِيمِ"
      }
    ]
  },
  {
    "id": "kubro-04-al-isra-110-111",
    "title": "Al-Isra : 110-111",
    "arabic": "قُلِ ٱدۡعُواْ ٱللَّهَ أَوِ ٱدۡعُواْ ٱلرَّحۡمَٰنَۖ أَيّٗا مَّا تَدۡعُواْ فَلَهُ ٱلۡأَسۡمَآءُ ٱلۡحُسۡنَىٰۚ وَلَاتَجۡهَرۡ بِصَلَاتِكَ وَلَا تُخَافِتۡ بِهَا وَٱبۡتَغِ بَيۡنَ ذَٰلِكَ سَبِيلٗا وَقُلِ ٱلۡحَمۡدُ لِلَّهِ ٱلَّذِي لَمۡ يَتَّخِذۡ وَلَدٗا وَلَمۡ يَكُن لَّهُۥ شَرِيكٞ فِي ٱلۡمُلۡكِ وَلَمۡ يَكُن لَّهُۥ وَلِيّٞ مِّنَ ٱلذُّلِّۖ وَكَبِّرۡهُ تَكۡبِيرَۢا",
    "latin": "Qulid'ullaaha awid'ur rahmaan, ayyam maa tad'uu falahul asmaa'ul husnaa, wa laa tajhar bishalaatika wa laa tukhaafit bihaa wabtaghi baina dzaalika sabiilaa. Wa qulil hamdu lillaahil ladzii lam yattakhidz waladaw wa lam yakul lahuu syariikun fil mulki wa lam yakul lahuu waliyyum minadz dzulli wa kabbirhu takbiiraa.",
    "translation": "Katakanlah: \"Serulah Allah atau serulah Ar-Rahman. Dengan nama yang mana saja kamu seru, Dia mempunyai al-asmaaul husna (nama-nama yang terbaik) dan janganlah kamu mengeraskan suaramu dalam salatmu dan janganlah pula merendahkannya dan carilah jalantengah di antara kedua itu\" Dan katakanlah: \"Segala puji bagi AllahYang tidak mempunyai anak dan tidak mempunyai sekutudalam kerajaan-Nya dan Dia bukan pula hina yangmemerlukan penolong dan agungkanlah Dia denganpengagungan yang sebesar-besarnya\"",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 110,
        "arabic": "قُلِ ٱدۡعُواْ ٱللَّهَ أَوِ ٱدۡعُواْ ٱلرَّحۡمَٰنَۖ أَيّٗا مَّا تَدۡعُواْ فَلَهُ ٱلۡأَسۡمَآءُ ٱلۡحُسۡنَىٰۚ وَلَاتَجۡهَرۡ بِصَلَاتِكَ وَلَا تُخَافِتۡ بِهَا وَٱبۡتَغِ بَيۡنَ ذَٰلِكَ سَبِيلٗا"
      },
      {
        "number": 111,
        "arabic": "وَقُلِ ٱلۡحَمۡدُ لِلَّهِ ٱلَّذِي لَمۡ يَتَّخِذۡ وَلَدٗا وَلَمۡ يَكُن لَّهُۥ شَرِيكٞ فِي ٱلۡمُلۡكِ وَلَمۡ يَكُن لَّهُۥ وَلِيّٞ مِّنَ ٱلذُّلِّۖ وَكَبِّرۡهُ تَكۡبِيرَۢا"
      }
    ]
  },
  {
    "id": "kubro-05-al-mu-minun-115-118",
    "title": "Al-Mu'minun : 115-118",
    "arabic": "أَفَحَسِبۡتُمۡ أَنَّمَا خَلَقۡنَٰكُمۡ عَبَثٗا وَأَنَّكُمۡ إِلَيۡنَا لَا تُرۡجَعُونَ فَتَعَٰلَى ٱللَّهُ ٱلۡمَلِكُ ٱلۡحَقُّۖ لَآ إِلَٰهَ إِلَّا هُوَ رَبُّ ٱلۡعَرۡشِ ٱلۡكَرِيمِ وَمَن يَدۡعُ مَعَ ٱللَّهِ إِلَٰهًا ءَاخَرَلَابُرۡهَٰنَ لَهُۥ بِهِۦ فَإِنَّمَا حِسَابُهُۥ عِندَ رَبِّهِۦٓۚ إِنَّهُۥلَايُفۡلِحُ ٱلۡكَٰفِرُونَ وَقُل رَّبِّ ٱغۡفِرۡ وَٱرۡحَمۡ وَأَنتَ خَيۡرُ ٱلرَّٰحِمِينَ",
    "latin": "Afahasibtum annamaa khalaqnaakum 'abatsaw wa annakum ilainaa laa turja'uun. Fata'aalallaahul malikul haqq, laa ilaaha illaa huwa rabbul 'arsyil kariim. Wa may yad'u ma'allaahi ilaahan aakhara laa burhaana lahuu bihii fa innamaa hisaabuhuu 'inda rabbih, innahuu laa yuflihul kaafiruun. Wa qur rabbighfir warham wa anta khairur raahimiin.",
    "translation": "Maka apakah kamu mengira, bahwa sesungguhnya Kami menciptakan kamu secara main-main (saja), dan bahwa kamu tidak akan dikembalikan kepada Kami ? Maka Maha Tinggi Allah, Raja Yang Sebenarnya; tidak ada Tuhan (yang berhak disembah) selain Dia, Tuhan (Yang mempunyai) Arasy yang mulia Dan barang siapa menyembah tuhan yang lain di samping Allah, padahal tidak ada suatu dalil pun baginya tentang itu, maka sesungguhnya perhitungannya di sisi Tuhannya. Sesungguhnya orang-orang yang kafir itu tiada beruntung Dan katakanlah: \"Ya Tuhanku berilah ampun dan berilah rahmat, dan Engkau adalah Pemberi rahmat Yang Paling baik\"",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 115,
        "arabic": "أَفَحَسِبۡتُمۡ أَنَّمَا خَلَقۡنَٰكُمۡ عَبَثٗا وَأَنَّكُمۡ إِلَيۡنَا لَا تُرۡجَعُونَ"
      },
      {
        "number": 116,
        "arabic": "فَتَعَٰلَى ٱللَّهُ ٱلۡمَلِكُ ٱلۡحَقُّۖ لَآ إِلَٰهَ إِلَّا هُوَ رَبُّ ٱلۡعَرۡشِ ٱلۡكَرِيمِ"
      },
      {
        "number": 117,
        "arabic": "وَمَن يَدۡعُ مَعَ ٱللَّهِ إِلَٰهًا ءَاخَرَلَابُرۡهَٰنَ لَهُۥ بِهِۦ فَإِنَّمَا حِسَابُهُۥ عِندَ رَبِّهِۦٓۚ إِنَّهُۥلَايُفۡلِحُ ٱلۡكَٰفِرُونَ"
      },
      {
        "number": 118,
        "arabic": "وَقُل رَّبِّ ٱغۡفِرۡ وَٱرۡحَمۡ وَأَنتَ خَيۡرُ ٱلرَّٰحِمِينَ"
      }
    ]
  },
  {
    "id": "kubro-06-ar-rum-17-26",
    "title": "Ar-Rum : 17-26",
    "arabic": "فَسُبۡحَٰنَ ٱللَّهِ حِينَ تُمۡسُونَ وَحِينَ تُصۡبِحُونَ وَلَهُ ٱلۡحَمۡدُ فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ وَعَشِيّٗا وَحِينَ تُظۡهِرُونَ يُخۡرِجُ ٱلۡحَيَّ مِنَ ٱلۡمَيِّتِ وَيُخۡرِجُ ٱلۡمَيِّتَ مِنَ ٱلۡحَيِّ وَيُحۡيِ ٱلۡأَرۡضَ بَعۡدَ مَوۡتِهَاۚ وَكَذَٰلِكَ تُخۡرَجُونَ وَمِنۡءَايَٰتِهِۦٓ أَنۡ خَلَقَكُم مِّن تُرَابٖ ثُمَّ إِذَآ أَنتُم بَشَرٞ تَنتَشِرُونَ وَمِنۡ ءَايَٰتِهِۦٓ أَنۡ خَلَقَ لَكُم مِّنۡ أَنفُسِكُمۡ أَزۡوَٰجٗا لِّتَسۡكُنُوٓاْ إِلَيۡهَا وَجَعَلَ بَيۡنَكُم مَّوَدَّةٗ وَرَحۡمَةًۚ إِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّقَوۡمٖ يَتَفَكَّرُونَ وَمِنۡ ءَايَٰتِهِۦ خَلۡقُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ وَٱخۡتِلَٰفُ أَلۡسِنَتِكُمۡ وَأَلۡوَٰنِكُمۡۚ إِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّلۡعَٰلِمِينَ وَمِنۡ ءَايَٰتِهِۦ مَنَامُكُم بِٱلَّيۡلِ وَٱلنَّهَارِ وَٱبۡتِغَآؤُكُم مِّن فَضۡلِهِۦٓۚإِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّقَوۡمٖ يَسۡمَعُونَ وَمِنۡءَايَٰتِهِۦ يُرِيكُمُ ٱلۡبَرۡقَ خَوۡفٗا وَطَمَعٗا وَيُنَزِّلُ مِنَ ٱلسَّمَآءِمَآءٗ فَيُحۡيِۦبِهِ ٱلۡأَرۡضَ بَعۡدَ مَوۡتِهَآۚ إِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّقَوۡمٖ يَعۡقِلُونَ وَمِنۡ ءَايَٰتِهِۦٓأَن تَقُومَ ٱلسَّمَآءُ وَٱلۡأَرۡضُ بِأَمۡرِهِۦۚ ثُمَّ إِذَا دَعَاكُمۡ دَعۡوَةٗ مِّنَ ٱلۡأَرۡضِ إِذَآ أَنتُمۡ تَخۡرُجُونَ وَلَهُۥ مَن فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِۖ كُلّٞ لَّهُۥ قَٰنِتُونَ",
    "latin": "Fasubhaanallaahi hiina tumsuuna wa hiina tushbihuun. Wa lahul hamdu fis samaawaati wal ardhi wa 'asyiyyaw wa hiina tuzhhiruun. Yukhrijul hayya minal mayyiti wa yukhrijul mayyita minal hayyi wa yuhyil ardha ba'da mautihaa, wa kadzaalika tukhrajuun. Wa min aayaatihii an khalaqakum min turaabin tsumma idzaa antum basyarun tantasyiruun. Wa min aayaatihii an khalaqa lakum min anfusikum azwaajal litaskunuu ilaihaa wa ja'ala bainakum mawaddataw wa rahmah, inna fii dzaalika la aayaatil liqaumiy yatafakkaruun. Wa min aayaatihii khalqus samaawaati wal ardhi wakhtilaafu alsinatikum wa alwaanikum, inna fii dzaalika la aayaatil lil 'aalimiin. Wa min aayaatihii manaamukum bil laili wan nahaari wabtighaa'ukum min fadhlih, inna fii dzaalika la aayaatil liqaumiy yasma'uun. Wa min aayaatihii yuriikumul barqa khaufaw wa thama'aw wa yunazzilu minas samaa'i maa'an fayuhyii bihil ardha ba'da mautihaa, inna fii dzaalika la aayaatil liqaumiy ya'qiluun. Wa min aayaatihii an taquumas samaa'u wal ardhu bi amrih, tsumma idzaa da'aakum da'watam minal ardhi idzaa antum takhrujuun. Wa lahuu man fis samaawaati wal ardh, kullul lahuu qaanituun.",
    "translation": "Maka bertasbihlah kepada Allah di waktu kamu berada di petang hari dan waktu kamu berada di waktu subuh Dan bagi-Nya-lah segala puji di langit dan di bumi dan di waktu kamu berada pada petang hari dan di waktu kamu berada di waktu Zuhur Dia mengeluarkan yang hidup dari yang mati dan mengeluarkan yang mati dari yang hidup dan menghidupkan bumi sesudah matinya. Dan seperti itulah kamu akan dikeluarkan dari kubur Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan kamu dari tanah, kemudian tiba-tiba kamu menjadi manusia yang berkembang biak Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir Dan di antara tanda-tanda kekuasaan-Nya ialah menciptakan langit dan bumi dan berlain-lainan bahasamu dan warna kulitmu. Sesungguhnya pada yang demikan itu benar-benar terdapat tanda-tanda bagi orang-orang yang mengetahui Dan di antara tanda-tanda kekuasaan-Nya ialah tidurmu di waktu malam dan siang hari dan usahamu mencari sebagian dari karunia-Nya. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang mendengarkan Dan di antara tanda-tanda kekuasaan-Nya, Dia memperlihatkan kepadamu kilat untuk menimbulkan ketakutan dan harapan, dan Dia menurunkan hujan dari langit, lalu menghidupkan bumi dengan air itu sesudah matinya. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang mempergunakan akalnya Dan di antara tanda-tanda kekuasaan-Nya ialah berdirinya langit dan bumi dengan iradat-Nya. Kemudian apabila Dia memanggil kamu sekali panggil dari bumi, seketika itu juga kamu keluar dari kubur Dan kepunyaan-Nya-lah siapa saja yang ada di langit dan di bumi. Semuanya hanya kepada-Nya tunduk",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 17,
        "arabic": "فَسُبۡحَٰنَ ٱللَّهِ حِينَ تُمۡسُونَ وَحِينَ تُصۡبِحُونَ"
      },
      {
        "number": 18,
        "arabic": "وَلَهُ ٱلۡحَمۡدُ فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ وَعَشِيّٗا وَحِينَ تُظۡهِرُونَ"
      },
      {
        "number": 19,
        "arabic": "يُخۡرِجُ ٱلۡحَيَّ مِنَ ٱلۡمَيِّتِ وَيُخۡرِجُ ٱلۡمَيِّتَ مِنَ ٱلۡحَيِّ وَيُحۡيِ ٱلۡأَرۡضَ بَعۡدَ مَوۡتِهَاۚ وَكَذَٰلِكَ تُخۡرَجُونَ"
      },
      {
        "number": 20,
        "arabic": "وَمِنۡءَايَٰتِهِۦٓ أَنۡ خَلَقَكُم مِّن تُرَابٖ ثُمَّ إِذَآ أَنتُم بَشَرٞ تَنتَشِرُونَ"
      },
      {
        "number": 21,
        "arabic": "وَمِنۡ ءَايَٰتِهِۦٓ أَنۡ خَلَقَ لَكُم مِّنۡ أَنفُسِكُمۡ أَزۡوَٰجٗا لِّتَسۡكُنُوٓاْ إِلَيۡهَا وَجَعَلَ بَيۡنَكُم مَّوَدَّةٗ وَرَحۡمَةًۚ إِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّقَوۡمٖ يَتَفَكَّرُونَ"
      },
      {
        "number": 22,
        "arabic": "وَمِنۡ ءَايَٰتِهِۦ خَلۡقُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ وَٱخۡتِلَٰفُ أَلۡسِنَتِكُمۡ وَأَلۡوَٰنِكُمۡۚ إِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّلۡعَٰلِمِينَ"
      },
      {
        "number": 23,
        "arabic": "وَمِنۡ ءَايَٰتِهِۦ مَنَامُكُم بِٱلَّيۡلِ وَٱلنَّهَارِ وَٱبۡتِغَآؤُكُم مِّن فَضۡلِهِۦٓۚإِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّقَوۡمٖ يَسۡمَعُونَ"
      },
      {
        "number": 24,
        "arabic": "وَمِنۡءَايَٰتِهِۦ يُرِيكُمُ ٱلۡبَرۡقَ خَوۡفٗا وَطَمَعٗا وَيُنَزِّلُ مِنَ ٱلسَّمَآءِمَآءٗ فَيُحۡيِۦبِهِ ٱلۡأَرۡضَ بَعۡدَ مَوۡتِهَآۚ إِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّقَوۡمٖ يَعۡقِلُونَ"
      },
      {
        "number": 25,
        "arabic": "وَمِنۡ ءَايَٰتِهِۦٓأَن تَقُومَ ٱلسَّمَآءُ وَٱلۡأَرۡضُ بِأَمۡرِهِۦۚ ثُمَّ إِذَا دَعَاكُمۡ دَعۡوَةٗ مِّنَ ٱلۡأَرۡضِ إِذَآ أَنتُمۡ تَخۡرُجُونَ"
      },
      {
        "number": 26,
        "arabic": "وَلَهُۥ مَن فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِۖ كُلّٞ لَّهُۥ قَٰنِتُونَ"
      }
    ]
  },
  {
    "id": "kubro-07-ghafir-1-3",
    "title": "Ghafir : 1-3",
    "arabic": "حمٓ تَنزِيلُ ٱلۡكِتَٰبِ مِنَ ٱللَّهِ ٱلۡعَزِيزِ ٱلۡعَلِيمِ غَافِرِ ٱلذَّنۢبِ وَقَابِلِ ٱلتَّوۡبِ شَدِيدِ ٱلۡعِقَابِ ذِي ٱلطَّوۡلِۖ لَآ إِلَٰهَ إِلَّاهُوَۖ إِلَيۡهِ ٱلۡمَصِيرُ",
    "latin": "Haa Miim. Tanziilul kitaabi minallaahil 'aziizil 'aliim. Ghaafiridz dzanbi wa qaabilit taubi syadiidil 'iqaabi dzith thauli laa ilaaha illaa huwa ilaihil mashiir.",
    "translation": "Haa Miim Diturunkan Kitab ini (Al Quran) dari Allah Yang Maha Perkasa lagi Maha Mengetahui Yang Mengampuni dosa dan Menerima taubat lagi keras hukuman-Nya. Yang mempunyai karunia. Tiada Tuhan (yang berhak disembah) selain Dia. Hanya kepada-Nya-lah kembali (semua makhluk)",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 1,
        "arabic": "حمٓ"
      },
      {
        "number": 2,
        "arabic": "تَنزِيلُ ٱلۡكِتَٰبِ مِنَ ٱللَّهِ ٱلۡعَزِيزِ ٱلۡعَلِيمِ"
      },
      {
        "number": 3,
        "arabic": "غَافِرِ ٱلذَّنۢبِ وَقَابِلِ ٱلتَّوۡبِ شَدِيدِ ٱلۡعِقَابِ ذِي ٱلطَّوۡلِۖ لَآ إِلَٰهَ إِلَّاهُوَۖ إِلَيۡهِ ٱلۡمَصِيرُ"
      }
    ]
  },
  {
    "id": "kubro-08-al-hasyr-22-24",
    "title": "Al-Hasyr : 22-24",
    "arabic": "هُوَ ٱللَّهُ ٱلَّذِي لَآ إِلَٰهَ إِلَّا هُوَۖ عَٰلِمُ ٱلۡغَيۡبِ وَٱلشَّهَٰدَةِۖ هُوَ ٱلرَّحۡمَٰنُ ٱلرَّحِيمُ هُوَ ٱللَّهُ ٱلَّذِي لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡمَلِكُ ٱلۡقُدُّوسُ ٱلسَّلَٰمُ ٱلۡمُؤۡمِنُ ٱلۡمُهَيۡمِنُ ٱلۡعَزِيزُ ٱلۡجَبَّارُ ٱلۡمُتَكَبِّرُۚ سُبۡحَٰنَ ٱللَّهِ عَمَّا يُشۡرِكُونَ هُوَ ٱللَّهُ ٱلۡخَٰلِقُ ٱلۡبَارِئُ ٱلۡمُصَوِّرُۖ لَهُ ٱلۡأَسۡمَآءُ ٱلۡحُسۡنَىٰۚ يُسَبِّحُ لَهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِۖ وَهُوَ ٱلۡعَزِيزُ ٱلۡحَكِيمُ",
    "latin": "Huwallaahul ladzii laa ilaaha illaa huwa 'aalimul ghaibi wasy syahaadah, huwar rahmaanur rahiim. Huwallaahul ladzii laa ilaaha illaa huwal malikul qudduusus salaamul mu'minul muhaiminul 'aziizul jabbaarul mutakabbir, subhaanallaahi 'ammaa yusyrikuun. Huwallaahul khaaliqul baari'ul mushawwiru lahul asmaa'ul husnaa, yusabbihu lahuu maa fis samaawaati wal ardhi wa huwal 'aziizul hakiim.",
    "translation": "Dialah Allah Yang tiada Tuhan selain Dia, Yang Mengetahui yang ghaib dan yang nyata, Dialah Yang Maha Pemurah lagi Maha Penyayang Dialah Allah Yang tiada Tuhan selain Dia, Raja, Yang Maha Suci, Yang Maha Sejahtera, Yang Mengaruniakan Keamanan, Yang Maha Memelihara, Yang Maha Perkasa, Yang Maha Kuasa, Yang Memiliki segala Keagungan, Maha Suci Allah dari apa yang mereka persekutukan Dialah Allah Yang Menciptakan, Yang Mengadakan, Yang Membentuk Rupa, Yang Mempunyai Asmaaul Husna. Bertasbih kepada-Nya apa yang di langit dan bumi. Dan Dialah Yang Maha Perkasa lagi Maha Bijaksana",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 22,
        "arabic": "هُوَ ٱللَّهُ ٱلَّذِي لَآ إِلَٰهَ إِلَّا هُوَۖ عَٰلِمُ ٱلۡغَيۡبِ وَٱلشَّهَٰدَةِۖ هُوَ ٱلرَّحۡمَٰنُ ٱلرَّحِيمُ"
      },
      {
        "number": 23,
        "arabic": "هُوَ ٱللَّهُ ٱلَّذِي لَآ إِلَٰهَ إِلَّا هُوَ ٱلۡمَلِكُ ٱلۡقُدُّوسُ ٱلسَّلَٰمُ ٱلۡمُؤۡمِنُ ٱلۡمُهَيۡمِنُ ٱلۡعَزِيزُ ٱلۡجَبَّارُ ٱلۡمُتَكَبِّرُۚ سُبۡحَٰنَ ٱللَّهِ عَمَّا يُشۡرِكُونَ"
      },
      {
        "number": 24,
        "arabic": "هُوَ ٱللَّهُ ٱلۡخَٰلِقُ ٱلۡبَارِئُ ٱلۡمُصَوِّرُۖ لَهُ ٱلۡأَسۡمَآءُ ٱلۡحُسۡنَىٰۚ يُسَبِّحُ لَهُۥ مَا فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِۖ وَهُوَ ٱلۡعَزِيزُ ٱلۡحَكِيمُ"
      }
    ]
  },
  {
    "id": "kubro-09-az-zalzalah-1-8",
    "title": "Az-Zalzalah : 1-8",
    "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ إِذَا زُلۡزِلَتِ ٱلۡأَرۡضُ زِلۡزَالَهَا وَأَخۡرَجَتِ ٱلۡأَرۡضُ أَثۡقَالَهَا وَقَالَ ٱلۡإِنسَٰنُ مَا لَهَا يَوۡمَئِذٖ تُحَدِّثُ أَخۡبَارَهَا بِأَنَّ رَبَّكَ أَوۡحَىٰ لَهَا يَوۡمَئِذٖ يَصۡدُرُ ٱلنَّاسُ أَشۡتَاتٗا لِّيُرَوۡاْ أَعۡمَٰلَهُمۡ فَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةٍ خَيۡرٗا يَرَهُۥ وَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةٖ شَرّٗا يَرَهُۥ",
    "latin": "Bismillaahir rahmaanir rahiim. Idzaa zulzilatil ardhu zilzaalahaa. Wa akhrajatil ardhu atsqaalahaa. Wa qaalal insaanu maa lahaa. Yauma'idzin tuhadditsu akhbaarahaa. Bi anna rabbaka auhaa lahaa. Yauma'idziy yashdurun naasu asytaatal liyurau a'maalahum. Famay ya'mal mitsqaala dzarratin khairay yarah. Wa may ya'mal mitsqaala dzarratin syarray yarah.",
    "translation": "Apabila bumi digoncangkan dengan goncangan (yang dahsyat) dan bumi telah mengeluarkan beban-beban berat (yang dikandung)nya dan manusia bertanya: \"Mengapa bumi (menjadi begini)?\" Pada hari itu bumi menceritakan beritanya karena sesungguhnya Tuhanmu telah memerintahkan (yang sedemikian itu) kepadanya Pada hari itu manusia ke luar dari kuburnya dalam keadaan bermacam-macam, supaya diperlihatkan kepada mereka (balasan) pekerjaan mereka Barangsiapa yang mengerjakan kebaikan seberat dzarrahpun, niscaya dia akan melihat (balasan)nya Dan barangsiapa yang mengerjakan kejahatan sebesar dzarrahpun, niscaya dia akan melihat (balasan)nya pula",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 1,
        "arabic": "إِذَا زُلۡزِلَتِ ٱلۡأَرۡضُ زِلۡزَالَهَا"
      },
      {
        "number": 2,
        "arabic": "وَأَخۡرَجَتِ ٱلۡأَرۡضُ أَثۡقَالَهَا"
      },
      {
        "number": 3,
        "arabic": "وَقَالَ ٱلۡإِنسَٰنُ مَا لَهَا"
      },
      {
        "number": 4,
        "arabic": "يَوۡمَئِذٖ تُحَدِّثُ أَخۡبَارَهَا"
      },
      {
        "number": 5,
        "arabic": "بِأَنَّ رَبَّكَ أَوۡحَىٰ لَهَا"
      },
      {
        "number": 6,
        "arabic": "يَوۡمَئِذٖ يَصۡدُرُ ٱلنَّاسُ أَشۡتَاتٗا لِّيُرَوۡاْ أَعۡمَٰلَهُمۡ"
      },
      {
        "number": 7,
        "arabic": "فَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةٍ خَيۡرٗا يَرَهُۥ"
      },
      {
        "number": 8,
        "arabic": "وَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةٖ شَرّٗا يَرَهُۥ"
      }
    ]
  },
  {
    "id": "kubro-10-al-kafirun-1-6",
    "title": "Al-Kafirun : 1-6",
    "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ قُلۡ يَٰٓأَيُّهَا ٱلۡكَٰفِرُونَ لَآ أَعۡبُدُ مَا تَعۡبُدُونَ وَلَآ أَنتُمۡ عَٰبِدُونَ مَآ أَعۡبُدُ وَلَآ أَنَا۠ عَابِدٞ مَّا عَبَدتُّمۡ وَلَآ أَنتُمۡ عَٰبِدُونَ مَآ أَعۡبُدُ لَكُمۡ دِينُكُمۡ وَلِيَ دِينِ",
    "latin": "Bismillaahir rahmaanir rahiim. Qul yaa ayyuhal kaafiruun. Laa a'budu maa ta'buduun. Wa laa antum 'aabiduuna maa a'bud. Wa laa ana 'aabidum maa 'abadtum. Wa laa antum 'aabiduuna maa a'bud. Lakum diinukum wa liya diin.",
    "translation": "Katakanlah: \"Hai orang-orang kafir\" Aku tidak akan menyembah apa yang kamu sembah Dan kamu bukan penyembah Tuhan yang aku sembah Dan aku tidak pernah menjadi penyembah apa yang kamu sembah Dan kamu tidak pernah (pula) menjadi penyembah Tuhan yang aku sembah Untukmu agamamu, dan untukkulah, agamaku",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 1,
        "arabic": "قُلۡ يَٰٓأَيُّهَا ٱلۡكَٰفِرُونَ"
      },
      {
        "number": 2,
        "arabic": "لَآ أَعۡبُدُ مَا تَعۡبُدُونَ"
      },
      {
        "number": 3,
        "arabic": "وَلَآ أَنتُمۡ عَٰبِدُونَ مَآ أَعۡبُدُ"
      },
      {
        "number": 4,
        "arabic": "وَلَآ أَنَا۠ عَابِدٞ مَّا عَبَدتُّمۡ"
      },
      {
        "number": 5,
        "arabic": "وَلَآ أَنتُمۡ عَٰبِدُونَ مَآ أَعۡبُدُ"
      },
      {
        "number": 6,
        "arabic": "لَكُمۡ دِينُكُمۡ وَلِيَ دِينِ"
      }
    ]
  },
  {
    "id": "kubro-11-an-nashr-1-3",
    "title": "An-Nashr : 1-3",
    "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ إِذَا جَآءَ نَصۡرُ ٱللَّهِ وَٱلۡفَتۡحُ وَرَأَيۡتَ ٱلنَّاسَ يَدۡخُلُونَ فِي دِينِ ٱللَّهِ أَفۡوَاجٗا فَسَبِّحۡ بِحَمۡدِ رَبِّكَ وَٱسۡتَغۡفِرۡهُۚ إِنَّهُۥكَانَ تَوَّابَۢا",
    "latin": "Bismillaahir rahmaanir rahiim. Idzaa jaa'a nashrullaahi wal fath. Wa ra'aitan naasa yadkhuluuna fii diinillaahi afwaajaa. Fasabbih bihamdi rabbika wastaghfirh, innahuu kaana tawwaabaa.",
    "translation": "Apabila telah datang pertolongan Allah dan kemenangan Dan kamu lihat manusia masuk agama Allah dengan berbondong-bondong Maka bertasbihlah dengan memuji Tuhanmu dan mohonlah ampun kepada-Nya. Sesungguhnya Dia adalah Maha Penerima taubat",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 1,
        "arabic": "إِذَا جَآءَ نَصۡرُ ٱللَّهِ وَٱلۡفَتۡحُ"
      },
      {
        "number": 2,
        "arabic": "وَرَأَيۡتَ ٱلنَّاسَ يَدۡخُلُونَ فِي دِينِ ٱللَّهِ أَفۡوَاجٗا"
      },
      {
        "number": 3,
        "arabic": "فَسَبِّحۡ بِحَمۡدِ رَبِّكَ وَٱسۡتَغۡفِرۡهُۚ إِنَّهُۥكَانَ تَوَّابَۢا"
      }
    ]
  }
];

const ALMATSURAT_WIRID_BASE: DzikirItem[] = [
  {
    "id": "wirid-01-al-ikhlas-1-4",
    "title": "Al-Ikhlas : 1-4",
    "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ قُلۡ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ",
    "latin": "Bismillaahir rahmaanir rahiim. Qul huwallaahu ahad. Allaahush shamad. Lam yalid wa lam yuulad. Wa lam yakul lahuu kufuwan ahad.",
    "translation": "Katakanlah: \"Dialah Allah, Yang Maha Esa\" Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu Dia tiada beranak dan tidak pula diperanakkan Dan tidak ada seorangpun yang setara dengan Dia",
    "source": "Dibaca 3x",
    "targetCount": 3,
    "verses": [
      {
        "number": 1,
        "arabic": "قُلۡ هُوَ ٱللَّهُ أَحَدٌ"
      },
      {
        "number": 2,
        "arabic": "ٱللَّهُ ٱلصَّمَدُ"
      },
      {
        "number": 3,
        "arabic": "لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ"
      },
      {
        "number": 4,
        "arabic": "وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ"
      }
    ]
  },
  {
    "id": "wirid-02-al-falaq-1-5",
    "title": "Al-Falaq : 1-5",
    "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ مِن شَرِّ مَا خَلَقَ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    "latin": "Bismillaahir rahmaanir rahiim. Qul a'uudzu birabbil falaq. Min syarri maa khalaq. Wa min syarri ghaasiqin idzaa waqab. Wa min syarrin naffaatsaati fil 'uqad. Wa min syarri haasidin idzaa hasad.",
    "translation": "Katakanlah: \"Aku berlindung kepada Tuhan Yang Menguasai subuh\" Dari kejahatan makhluk-Nya Dan dari kejahatan malam apabila telah gelap gulita Dan dari kejahatan wanita-wanita tukang sihir yang menghembus pada buhul-buhul Dan dari kejahatan pendengki bila ia dengki",
    "source": "Dibaca 3x",
    "targetCount": 3,
    "verses": [
      {
        "number": 1,
        "arabic": "قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ"
      },
      {
        "number": 2,
        "arabic": "مِن شَرِّ مَا خَلَقَ"
      },
      {
        "number": 3,
        "arabic": "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ"
      },
      {
        "number": 4,
        "arabic": "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ"
      },
      {
        "number": 5,
        "arabic": "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"
      }
    ]
  },
  {
    "id": "wirid-03-an-naas-1-6",
    "title": "An-Naas : 1-6",
    "arabic": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ مَلِكِ ٱلنَّاسِ إِلَٰهِ ٱلنَّاسِ مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ",
    "latin": "Bismillaahir rahmaanir rahiim. Qul a'uudzu birabbin naas. Malikin naas. Ilaahin naas. Min syarril waswaasil khannaas. Alladzii yuwaswisu fii shuduurin naas. Minal jinnati wan naas.",
    "translation": "Katakanlah: \"Aku berlindung kepada Tuhan(yang memelihara dan menguasai) manusia\" Raja manusia Sembahan manusia Dari kejahatan (bisikan) setan yang biasa bersembunyi Yang membisikkan (kejahatan) ke dalam dada manusia Dari (golongan) jin dan manusia",
    "source": "Dibaca 3x",
    "targetCount": 3,
    "verses": [
      {
        "number": 1,
        "arabic": "قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ"
      },
      {
        "number": 2,
        "arabic": "مَلِكِ ٱلنَّاسِ"
      },
      {
        "number": 3,
        "arabic": "إِلَٰهِ ٱلنَّاسِ"
      },
      {
        "number": 4,
        "arabic": "مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ"
      },
      {
        "number": 5,
        "arabic": "ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ"
      },
      {
        "number": 6,
        "arabic": "مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ"
      }
    ]
  },
  {
    "id": "wirid-04-do-a-al-matsurat-1",
    "title": "Do'a Al-Matsurat 1",
    "arabic": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا شَرِيكَ لَهُ، لَا إِلهَ إِلَّا هُوَ وَإِلَيْهِ النُّشُوْرُ",
    "latin": "Ashbahnaa wa ashbahal mulku lillaahi walhamdu lillaahi laa syariika lah, laa ilaaha illaa huwa wa ilaihin nusyuur.",
    "translation": "Kami berpagi hari dan berpagi hari pula kerjaan milik Allah. Segala puji bagi Allah, tiada sekutu bagi-Nya, tiada Tuhan melainkan Dia dan kepada-Nya tempat kembali.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-05-do-a-al-matsurat-2",
    "title": "Do'a Al-Matsurat 2",
    "arabic": "أَصْبَحْنَا عَلَى فِطْرَةِ اْلإِسْلاَمِ وَعَلَى كَلِمَةِ اْلإِخْلاَصِ وَعَلَى دِيْنِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَعَلَى مِلَّةِ أَبِيْنَا إِبْرَاهِيْمَ حَنِيْفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِيْنَ",
    "latin": "Ashbahnaa 'alaa fithratil islaam, wa 'alaa kalimatil ikhlaash, wa 'alaa diini nabiyyinaa Muhammadin shallallaahu 'alaihi wa sallam, wa 'alaa millati abiinaa Ibraahiima haniifam muslimaw wa maa kaana minal musyrikiin.",
    "translation": "Di waktu pagi kami memegang agama Islam, kalimat ikhlas, agama Nabi kita Muhammad shallallahu 'alaihi wa sallam, dan agama ayah kami Ibrahim, yang berdiri di atas jalan yang lurus, muslim dan tidak tergolong orang-orang musyrik.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-06-do-a-al-matsurat-3",
    "title": "Do'a Al-Matsurat 3",
    "arabic": "اللَّهُمَّ إِنِّي أَصْبَحْتُ مِنْكَ فِي نِعْمَةٍ وَعَافِيَةٍ وَسِتْر فَأَتِمَّ عَلَيَّ نِعْمَتَكَ وَعَافِيَتَكَ وَسِتْرَكَ فِي الدُّنْيَا وَالآخِرَة",
    "latin": "Allaahumma innii ashbahtu minka fii ni'matiw wa 'aafiyatiw wa sitrin, fa atimma 'alayya ni'mataka wa 'aafiyataka wa sitraka fid dun-yaa wal aakhirah.",
    "translation": "Ya Allah, sesungguhnya aku berpagi hari dari-Mu dalam kenikmatan, kesehatan dan perlindungan. Maka sempurnakannlah untukku kenikmatan, kesehatan dan perlindungan-Mu itu di dunia dan akhirat.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-07-do-a-al-matsurat-4",
    "title": "Do'a Al-Matsurat 4",
    "arabic": "اللَّهُمَّ مَا أَصْبَحَ بِيْ مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيْكَ لَكَ فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
    "latin": "Allaahumma maa ashbaha bii min ni'matin au bi ahadim min khalqika faminka wahdaka laa syariika lak, falakal hamdu wa lakasy syukr.",
    "translation": "Ya Allah, kenikmatan yang aku atau salah seorang dari makhluk-Mu berpagi hari dengannya adalah dari-Mu semata; tiada sekutu bagi-Mu. Maka bagi-Mu segala puji dan rasa syukur.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-08-do-a-al-matsurat-5",
    "title": "Do'a Al-Matsurat 5",
    "arabic": "يَا رَبِّي لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ الْكَرِيْمِ وَلِعَظِيمِ سُلْطَانِكَ",
    "latin": "Yaa rabbii lakal hamdu kamaa yanbaghii lijalaali wajhikal kariimi wa 'azhiimi sulthaanik.",
    "translation": "Ya Tuhanku, Segala puji bagi-Mu sebagaimana seyogyanya kemuliaan wajah-Mu dan keagungan kekuasaan-Mu.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-09-do-a-al-matsurat-6",
    "title": "Do'a Al-Matsurat 6",
    "arabic": "رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا وَرَسُولًا",
    "latin": "Radhiitu billaahi rabbaa, wa bil islaami diinaa, wa bi Muhammadin nabiyyaw wa rasuulaa.",
    "translation": "Aku ridha Allah sebagai Rabb, Islam sebagai agama, dan Muhammad sebagai Rasul.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-10-do-a-al-matsurat-7",
    "title": "Do'a Al-Matsurat 7",
    "arabic": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ",
    "latin": "Subhaanallaahi wa bihamdihii 'adada khalqih, wa ridhaa nafsih, wa zinata 'arsyih, wa midaada kalimaatih.",
    "translation": "Maha Suci Allah dan Segala Puji bagiNya, sebanyak bilangan makhlukNya, seridha diriNya, setimbangan 'arsy-Nya, dan sebanyak tinta dari kata-kataNya.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-11-do-a-al-matsurat-8",
    "title": "Do'a Al-Matsurat 8",
    "arabic": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    "latin": "Bismillaahil ladzii laa yadhurru ma'asmihii syai'un fil ardhi wa laa fis samaa'i wa huwas samii'ul 'aliim.",
    "translation": "Dengan nama Allah Yang bersama NamaNya sesuatu apa pun tidak akan celaka baik di bumi dan di langit. Dialah Maha Mendengar lagi Maha Mengetahui.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-12-do-a-al-matsurat-9",
    "title": "Do'a Al-Matsurat 9",
    "arabic": "اللَّهُمَّ إِنَّا نَعُوذُ بِكَ مِنْ أَنْ نُشْرِكَ بِكَ شَيْئًا نَعْلَمُهُ وَنَسْتَغْفِرُكَ لِمَا لَا نَعْلَمُه",
    "latin": "Allaahumma innaa na'uudzu bika min an nusyrika bika syai'an na'lamuh, wa nastaghfiruka limaa laa na'lamuh.",
    "translation": "Ya Allah sesungguhnya kami berlindung kepada-Mu dari menyekutukan-Mu dengan sesuatu yang kami ketahui, dan kami memohon ampunan-Mu dari apa-apa yang tidak kami ketahui.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-13-do-a-al-matsurat-10",
    "title": "Do'a Al-Matsurat 10",
    "arabic": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    "latin": "A'uudzu bikalimaatillaahit taammaati min syarri maa khalaq.",
    "translation": "Aku berlindung dengan kalimat Allah yang sempurna dari keburukan apa-apa yang Dia ciptakan.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-14-do-a-al-matsurat-11",
    "title": "Do'a Al-Matsurat 11",
    "arabic": "اَللَّهُمَّ إِنِّي أَعُوْذُ بِكَ مِنَ الهَمِّ وَالْحَزَنِ وَأَعُوْذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ وَأَعُوْذُ بِكَ مِنَ الْجُبْنِ وَالبُخْلِ وَأَعُوْذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ",
    "latin": "Allaahumma innii a'uudzu bika minal hammi wal hazan, wa a'uudzu bika minal 'ajzi wal kasal, wa a'uudzu bika minal jubni wal bukhl, wa a'uudzu bika min ghalabatid daini wa qahrir rijaal.",
    "translation": "Ya Allah, aku berlindung kepada-Mu dari rasa gelisah dan sedih, dari kelemahan dan kemalasan, dari sifat pengecut dan bakhil, dan dari lilitan hutang dan kesewenang-wenangan orang.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-15-do-a-al-matsurat-12",
    "title": "Do'a Al-Matsurat 12",
    "arabic": "اَللَّهُمَّ عَافِنِي فِي بَدَنِي اَللَّهُمَّ عَافِنِي فِي سَمْعِي اَللَّهُمَّ عَافِنِي فِي بَصَرِي",
    "latin": "Allaahumma 'aafinii fii badanii, Allaahumma 'aafinii fii sam'ii, Allaahumma 'aafinii fii basharii.",
    "translation": "Ya Allah berikanlah kesehatan bagi badanku, bagi pendengaranku, bagi penglihatanku.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-16-do-a-al-matsurat-13",
    "title": "Do'a Al-Matsurat 13",
    "arabic": "اَللَّهُمَّ إِنِّي أَعُوْذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِوَأَعُوْذُ بِكَ مِنْ عَذَابِ الْقَبْرِلَا إِلهَ إِلاَّ أَنْتَ",
    "latin": "Allaahumma innii a'uudzu bika minal kufri wal faqr, wa a'uudzu bika min 'adzaabil qabr, laa ilaaha illaa anta.",
    "translation": "Ya Allah sungguh aku berlindung kepada-Mu dari kekufuran dan kefaqiran, Ya Allah sungguh aku berlindung kepada-Mu dari azab kubur, tidak ada Ilah kecuali Engkau.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-17-do-a-al-matsurat-14",
    "title": "Do'a Al-Matsurat 14",
    "arabic": "اَللّهُمَّ أَنْتَ رَبِّي لَا إلهَ إِلاَّ أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوْءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوْءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوْبَ إِلاَّ أَنْتَ",
    "latin": "Allaahumma anta rabbii laa ilaaha illaa anta khalaqtanii wa ana 'abduka wa ana 'alaa 'ahdika wa wa'dika mastatha'tu, a'uudzu bika min syarri maa shana'tu, abuu'u laka bini'matika 'alayya wa abuu'u bidzanbii faghfir lii fa innahuu laa yaghfirudz dzunuuba illaa anta.",
    "translation": "Ya Allah, Engkau Tuhanku, tiada Tuhan kecuali Engkau. Engkau ciptakan aku dan aku adalah hamba-Mu. Aku berada di atas janji-Mu, semampuku. Aku berlindung kepada-Mu dari keburukan perbuatanku. Aku mengakui banyaknya nikmat (yang Engkau anugerahkan) kepadaku dan aku mengakui dosa-dosaku, maka ampunilah aku. Karena sesungguhnya tiada yang mengampuni dosa-dosa melainkan Engkau",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-18-do-a-al-matsurat-15",
    "title": "Do'a Al-Matsurat 15",
    "arabic": "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إلهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ",
    "latin": "Astaghfirullaahal 'azhiimal ladzii laa ilaaha illaa huwal hayyal qayyuuma wa atuubu ilaih.",
    "translation": "Aku memohon ampunan Allah Yang Tiada Tuhan melainkan Dia, Yang Maha Hidup lagi Maha Mengurus (makhluk-Nya) dan kepada-Nya aku bertobat.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-19-do-a-al-matsurat-16",
    "title": "Do'a Al-Matsurat 16",
    "arabic": "اَللّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا صَلَّــيْتَ عَـلَى سَيِّدِنَا إِبْرَاهِيْمَ وَعَلَى آلِ سَيِّدِنَا إِبْـرَاهِيْمَ وبَارِكْ عَـلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا بَارَكْتَ عَـلَى سَيِّدِنَا إِبْرَاهِيْمَ وَعَــلَى آلِ سَيـِّدِنَا إِبْـرَاهِيْمَ فِي الْعَالَمِيْنَ إِنَّكَ حَمِيْدٌ مَجِيْدٌ",
    "latin": "Allaahumma shalli 'alaa sayyidinaa Muhammadiw wa 'alaa aali sayyidinaa Muhammad, kamaa shallaita 'alaa sayyidinaa Ibraahiima wa 'alaa aali sayyidinaa Ibraahiim, wa baarik 'alaa sayyidinaa Muhammadiw wa 'alaa aali sayyidinaa Muhammad, kamaa baarakta 'alaa sayyidinaa Ibraahiima wa 'alaa aali sayyidinaa Ibraahiima fil 'aalamiina innaka hamiidum majiid.",
    "translation": "Ya Allah berikanlah shalawat kepada Nabi Muhammad dan keluarga Nabi Muhammad, sebagaimana telah Engkau berikan kepada Nabi Ibrahim dan keluarga Nabi Ibrahim. Berikanlah barakah kepada Nabi Muhammad dan keluarga Nabi Muhammad, sebagaimana telah Engkau berikan kepada Nabi Ibrahim dan keluarga Nabi Ibrahim. Di alam Engkaulah Yang Maha Terpuji lagi Maha Mulia.",
    "source": "Dibaca 10x",
    "targetCount": 10
  },
  {
    "id": "wirid-20-do-a-al-matsurat-17",
    "title": "Do'a Al-Matsurat 17",
    "arabic": "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ",
    "latin": "Subhaanallaahi walhamdu lillaahi wa laa ilaaha illallaahu wallaahu akbar.",
    "translation": "Maha Suci Allah, segala puji bagi Allah, tiada Tuhan melainkan Allah dan Allah Maha Besar.",
    "source": "Dibaca 100x",
    "targetCount": 100
  },
  {
    "id": "wirid-21-do-a-al-matsurat-18",
    "title": "Do'a Al-Matsurat 18",
    "arabic": "لَا إلهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيْكَ لَهُ ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ",
    "latin": "Laa ilaaha illallaahu wahdahuu laa syariika lah, lahul mulku wa lahul hamdu wa huwa 'alaa kulli syai'in qadiir.",
    "translation": "Tiada Tuhan melainkan Allah semata, yang tiada sekutu bagi-Nya, bagi-Nya kerajaan dan bagi-Nya segala puji, dan Dia berkuasa atas segala sesuatu.",
    "source": "Dibaca 10x",
    "targetCount": 10
  },
  {
    "id": "wirid-22-do-a-al-matsurat-19",
    "title": "Do'a Al-Matsurat 19",
    "arabic": "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ أَشْهَدُ أَنْ لَّا إلهَ إِلَّا أَنْتَ أَسْتَغْفِرُكَ وَأَتُوْبُ إِلَيْكَ",
    "latin": "Subhaanakallaahumma wa bihamdika asyhadu al laa ilaaha illaa anta astaghfiruka wa atuubu ilaik.",
    "translation": "Maha suci Engkau ya Allah, dan segala puji bagi-Mu. Aku bersaksi bahwa tiada Tuhan melainkan Engkau, aku memohon ampunan dan bertaubat kepada-Mu",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-23-do-a-al-matsurat-20",
    "title": "Do'a Al-Matsurat 20",
    "arabic": "اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ عَبْدِكَ وَرَسُوْلِكَ النَّبِيِّ الأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ تَسْلِيْمًا عَدَدَ مَا أَحَاطَ بِهِ عِلْمُكَ وَخَطَّ بِهِ قَلَمُكَ وَأَحْصَاهُ كِتَابُكَ، وَارْضَ اللَّهُمَّ عَنْ سَادَاتِنَا أَبِيْ بَكْرٍ وَعُمَرَ وَعُثْمَانَ وَعَلِيْ، وَعَنِ الصَّحَابَةِ أَجْمَعِيْنَ، وَعَنِ التَّابِعِيْنَ وَتَابِعِيْهِمْ بِإِحْسَانٍ إِلَى يَوْمِ الدِّيْن سُبْحَانَ رَبِّك رَبِّ العِزَّةِ عَمَّا يَصِفُوْنَ، وَسَلَامٌ عَلَى المُرْسَلِيْنَ، وَالحَمْدُ لِلَّهِ رَبِّ العَالَمِيْنَ",
    "latin": "Allaahumma shalli 'alaa sayyidinaa Muhammadin 'abdika wa rasuulikan nabiyyil ummiyyi wa 'alaa aalihii wa shahbihii wa sallim tasliiman 'adada maa ahaatha bihii 'ilmuka wa khaththa bihii qalamuka wa ahshaahu kitaabuk, wardhallaahumma 'an saadaatinaa Abii Bakriw wa 'Umara wa 'Utsmaana wa 'Aliyy, wa 'anish shahaabati ajma'iin, wa 'anit taabi'iina wa taabi'iihim bi ihsaanin ilaa yaumid diin. Subhaana rabbika rabbil 'izzati 'ammaa yashifuun, wa salaamun 'alal mursaliin, walhamdu lillaahi rabbil 'aalamiin.",
    "translation": "Ya Allah berikanlah shalawat kepada Nabi Muhammad; hamba-Mu, Nabi-Mu, dan Rasul-Mu; Nabi yang ummi. Juga kepada keluarga dan para sahabatnya serta berilah keselamatan sebanyak yang terjangkau oleh ilmu-Mu yang tergores oleh pena-Mu, dan yang terangkum oleh kitab-Mu. Ridhailah ya Allah para pemimpin kami, Abu Bakar, Umar, Utsman, dan Ali, semua sahabat, semua tabi'in dan orang-orang yang mengikuti mereka sampai hari pembalasan. Maha suci Tuhanmu; Tuhan kemuliaan, dari apa-apa yang mereka sifatkan. Keselamatan semoga tercurah kepada para utusan dan segala puji bagi Allah, Tuhan semesta alam.",
    "source": "Dibaca 3x",
    "targetCount": 3
  },
  {
    "id": "wirid-24-ali-imran-26-27",
    "title": "Ali Imran : 26-27",
    "arabic": "قُلِ ٱللَّهُمَّ مَٰلِكَ ٱلۡمُلۡكِ تُؤۡتِي ٱلۡمُلۡكَ مَن تَشَآءُ وَتَنزِعُ ٱلۡمُلۡكَ مِمَّن تَشَآءُ وَتُعِزُّ مَن تَشَآءُ وَتُذِلُّ مَن تَشَآءُۖ بِيَدِكَ ٱلۡخَيۡرُۖ إِنَّكَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٞ تُولِجُ ٱلَّيۡلَ فِي ٱلنَّهَارِ وَتُولِجُ ٱلنَّهَارَ فِي ٱلَّيۡلِۖ وَتُخۡرِجُ ٱلۡحَيَّ مِنَ ٱلۡمَيِّتِ وَتُخۡرِجُ ٱلۡمَيِّتَ مِنَ ٱلۡحَيِّۖ وَتَرۡزُقُ مَن تَشَآءُ بِغَيۡرِ حِسَابٖ",
    "latin": "Qulillaahumma maalikal mulki tu'til mulka man tasyaa'u wa tanzi'ul mulka mimman tasyaa'u wa tu'izzu man tasyaa'u wa tudzillu man tasyaa', biyadikal khair, innaka 'alaa kulli syai'in qadiir. Tuulijul laila fin nahaari wa tuulijun nahaara fil laili wa tukhrijul hayya minal mayyiti wa tukhrijul mayyita minal hayyi wa tarzuqu man tasyaa'u bighairi hisaab.",
    "translation": "Katakanlah: \"Wahai Tuhan Yang mempunyai kerajaan, Engkau berikan kerajaan kepada orang yang Engkau kehendaki dan Engkau cabut kerajaan dari orang yang Engkau kehendaki. Engkau muliakan orang yang Engkau kehendaki dan Engkau hinakan orang yang Engkau kehendaki. Di tangan Engkaulah segala kebajikan.Sesungguhnya Engkau Maha Kuasa atas segala sesuatu.\" Engkau masukkan malam ke dalam siang dan Engkau masukkan siang ke dalam malam. Engkau keluarkan yang hidup dari yang mati, dan Engkau keluarkan yang mati dari yang hidup. Dan Engkau beri rezeki siapa yang Engkau kehendaki tanpa hisab (batas)",
    "source": "Dibaca 1x",
    "targetCount": 1,
    "verses": [
      {
        "number": 26,
        "arabic": "قُلِ ٱللَّهُمَّ مَٰلِكَ ٱلۡمُلۡكِ تُؤۡتِي ٱلۡمُلۡكَ مَن تَشَآءُ وَتَنزِعُ ٱلۡمُلۡكَ مِمَّن تَشَآءُ وَتُعِزُّ مَن تَشَآءُ وَتُذِلُّ مَن تَشَآءُۖ بِيَدِكَ ٱلۡخَيۡرُۖ إِنَّكَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٞ"
      },
      {
        "number": 27,
        "arabic": "تُولِجُ ٱلَّيۡلَ فِي ٱلنَّهَارِ وَتُولِجُ ٱلنَّهَارَ فِي ٱلَّيۡلِۖ وَتُخۡرِجُ ٱلۡحَيَّ مِنَ ٱلۡمَيِّتِ وَتُخۡرِجُ ٱلۡمَيِّتَ مِنَ ٱلۡحَيِّۖ وَتَرۡزُقُ مَن تَشَآءُ بِغَيۡرِ حِسَابٖ"
      }
    ]
  },
  {
    "id": "wirid-25-do-a-pengantar-robithoh",
    "title": "Do'a Pengantar Robithoh",
    "arabic": "اَللَّهُمَّ إِنَّ هَذَا إِقْبَالُ نَهَارِكَ وَإِدْبَارُ لَيْلِكَ وَأَصْوَاتُ دُعَاتِكَ فَاغْفِرْلِي",
    "latin": "Allaahumma inna haadzaa iqbaalu nahaarika wa idbaaru lailika wa ashwaatu du'aatika faghfir lii.",
    "translation": "Ya Allah, sesungguhnya ini adalah siang-Mu yang telah menjelang dan malam-Mu yang tengah berlalu serta suara-suara penyeru-Mu, maka ampunilah aku.",
    "source": "Dibaca 1x",
    "targetCount": 1
  },
  {
    "id": "wirid-26-do-a-robithoh",
    "title": "Do'a Robithoh",
    "arabic": "اَللّهُمَّ إِنَّكَ تَعْلَمُ أَنَّ هَذِهِ الْقُلُوْبَ، قَدِ اجْتَمَعَتْ عَلَى مَحَبَّتِكَ وَالْتَقَتْ عَلَى طَاعَتِكَ، وَتَوَحَّدَتْ عَلَى دَعْوَتِكَ وَتَعَاهَدَتْ عَلَى نُصْرَةِ شَرِيْعَتِكَ فَوَثِّقِ اللَّهُمَّ رَابِطَتَهَا، وَأَدِمْ وُدَّهَا، وَاهْدِهَا سُبُلَهَا وَامْلَأْهَا بِنُوْرِكَ الَّذِيْ لَا يَخْبُوْا وَاشْرَحْ صُدُوْرَهَا بِفَيْضِ الْإِيْمَانِ بِكَ، وَجَمِيْلِ التَّوَكُّلِ عَلَيْكَ وَاَحْيِهَا بِمَعْرِفَتِكَ، وَأَمِتْهَا عَلَى الشَّهَادَةِ فِي سَبِيْلِكَ إِنَّكَ نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيْرِ. اَللَّهُمَّ أَمِيْنَ. وَصَلِّ اللَّهُمَّ عَلَى سَيِّدَنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمَ.",
    "latin": "Allaahumma innaka ta'lamu anna haadzihil quluuba qadijtama'at 'alaa mahabbatika waltaqat 'alaa thaa'atika wa tawahhadat 'alaa da'watika wa ta'aahadat 'alaa nushrati syarii'atik, fawatstsiqillaahumma raabithatahaa wa adim wuddahaa wahdihaa subulahaa wamla'haa binuurikal ladzii laa yakhbuu, wasyrah shuduurahaa bifaidhil iimaani bika wa jamiilit tawakkuli 'alaika wa ahyihaa bima'rifatika wa amithaa 'alasy syahaadati fii sabiilik, innaka ni'mal maulaa wa ni'man nashiir. Allaahumma aamiin. Wa shallillaahumma 'alaa sayyidinaa Muhammadiw wa 'alaa aalihii wa shahbihii wa sallim.",
    "translation": "Ya Allah, sesungguhnya Engkau Maha Mengetahui bahawa hati-hati ini, telah berhimpun di atas dasar kecintaan terhadapmu, bertemu di atas ketaatan kepada-Mu dan bersatu bagi memikul beban dakwah-Mu, hati-hati ini telah mengikat persetiaan untuk menolong meninggikan syariat-Mu. Oleh itu, Ya Allah, Engkau perkukuhkan ikatannya dan Engkau kekalkan kemesraan hati-hati ini, tunjukilah hati-hati ini akan jalan yang sebenar, serta penuhkanlah (piala) hati-hati ini dengan cahaya Rabbani-Mu yang tidak kunjung redup, lapangkanlah hati-hati dengan limpahan keimanan serta keindahan tawakkal kepada-Mu, hidup suburkanlah hati-hati ini dengan makrifat (pengenalan yang sebenarnya) tentang-Mu. (Jika Engkau takdirkan kami mati) maka matikanlah hati-hati ini sebagai para syuhada dalam perjuangan agama-Mu. Sesungguhnya Engkau sebaik-baik pelindung dan sebaik-baik penolong. Ya Allah perkenankanlah doa kami. Dan semoga shalawat serta salam selalu tercurah kepada Nabi Muhammad, keluarganya dan kepada semua sahabatnya.",
    "source": "Dibaca 1x",
    "targetCount": 1
  }
];

const ALMATSURAT_PAGI_OVERRIDES: Record<string, TimeOverride> = {
  "wirid-04-do-a-al-matsurat-1": {
    "arabic": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا شَرِيكَ لَهُ، لَا إِلهَ إِلَّا هُوَ وَإِلَيْهِ النُّشُوْرُ",
    "latin": "Ashbahnaa wa ashbahal mulku lillaahi walhamdu lillaahi laa syariika lah, laa ilaaha illaa huwa wa ilaihin nusyuur.",
    "translation": "Kami berpagi hari dan berpagi hari pula kerjaan milik Allah. Segala puji bagi Allah, tiada sekutu bagi-Nya, tiada Tuhan melainkan Dia dan kepada-Nya tempat kembali."
  },
  "wirid-05-do-a-al-matsurat-2": {
    "arabic": "أَصْبَحْنَا عَلَى فِطْرَةِ اْلإِسْلاَمِ وَعَلَى كَلِمَةِ اْلإِخْلاَصِ وَعَلَى دِيْنِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَعَلَى مِلَّةِ أَبِيْنَا إِبْرَاهِيْمَ حَنِيْفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِيْنَ",
    "latin": "Ashbahnaa 'alaa fithratil islaam, wa 'alaa kalimatil ikhlaash, wa 'alaa diini nabiyyinaa Muhammadin shallallaahu 'alaihi wa sallam, wa 'alaa millati abiinaa Ibraahiima haniifam muslimaw wa maa kaana minal musyrikiin.",
    "translation": "Di waktu pagi kami memegang agama Islam, kalimat ikhlas, agama Nabi kita Muhammad shallallahu 'alaihi wa sallam, dan agama ayah kami Ibrahim, yang berdiri di atas jalan yang lurus, muslim dan tidak tergolong orang-orang musyrik."
  },
  "wirid-06-do-a-al-matsurat-3": {
    "arabic": "اللَّهُمَّ إِنِّي أَصْبَحْتُ مِنْكَ فِي نِعْمَةٍ وَعَافِيَةٍ وَسِتْر فَأَتِمَّ عَلَيَّ نِعْمَتَكَ وَعَافِيَتَكَ وَسِتْرَكَ فِي الدُّنْيَا وَالآخِرَة",
    "latin": "Allaahumma innii ashbahtu minka fii ni'matiw wa 'aafiyatiw wa sitrin, fa atimma 'alayya ni'mataka wa 'aafiyataka wa sitraka fid dun-yaa wal aakhirah.",
    "translation": "Ya Allah, sesungguhnya aku berpagi hari dari-Mu dalam kenikmatan, kesehatan dan perlindungan. Maka sempurnakannlah untukku kenikmatan, kesehatan dan perlindungan-Mu itu di dunia dan akhirat."
  },
  "wirid-07-do-a-al-matsurat-4": {
    "arabic": "اللَّهُمَّ مَا أَصْبَحَ بِيْ مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيْكَ لَكَ فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
    "latin": "Allaahumma maa ashbaha bii min ni'matin au bi ahadim min khalqika faminka wahdaka laa syariika lak, falakal hamdu wa lakasy syukr.",
    "translation": "Ya Allah, kenikmatan yang aku atau salah seorang dari makhluk-Mu berpagi hari dengannya adalah dari-Mu semata; tiada sekutu bagi-Mu. Maka bagi-Mu segala puji dan rasa syukur."
  },
  "wirid-25-do-a-pengantar-robithoh": {
    "arabic": "اَللَّهُمَّ إِنَّ هَذَا إِقْبَالُ نَهَارِكَ وَإِدْبَارُ لَيْلِكَ وَأَصْوَاتُ دُعَاتِكَ فَاغْفِرْلِي",
    "latin": "Allaahumma inna haadzaa iqbaalu nahaarika wa idbaaru lailika wa ashwaatu du'aatika faghfir lii.",
    "translation": "Ya Allah, sesungguhnya ini adalah siang-Mu yang telah menjelang dan malam-Mu yang tengah berlalu serta suara-suara penyeru-Mu, maka ampunilah aku."
  }
};

const ALMATSURAT_PETANG_OVERRIDES: Record<string, TimeOverride> = {
  "wirid-04-do-a-al-matsurat-1": {
    "arabic": "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ لَا شَرِيكَ لَهُ، لَا إِلهَ إِلَّا هُوَ وَإِلَيْهِ الْمَصِيْرُ",
    "latin": "Amsainaa wa amsal mulku lillaahi walhamdu lillaahi laa syariika lah, laa ilaaha illaa huwa wa ilaihil mashiir.",
    "translation": "Kami bersore hari dan bersore hari pula kerjaan milik Allah. Segala puji bagi Allah, tiada sekutu bagi-Nya, tiada Tuhan melainkan Dia dan kepada-Nya tempat kembali."
  },
  "wirid-05-do-a-al-matsurat-2": {
    "arabic": "أَمْسَيْنَا عَلَى فِطْرَةِ اْلإِسْلاَمِ وَعَلَى كَلِمَةِ اْلإِخْلاَصِ وَعَلَى دِيْنِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَعَلَى مِلَّةِ أَبِيْنَا إِبْرَاهِيْمَ حَنِيْفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِيْنَ",
    "latin": "Amsainaa 'alaa fithratil islaam, wa 'alaa kalimatil ikhlaash, wa 'alaa diini nabiyyinaa Muhammadin shallallaahu 'alaihi wa sallam, wa 'alaa millati abiinaa Ibraahiima haniifam muslimaw wa maa kaana minal musyrikiin.",
    "translation": "Di waktu sore kami memegang agama Islam, kalimat ikhlas, agama Nabi kita Muhammad shallallahu 'alaihi wa sallam, dan agama ayah kami Ibrahim, yang berdiri di atas jalan yang lurus, muslim dan tidak tergolong orang-orang musyrik."
  },
  "wirid-06-do-a-al-matsurat-3": {
    "arabic": "اللَّهُمَّ إِنِّي أَمْسَيْتُ مِنْكَ فِي نِعْمَةٍ وَعَافِيَةٍ وَسِتْر فَأَتِمَّ عَلَيَّ نِعْمَتَكَ وَعَافِيَتَكَ وَسِتْرَكَ فِي الدُّنْيَا وَالآخِرَة",
    "latin": "Allaahumma innii amsaitu minka fii ni'matiw wa 'aafiyatiw wa sitrin, fa atimma 'alayya ni'mataka wa 'aafiyataka wa sitraka fid dun-yaa wal aakhirah.",
    "translation": "Ya Allah, sesungguhnya aku bersore hari dari-Mu dalam kenikmatan, kesehatan dan perlindungan. Maka sempurnakannlah untukku kenikmatan, kesehatan dan perlindungan-Mu itu di dunia dan akhirat."
  },
  "wirid-07-do-a-al-matsurat-4": {
    "arabic": "اللَّهُمَّ مَا أَمْسَى بِيْ مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيْكَ لَكَ فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
    "latin": "Allaahumma maa amsaa bii min ni'matin au bi ahadim min khalqika faminka wahdaka laa syariika lak, falakal hamdu wa lakasy syukr.",
    "translation": "Ya Allah, kenikmatan yang aku atau salah seorang dari makhluk-Mu bersore hari dengannya adalah dari-Mu semata; tiada sekutu bagi-Mu. Maka bagi-Mu segala puji dan rasa syukur."
  },
  "wirid-25-do-a-pengantar-robithoh": {
    "arabic": "اَللَّهُمَّ إِنَّ هَذَا إِقْبَالُ لَيْلِكَ وَإِدْبَارُ نَهَارِكَ وَأَصْوَاتُ دُعَاتِكَ فَاغْفِرْلِي",
    "latin": "Allaahumma inna haadzaa iqbaalu lailika wa idbaaru nahaarika wa ashwaatu du'aatika faghfir lii.",
    "translation": "Ya Allah, sesungguhnya ini adalah malam-Mu yang telah menjelang dan siang-Mu yang tengah berlalu serta suara-suara penyeru-Mu, maka ampunilah aku."
  }
};

export function getAlmatsuratList(
  variant: AlmatsuratVariant,
  time: AlmatsuratTime,
): DzikirItem[] {
  const overrides =
    time === 'pagi' ? ALMATSURAT_PAGI_OVERRIDES : ALMATSURAT_PETANG_OVERRIDES;

  const baseItems =
    variant === 'kubro'
      ? [...ALMATSURAT_OPENING, ...ALMATSURAT_KUBRO_VERSES, ...ALMATSURAT_WIRID_BASE]
      : [...ALMATSURAT_OPENING, ...ALMATSURAT_WIRID_BASE];

  return baseItems.map((item) => {
    const override = overrides[item.id];
    return {
      ...item,
      ...(override ?? {}),
      id: `${variant}-${time}-${item.id}`,
    };
  });
}

export const DOA_HARIAN: DoaItem[] = [
  {
    id: 'doa-kelapangan-hati',
    title: 'Doa Kelapangan Hati & Kemudahan Urusan',
    category: 'Doa Al-Qur\'an',
    arabic:
      'رَبِّ اشْرَحْ لِيْ صَدْرِيْ ۙ وَيَسِّرْ لِيْٓ اَمْرِيْ ۙ وَاحْلُلْ عُقْدَةً مِّنْ لِّسَانِيْ ۙ يَفْقَهُوْا قَوْلِيْ',
    latin:
      'Rabbisyraḥ lī ṣadrī, wa yassir lī amrī, waḥlul \'uqdatam mil-lisānī, yafqahū qaulī.',
    translation:
      'Ya Tuhanku, lapangkanlah dadaku, mudahkanlah untukku urusanku, dan lepaskanlah kekakuan dari lidahku agar mereka mengerti perkataanku.',
    source: 'QS. Thaha: 25-28',
  },
  {
    id: 'doa-rahmat-kahfi',
    title: 'Doa Memohon Rahmat & Petunjuk',
    category: 'Doa Al-Qur\'an',
    arabic: 'رَبَّنَآ اٰتِنَا مِنْ لَّدُنْكَ رَحْمَةً وَّهَيِّئْ لَنَا مِنْ اَمْرِنَا رَشَدًا',
    latin: 'Rabbanā ātinā mil-ladunka raḥmataw wa hayyi\' lanā min amrinā rasyadā.',
    translation:
      'Ya Tuhan kami, berikanlah rahmat kepada kami dari sisi-Mu dan sempurnakanlah petunjuk yang lurus bagi kami dalam urusan kami.',
    source: 'QS. Al-Kahfi: 10',
  },
  {
    id: 'doa-kebaikan-dunia-akhirat',
    title: 'Doa Sapu Jagat (Kebaikan Dunia Akhirat)',
    category: 'Doa Al-Qur\'an',
    arabic: 'رَبَّنَآ اٰتِنَا فِى الدُّنْيَا حَسَنَةً وَّفِى الْاٰخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ',
    latin:
      'Rabbanā ātinā fid-dunyā ḥasanataw wa fil-ākhirati ḥasanataw wa qinā \'ażāban-nār.',
    translation:
      'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.',
    source: 'QS. Al-Baqarah: 201',
  },
  {
    id: 'doa-gelisah-sedih',
    title: 'Doa Saat Gelisah, Sedih & Tertekan',
    category: 'Doa Ketenangan & Perlindungan',
    arabic:
      'اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    latin:
      'Allāhumma innī a\'ūżu bika minal-hammi wal-ḥazan, wal-\'ajzi wal-kasal, wal-bukhli wal-jubn, wa ḍala\'id-daini wa galabatir-rijāl.',
    translation:
      'Ya Allah, aku berlindung kepada-Mu dari rasa gelisah dan sedih, dari kelemahan dan kemalasan, dari sifat kikir dan pengecut, serta dari lilitan utang dan penindasan orang lain.',
    source: 'HR. Bukhari',
  },
  {
    id: 'doa-keteguhan-hati',
    title: 'Doa Memohon Keteguhan Hati',
    category: 'Doa Ketenangan & Perlindungan',
    arabic: 'يَا مُقَلِّبَ الْقُلُوْبِ ثَبِّتْ قَلْبِيْ عَلَى دِيْنِكَ',
    latin: 'Yā muqallibal-qulūb, ṡabbit qalbī \'alā dīnik.',
    translation:
      'Wahai Dzat yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu.',
    source: 'HR. Tirmidzi',
  },
  {
    id: 'doa-orang-tua',
    title: 'Doa untuk Kedua Orang Tua',
    category: 'Doa Sehari-hari',
    arabic: 'رَبِّ اغْفِرْ لِيْ وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرًا',
    latin: 'Rabbighfir lī wa liwālidayya warḥamhumā kamā rabbayānī ṣagīrā.',
    translation:
      'Ya Tuhanku, ampunilah dosaku dan dosa kedua orang tuaku, serta sayangilah keduanya sebagaimana mereka mendidikku di waktu kecil.',
    source: 'Doa Harian Muslim',
  },
  {
    id: 'doa-keluar-rumah',
    title: 'Doa Keluar Rumah',
    category: 'Doa Sehari-hari',
    arabic:
      'بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ',
    latin: 'Bismillāhi tawakkaltu \'alallāh, lā ḥaula wa lā quwwata illā billāh.',
    translation:
      'Dengan nama Allah, aku bertawakal kepada Allah. Tidak ada daya dan kekuatan kecuali dengan pertolongan Allah.',
    source: 'HR. Abu Dawud & Tirmidzi',
  },
  {
    id: 'doa-ilmu-bermanfaat',
    title: 'Doa Memohon Ilmu, Rezeki & Amal',
    category: 'Doa Sehari-hari',
    arabic:
      'اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    latin:
      'Allāhumma innī as\'aluka \'ilman nāfi\'ā, wa rizqan ṭayyibā, wa \'amalan mutaqabbalā.',
    translation:
      'Ya Allah, aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik (halal), serta amal yang diterima.',
    source: 'HR. Ibnu Majah',
  },
];
