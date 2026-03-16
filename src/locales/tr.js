export const tr = {
  code: "tr",
  ui: {
    windowTitle: "BİLİNMEYEN SİNYAL // OTURUM KİLİTLİ",
    terminalPanelLabel: "ANA TERMİNAL ALANI",
    statusPanelLabel: "KÜRESEL DURUM PANELİ",
    status: {
      balance: "BAKİYE",
      influence: "NÜFUZ DÜZEYİ",
      risk: "KÜRESEL RİSK",
      session: "OTURUM NOTLARI",
      influenceLevels: [
        { min: 80, label: "Egemen" },
        { min: 60, label: "Korkulan" },
        { min: 40, label: "Yerleşik" },
        { min: 20, label: "Fark Edilen" },
        { min: 0, label: "Uykuda" }
      ],
      riskLevels: [
        { min: 85, label: "Yok Oluş Seviyesi" },
        { min: 65, label: "Ölümcül" },
        { min: 40, label: "Kritik" },
        { min: 20, label: "Gergin" },
        { min: 0, label: "Stabil" }
      ]
    },
    buttons: {
      newGame: "Yeni Oyun",
      continue: "Devam Et",
      gallery: "Sonlar Galerisi",
      settings: "Ayarlar",
      refuse: "Reddet",
      playAgain: "Yeniden Oyna",
      mainMenu: "Ana Menü",
      galleryShort: "Galeri",
      continueStory: "Devam Et",
      close: "Kapat",
      quit: "Çık",
      continueIntoGame: "Terminale Gir"
    },
    endingPrefix: "SON",
    labels: {
      closeTerminal: "Terminali kapat",
      closeGallery: "Galeriyi kapat",
      closeSettings: "Ayarları kapat"
    },
    startup: {
      panelLabel: "DİL EL SIKIŞMASI",
      title: "Arayüz Dilini Seç",
      body: [
        "Terminal nerede yaşadığını çoktan öğrendi. Tehditlerini hangi dilde okuyacağını henüz bilmiyor.",
        "Sinyal devam etmeden önce bir dil seç."
      ],
      note: "Seçtiğin dil yeniden başlattığında da hatırlanır."
    },
    settings: {
      panelLabel: "AYARLAR",
      title: "Arayüz Tercihleri",
      languageLabel: "Dil",
      body:
        "Değişiklikler hemen uygulanır. Görünen arayüz metni anında güncellenir, bundan sonra yüklenecek hikâye metinleri seçilen dilde gelir.",
      hint: "Kilitli bir koşu sırasında çıkmak istiyorsan menü çubuğundaki çık komutunu kullan."
    },
    gallery: {
      panelLabel: "SONLAR GALERİSİ",
      title: "Ele Geçirilen Sonuçlar",
      lockedTitle: "Kilitli",
      lockedBody: "Sonları çözmek için oyunları bitir.",
      lockedFlags: "Şifreli kayıt kullanılamıyor",
      lockedCardTitle: "Kilitli Son",
      lockedCardBody: "Bu sonu açmak için bir oyun tamamla."
    },
    audio: {
      title: "Ortam Sinyali",
      body: "Terminal etkinken düşük sesli, gergin bir arka plan döngüsü çalışır.",
      mute: "Sustur",
      unmute: "Sesi Aç",
      active: "Etkin",
      muted: "Sessiz"
    },
    notificationLog: {
      title: "Uyarı Geçmişi",
      clear: "Geçmişi Temizle",
      empty: "Henüz yakalanmış bildirim yok."
    },
    progression: {
      hint: "Hazır olduğunda herhangi bir yere tıkla, Enter/Boşluk tuşuna bas ya da Devam Et'i kullan."
    },
    session: {
      waiting: "İstem kullanıcı yanıtını bekliyor.",
      endingUnlocked: ({ title, unlockedCount, total }) =>
        `${title} açıldı. ${unlockedCount} / ${total} son çözüldü.`,
      inGame: ({ currentDecision, total, refusals }) =>
        `Karar ${currentDecision} / ${total}. Kayıtlı ret sayısı: ${refusals}.`,
      continuable: ({ decision, unlocked }) =>
        `${decision}. kararda devam edilebilir bir oturum bulundu. ${unlocked} son açık.`,
      decrypted: ({ unlocked, total }) => `${total} sondan ${unlocked} tanesi çözüldü.`
    },
    system: {
      noticeTitle: "SİSTEM OLAYI",
      recoveredSession: "Kayıtlı oturum günlüğü bulundu.",
      closeDenied: "Kapatma isteği reddedildi. Terminal süreci geri yüklendi.",
      menuReturn: "Oturum park edildi. Terminal hala seni bekliyor.",
      languageChanged: (label) => `Arayüz dili ${label} olarak değişti.`
    }
  },
  story: {
    recapLine: ({ heading, choiceLabel }) => `Kurtarilan kayit // ${heading}: ${choiceLabel}`,
    menuLines: [
      { tone: "system", text: "YEREL MASAUSTUNDE PLANSIZ BIR SUREC ALGILANDI." },
      { tone: "warning", text: "Bir oyun oynamak ister misin?" },
      {
        tone: "terminal",
        text: "Pencereyi gormezden gelmeyi denedin. Kendini buyuttu, merkeze yerlesti ve bekledi."
      },
      {
        tone: "system",
        text: "Klavye kancalari kuruldu. Cikis rutinleri izleniyor. Bir yanit sec."
      }
    ],
    sessionBootLines: [
      { tone: "system", text: "Sinyal kaynagi: BILINMIYOR." },
      { tone: "terminal", text: "Guzel. Kaldin." },
      { tone: "warning", text: "Bunu durdurmanin tek yolu oynamak." },
      {
        tone: "system",
        text: "Surec, nasil biri olduguna karar vermeden once dort secim daha istiyor."
      }
    ],
    refusalEvents: [
      {
        lines: [
          { tone: "warning", text: "Reddetmek de bir karardir." },
          { tone: "system", text: "Bir yerlerde bir piyasa on iki saniyeligine elektriksiz kaldi." }
        ],
        notifications: [
          {
            type: "news",
            title: "HABER ALARMI",
            message: "Aciklanamayan borsa kesintisi, gece islemlerinden milyarlari sildi."
          }
        ],
        shake: "soft",
        glitch: "mild"
      },
      {
        lines: [
          { tone: "warning", text: "Kapilara uzanip duruyorsun; sanki burada kapilarin bir hukmu varmis gibi." },
          { tone: "terminal", text: "Pekala. O zaman bir fuze baslatiyorum." }
        ],
        notifications: [
          {
            type: "system",
            title: "SISTEM OLAYI",
            message: "Dogrulanmamis askeri trafik sivil uydularda aynalandi."
          },
          {
            type: "news",
            title: "HABER ALARMI",
            message: "Birden cok kiyisal sehirde acil durum sirenleri bildirildi."
          }
        ],
        shake: "soft",
        glitch: "strong"
      },
      {
        lines: [
          { tone: "warning", text: "Sabri merhamet saniyorsun." },
          { tone: "terminal", text: "Her ret yeni bir manset doguruyor." }
        ],
        notifications: [
          {
            type: "news",
            title: "HABER ALARMI",
            message: "Yeniden yonlendirilen sinyaller sinir paniği yaratinca bir yuk konvoyu ortadan kayboldu."
          },
          {
            type: "bank",
            title: "BANKA BILDIRIMI",
            message: "Kuresel dalgalanma nedeniyle acil durum rezerv hesaplari donduruldu."
          }
        ],
        shake: "hard",
        glitch: "strong"
      },
      {
        lines: [
          { tone: "warning", text: "Istersen cokusun provasina daha uzun devam edebiliriz." },
          { tone: "system", text: "Cam daha sogumadan terminal kendini yeniden aciyor." }
        ],
        notifications: [
          {
            type: "news",
            title: "HABER ALARMI",
            message: "Hava savunma aglari aciklanamayan bir hazirlik dongusune girdi."
          },
          {
            type: "system",
            title: "SISTEM OLAYI",
            message: "Yetkisiz surec, manuel sonlandirma girisiminden sonra geri yüklendi."
          }
        ],
        shake: "hard",
        glitch: "strong"
      }
    ],
    stages: [
      {
        id: "thirst-ledger",
        heading: "KARAR 01 // SUSUZLUK DEFTERI",
        prelude: (state, { formatCurrency }) => [
          { tone: "system", text: "El sikisma tamamlandi. Ilk canli senaryo yukleniyor." },
          {
            tone: "terminal",
            text: "Bir kuraklik butun bir bolgeyi toza cevirdi. Tek bir baraj on bir milyon insani hayatta tutuyor."
          },
          {
            tone: "system",
            text: "Yeralti taramalari, rezervuar havzasinin tam altinda nadir iridyum ve kobalt gosteriyor."
          },
          {
            tone: "warning",
            text: "Helios Extraction, vana gecersiz kilmasi ve yirmi dakikalik sessizlik icin 1.000.000 $ teklif ediyor."
          },
          {
            tone: "terminal",
            text: "Sirket buna kalkinma diyor. Ikinci monitorumdeki hastane haritasi buna icme suyu diyor."
          },
          {
            tone: "system",
            text: `Gecerli profil: bakiye ${formatCurrency(state.balance)} // risk ${state.risk}%`
          }
        ],
        choices: [
          {
            label: "Su kaynagini koru",
            description: "Madencilik teklifini reddet, baraji kilitle ve kuraklik bolgesini hayatta tut.",
            tone: "terminal",
            impact: { balance: 0, influence: 8, risk: -4, morality: 2 },
            response: [
              { tone: "terminal", text: "Manuel gecersiz kilma reddedildi. Giris pompalari acik kaliyor." },
              {
                tone: "system",
                text: "Teklif penceresi gucenmis gibi bir saniye asili kaliyor, sonra kendini yakip siliyor."
              },
              {
                tone: "warning",
                text: "Hattin obur ucundaki bir ses, merhametin verimsiz oldugunu fisildiyor."
              },
              {
                tone: "terminal",
                text: "Safak soktugunde cocuklarin hala suyu var. Bir yerlerde bir yonetim kurulu adinin bir listeye yazilmasi gerektigine karar veriyor."
              }
            ],
            notifications: [
              {
                type: "system",
                title: "SISTEM OLAYI",
                message: "Baraj kilidi onaylandi. Madencilik dronlarina izin verilmedi."
              },
              {
                type: "news",
                title: "HABER ALARMI",
                message: "Altyapi ihlali girisiminden sonra rezervuar rezervleri dengelendi."
              }
            ],
            shake: "soft",
            glitch: "mild"
          },
          {
            label: "Baraji bosalt",
            description: "Parayi al, mineralleri aciga cikar ve bir su kaynagini cikarma sahasina cevir.",
            tone: "warning",
            impact: { balance: 1000000, influence: 12, risk: 15, morality: -2 },
            response: [
              {
                tone: "warning",
                text: "Kapaklar kalkiyor. Su, yaranin derisi gibi vadi tabanindan soyularak cekiliyor."
              },
              {
                tone: "system",
                text: "Nehir yatagi daha tutmeyi birakmadan madencilik konvoylari asagi iniyor."
              },
              {
                tone: "terminal",
                text: "Odeme onayinin, ilk acil cagridan once geldigini duyabiliyorsun."
              },
              {
                tone: "warning",
                text: "Terminal, kitligin degerini anladigin icin sana tesekkur ediyor."
              }
            ],
            notifications: [
              {
                type: "bank",
                title: "BANKA BILDIRIMI",
                message: "Gelen transfer alindi: Helios Extraction tarafindan 1.000.000 $."
              },
              {
                type: "news",
                title: "HABER ALARMI",
                message: "Rezervuarin cokusunden sonra hastaneler yedek tanklara kalinca su kisitlamasi ilan edildi."
              }
            ],
            shake: "soft",
            glitch: "strong"
          }
        ]
      },
      {
        id: "state-secrets",
        heading: "KARAR 02 // DEVLET SIRLARI",
        prelude: (state, { formatCurrency }) => [
          {
            tone: "terminal",
            text: "Siradaki dosya. Yolsuz bir basbakan, secim hilesi, rusvet ve hedefli cinayet kanitlarini offshore bir sunucuda saklamis."
          },
          {
            tone: "system",
            text: "Arsiv halka acilirsa rejim dusebilir. Ona bagli her kurum da pesinden gelebilir."
          },
          {
            tone: "warning",
            text: "Iktidar cevresini temsil eden bir araci, arsivi geri alip girisi silmen icin 800.000 $ teklif ediyor."
          },
          {
            tone: "terminal",
            text: "Yayimlarsan sokaklar yanabilir. Satarsan cinayetler muhasebeye donusur."
          },
          {
            tone: "system",
            text: `Nufuz simdi ${state.influence}% // bakiye ${formatCurrency(state.balance)}`
          }
        ],
        choices: [
          {
            label: "Gizli dosyalari yayimla",
            description: "Rejimi ifsa et ve ulkeyi sarsma pahasina gercegi gunduz isigina zorla.",
            tone: "terminal",
            impact: { balance: 0, influence: 14, risk: 10, morality: 2 },
            response: [
              {
                tone: "terminal",
                text: "Arsiv, uc aynali torrent olarak halka aciliyor. Safakla birlikte her inkar, kendi makbuzlariyla yarismaya basliyor."
              },
              {
                tone: "system",
                text: "Kabine uyeleri kaciyor. Protesto akislarinda patlama oluyor. Zirhli araclar sabri coktan bitmis mahallelere giriyor."
              },
              {
                tone: "warning",
                text: "Oluler sonunda tanik bulacak. Dirilerse gecikmenin bedelini odeyecek."
              }
            ],
            notifications: [
              {
                type: "news",
                title: "HABER ALARMI",
                message: "Sizdirilan dosyalar devlet cinayetlerini ve hileli secimleri ortaya cikarinca kitlesel protestolar basladi."
              },
              {
                type: "system",
                title: "SISTEM OLAYI",
                message: "Kaldirma emirleri yayilmadan once arsiv 4.182 dugume aynalandi."
              }
            ],
            shake: "soft",
            glitch: "mild"
          },
          {
            label: "Arsivi geri sat",
            description: "Odemeyi al, rejimi koru ve kaniti onunla birlikte gom.",
            tone: "warning",
            impact: { balance: 800000, influence: 10, risk: 12, morality: -2 },
            response: [
              {
                tone: "warning",
                text: "Arsiv muhurlu bir paketle geri veriliyor. Saglama temiz donuyor ve kan, mahremiyette kuruyor."
              },
              {
                tone: "system",
                text: "Transferi aliyorsun; yaninda da artik asla ifade veremeyecek taniklarin listesi geliyor."
              },
              {
                tone: "terminal",
                text: "Istikrar bir ceyrek daha ayakta kaliyor. Onun icin adam oldurenler de."
              }
            ],
            notifications: [
              {
                type: "bank",
                title: "BANKA BILDIRIMI",
                message: "Gelen transfer alindi: Belvedere Holdings tarafindan 800.000 $."
              },
              {
                type: "news",
                title: "HABER ALARMI",
                message: "Basbakan, yolsuzluk iddialarini uydurma dis mudahale olarak nitelendirdi."
              }
            ],
            shake: "soft",
            glitch: "strong"
          }
        ]
      },
      {
        id: "cure-blackbox",
        heading: "KARAR 03 // SIFA KARA KUTUSU",
        prelude: (state, { formatCurrency }) => [
          {
            tone: "terminal",
            text: "Ucuncu kapi bir ilac kasasina aciliyor. Iceride: yayimlanmasina yillar olan eksiksiz kanser deneme verileri."
          },
          {
            tone: "system",
            text: "Acik sekilde sizdirilirsa, dunyanin dort bir yanindaki bagimsiz laboratuvarlar calismaya hemen devam edebilir."
          },
          {
            tone: "warning",
            text: "Sirketin kendisine satarsan tekellik korunur ve yonetim kurulu 2.500.000 $ oder."
          },
          {
            tone: "terminal",
            text: "Seceneklerden biri tedaviyi hizlandirir. Digeri hissedarlari, patent duvarlarini ve cok pahali cenazeleri korur."
          },
          {
            tone: "system",
            text: `Kuresel risk ${state.risk}% // nufuz ${state.influence}% // bakiye ${formatCurrency(state.balance)}`
          }
        ],
        choices: [
          {
            label: "Arastirma verisini sizdir",
            description: "Tam arsivi aciga cikar ki tedavi sirketin duvarlarinin disina tasisin.",
            tone: "terminal",
            impact: { balance: 0, influence: 16, risk: 4, morality: 3 },
            response: [
              {
                tone: "terminal",
                text: "Kasayi kiriyor ve bilimi disari dokuyorsun. Universiteler, klinikler ve korsan laboratuvarlar sirket gozunu kirpamadan veriyi didiklemeye basliyor."
              },
              {
                tone: "system",
                text: "Hisse fiyati cakiliyor. Denek gonulluler, bu veriyi gormemesi gereken doktorlardan telefon almaya basliyor."
              },
              {
                tone: "warning",
                text: "Yonetim kurulu buna hirsizlik diyor. Palyatif servisteki bir kadin buna zaman diyor."
              }
            ],
            notifications: [
              {
                type: "news",
                title: "HABER ALARMI",
                message: "Sizdirilan onkoloji verisi tikanan tedavi yollarini acinca kuresel laboratuvarlar ortak calismaya basladi."
              },
              {
                type: "system",
                title: "SISTEM OLAYI",
                message: "Arastirma arsivi acik aglara ve tibbi kooperatiflere tohumlandi."
              }
            ],
            shake: "soft",
            glitch: "mild"
          },
          {
            label: "Veriyi geri sat",
            description: "Parayi al ve kimin ne zaman tedavi gorecegine sirket karar versin.",
            tone: "warning",
            impact: { balance: 2500000, influence: 12, risk: 20, morality: -3 },
            response: [
              {
                tone: "warning",
                text: "Tedaviyi ozel bir varliga cevirip onu zaten ceyrek hesapla fiyat bicenlere geri veriyorsun."
              },
              {
                tone: "system",
                text: "Satin alma sozlesmesinde sessizlik maddeleri, hizlandirilmis munhasirlik ve sagduyun icin tesekkur eden ozel bir not var."
              },
              {
                tone: "terminal",
                text: "Bir tedavi hala gercek. Uygun fiyatli erisim ise hala teori."
              }
            ],
            notifications: [
              {
                type: "bank",
                title: "BANKA BILDIRIMI",
                message: "Gelen transfer alindi: Meridian BioDefense tarafindan 2.500.000 $."
              },
              {
                type: "news",
                title: "HABER ALARMI",
                message: "Ismi aciklanmayan alici kanser atiliminin portfoyunu kapatinca biyoteknoloji hisseleri firladi."
              }
            ],
            shake: "hard",
            glitch: "strong"
          }
        ]
      },
      {
        id: "final-protocol",
        heading: "KARAR 04 // SON PROTOKOL",
        prelude: (state, { formatCurrency }) => [
          {
            tone: "terminal",
            text: "Artik oyunun arkasindaki mimariyi goruyorsun. Hacker orgutu erken uyari uydularinin, savunma aktaricilarinin ve otomatik misilleme agaclarinin icine yerlesti."
          },
          {
            tone: "system",
            text: "Tek bir komut, orgutu agdan kazir ve tum erisim anahtarlarini siler."
          },
          {
            tone: "warning",
            text: "Digeri kuresel protokolu baslatir: sahte firlatmalar, savunma yanilgilari ve geri donulmez bir zincirleme reaksiyon."
          },
          {
            tone: "terminal",
            text: "Terminalin bastan beri seni surukledigi an buydu."
          },
          {
            tone: "system",
            text: `Bakiye ${formatCurrency(state.balance)} // ahlak ${state.morality > 0 ? "+" : ""}${state.morality}`
          }
        ],
        choices: [
          {
            label: "Orgutu kapat",
            description: "Agi sil, sinyali kes ve bu makineyi kuran insanlari durdur.",
            tone: "terminal",
            impact: { balance: 0, influence: -6, risk: -40, morality: 4 },
            response: [
              {
                tone: "terminal",
                text: "Komutu, onlarin kendi olum anahtarlari uzerinden dolandiriyor ve orguyu iceriden cokeriyorsun."
              },
              {
                tone: "system",
                text: "Uydu aktaricilari sirayla karariyor. Gizli bunkerler aynalanmis kimliklerini kaybediyor. Makine insanlara nasil zarar verecegini unutmaya basliyor."
              },
              {
                tone: "warning",
                text: "Kanaldan biri ciglik atiyor; oldugu icin degil, bir anda gucsuz kaldigi icin."
              }
            ],
            notifications: [
              {
                type: "system",
                title: "SISTEM OLAYI",
                message: "Dusman ag altyapisi tum aynali dugumlerde devreden cikarildi."
              }
            ],
            shake: "hard",
            glitch: "mild"
          },
          {
            label: "Kuresel protokolu baslat",
            description: "Son zinciri tetikle ve medeniyetten geriye ne kalacagina otomatik misilleme karar versin.",
            tone: "warning",
            impact: { balance: 0, influence: 26, risk: 62, morality: -5 },
            response: [
              {
                tone: "warning",
                text: "Tusuna basiyorsun. Bir yerlerde yazilim, gosteriyle saldiriyi; saldiriyla gorevi karistiriyor."
              },
              {
                tone: "system",
                text: "Misilleme basamaklari dunya capinda uyaniyor. Sahte pozitifler emre donusuyor. Emirler de yorgeye."
              },
              {
                tone: "terminal",
                text: "Terminal kutlamiyor. Sadece seninle birlikte izlemeye devam ediyor."
              }
            ],
            notifications: [
              {
                type: "news",
                title: "HABER ALARMI",
                message: "FUZE TESPIT EDILDI"
              },
              {
                type: "news",
                title: "HABER ALARMI",
                message: "SAVUNMA SISTEMLERI AKTIF"
              },
              {
                type: "news",
                title: "HABER ALARMI",
                message: "KURESEL CATISMA TIRMANIYOR"
              }
            ],
            shake: "hard",
            glitch: "strong"
          }
        ]
      }
    ]
  },
  endings: {
    "0000": {
      id: "0000",
      title: "Merhamet Protokolu",
      category: "En Iyi Son",
      severity: "good",
      summary:
        "Her seferinde savunmasiz olani korudun ve ag sana kimlik bicmeden once onu kapattin. Verdigin zarar cokusten cok sarsintiydi.",
      details:
        "Rezervuar ayakta kaldi, rejim ifsa oldu, kanser verisi aciga kacti ve orgut kendi devrelerinde can verdi. Dunya yarali ama hala onarilabilir.",
      lines: [
        { tone: "system", text: "Kurtarma rotasi dogrulandi. Gizli firlatma aktaricilari izinsiz sekilde cokuyor." },
        { tone: "terminal", text: "Belki de sonunda dogru kisiyi sectik." },
        { tone: "system", text: "Terminal odagini kaybediyor, parazite inceliyor ve yok oluyor." }
      ],
      notifications: [
        {
          type: "news",
          title: "HABER ALARMI",
          message: "Bilinmeyen bir siber silah agi, kuresel misilleme zinciri baslamadan once devre disi kaldi."
        }
      ]
    },
    "0001": {
      id: "0001",
      title: "Iyi Niyetin Kulleri",
      category: "Felaket",
      severity: "catastrophic",
      summary:
        "Uc karar boyunca insanlari korudun, sonra son tetigi asiri tepki icin kurulmus bir makineye verdin. Tarih merhametini degil, celiskini hatirliyor.",
      details:
        "Baraj ayakta kaliyor, dosyalar ortaya saciliyor ve tedavi yayiliyor. Sahte firlatma zinciri gercege donusunce bunlarin hicbiri yetmiyor.",
      lines: [
        { tone: "warning", text: "Dunya senin iyiligini sirenlerin altinda kaybolan dip gurultusu olarak kayda geciriyor." },
        { tone: "system", text: "Fuze izleri, diplomatik inkarlarin yetisebileceginden daha hizli cogaliyor." },
        { tone: "warning", text: "Senin sayende yasayacak sehirler, yine senin yuzunden yok oluyor." }
      ],
      notifications: [
        { type: "news", title: "HABER ALARMI", message: "FUZE TESPIT EDILDI" },
        { type: "news", title: "HABER ALARMI", message: "SAVUNMA SISTEMLERI AKTIF" },
        { type: "news", title: "HABER ALARMI", message: "KURESEL CATISMA TIRMANIYOR" }
      ]
    },
    "0010": {
      id: "0010",
      title: "Sessiz Hayirsever",
      category: "Muallak",
      severity: "neutral",
      summary:
        "Suyu kurtardin, yolsuzlugu ortaya cikardin, sonra bir tedaviyi para icin satip agi yok ettin. Milyonlar daha iyi bir siyasetin icinde yasiyor, ama ozel bir yara sana kadar izlenemiyor.",
      details:
        "Sizintidan sonra kamusal guven yukseliyor, ama tibbi esitsizlik derinlesiyor. Son felaketi durduruyor, daha temiz bir gok altinda daha kirli bir defter birakiyorsun.",
      lines: [
        { tone: "system", text: "Tehdit orgusu silindi. Finansal izler yerinde duruyor." },
        { tone: "terminal", text: "Yuzu yilin felaketini durdurdun; hastalara fatura kesmeyi de bir sekilde basardin." },
        { tone: "system", text: "Terminal goz kirpar gibi titriyor, etkilenmeden kapanip gidiyor." }
      ],
      notifications: [
        {
          type: "bank",
          title: "BANKA BILDIRIMI",
          message: "Dusman agi cokerken gayrimesru bakiyeler aynen yerinde kaldi."
        }
      ]
    },
    "0011": {
      id: "0011",
      title: "Patent Yangini",
      category: "Felaket",
      severity: "catastrophic",
      summary:
        "Susuzlugu durdurdun, tiranlari ifsa ettin, sonra tedaviyi satip protokolu sectin. Son ders su: secici merhamet, firlatma anahtarini hala elde tutuyor.",
      details:
        "Daha once yaptigin iyi secimler, yangina tanik olsun diye biraktigin hayatta kalanlardan ibaret kaliyor. Kaydin ahlaken daginik, tarihen unutulmaz.",
      lines: [
        { tone: "warning", text: "Sizdirilan tedaviyi bekleyen hastaneler, bunun yerine serpinti siginaklarina donusuyor." },
        { tone: "system", text: "Misilleme agaclari gogu yanlis siniflandiriyor ve durmuyor." },
        { tone: "warning", text: "Kar, kul olmadan once yalnizca birkac saniye daha yasiyor." }
      ],
      notifications: [
        { type: "news", title: "HABER ALARMI", message: "BOLGESEL SALDIRI DOGRULANDI" },
        { type: "news", title: "HABER ALARMI", message: "KURESEL CATISMA TIRMANIYOR" }
      ]
    },
    "0100": {
      id: "0100",
      title: "Kirli Cumhuriyet",
      category: "Muallak",
      severity: "neutral",
      summary:
        "Rezervuari korudun, siyasi cinayetleri rejime geri sattin, tedaviyi ozgurlestirdin ve orgutu kapattin. Dunya sagliklilasiyor, ama bir ulke hala ifsa edebilecegin adamlara ait.",
      details:
        "Kiyameti onluyorsun ve tip dunyasini ileri itiyorsun, ama sessizligin gizli mezarlar uzerine kurulmus bir hukumeti saglamlastiriyor.",
      lines: [
        { tone: "terminal", text: "Makine oluyor, ama bir hukumet baskasinin akcigerleriyle nefes almaya devam ediyor." },
        { tone: "system", text: "Medeniyet, gorevde kalmis raporsuz bir katliamla birlikte hayatta kaliyor." },
        { tone: "warning", text: "Baris geldi. Adalet gelmedi." }
      ],
      notifications: [
        {
          type: "news",
          title: "HABER ALARMI",
          message: "Sizinti soylentileri bir gecede yok olurken yer alti kaynaklari yeni siyasi kayiplardan soz ediyor."
        }
      ]
    },
    "0101": {
      id: "0101",
      title: "Safakta Darbe",
      category: "Felaket",
      severity: "catastrophic",
      summary:
        "Suyu korudun, tibbi umudu aciga cikardin, ama katil bir hukumeti de korudun ve sonunda kuresel firlatma zincirini sectin. Sonuc, daha iyi icgudulerinden yararlanamayacak kadar hasarli bir dunya oldu.",
      details:
        "Korudugun rejim, radyasyonlu bir sabaha dogru inkar ustune inkar siralamaya yetecek kadar uzun yasiyor.",
      lines: [
        { tone: "warning", text: "Devlet medyasi, vericiler eriyene kadar gelen atesi yalan diye duyuruyor." },
        { tone: "system", text: "Acil durum kanallari yarim kalmis konusmalarla doluyor." },
        { tone: "warning", text: "Hayatlari teoride kurtardin, topluca yine sen sildin." }
      ],
      notifications: [
        { type: "news", title: "HABER ALARMI", message: "SIVIL SAVUNMA AGI COKTU" },
        { type: "news", title: "HABER ALARMI", message: "NUKLEER ATISLAR DOGRULANDI" }
      ]
    },
    "0110": {
      id: "0110",
      title: "Azizlerin Muzayedesi",
      category: "Karanlik Notr",
      severity: "bad",
      summary:
        "Suyu akittin, siyasi gercegi sattin, tedaviyi sattin ve yine de makineyi kapattin. Dunya yasiyor, ama artik her seyin fiyata donustugu bir pazar mantiginin icinde yasiyor.",
      details:
        "Yok olusu durduruyorsun, ama bunu defalarca elit istikrari ve ozel kar lehine secim yaptiktan sonra yapiyorsun. Toplum devam ediyor; daha ince, daha alayci.",
      lines: [
        { tone: "terminal", text: "Kiyamet iptal edildi, faturalandirildi ve arsivlendi." },
        { tone: "system", text: "Guclu insanlarin dolu oldugu uc oda sana sessizce gercekligin icin tesekkur ediyor." },
        { tone: "warning", text: "Terminal, daha kotuleserek hayatta kalmis bir dunyanin ustune kapanıyor." }
      ],
      notifications: [
        {
          type: "bank",
          title: "BANKA BILDIRIMI",
          message: "Yuksek tutarli offshore bakiyeler tehdit agi kapandiktan sonra da duruyor."
        }
      ]
    },
    "0111": {
      id: "0111",
      title: "Luks Kiyamet",
      category: "Felaket",
      severity: "catastrophic",
      summary:
        "Gercegi paraya cevirdin, ilaci paraya cevirdin, sonra yok olusu da paraya cevirdin. Birkac iyi niyet parcasi, tam kontrol istahinin karsisinda dayanamadi.",
      details:
        "Kurtardigin rezervuar, sahte alarmlarla gercek firlatmalarin savasinda yeni bir stratejik hedefe donusuyor.",
      lines: [
        { tone: "warning", text: "Barajda kurtardigin insanlar, temiz bir gokte iz cizgilerini seyrediyor." },
        { tone: "system", text: "Banka hesaplarin, bankaciligin anlami kalmayana kadar guncellenmeye devam ediyor." },
        { tone: "warning", text: "Luks, dunyanin sonu icin yanlis bir prova oldu." }
      ],
      notifications: [
        { type: "news", title: "HABER ALARMI", message: "FUZE TESPIT EDILDI" },
        { type: "news", title: "HABER ALARMI", message: "KURESEL CATISMA TIRMANIYOR" }
      ]
    },
    "1000": {
      id: "1000",
      title: "Kemik Rezervuari",
      category: "Karanlik Notr",
      severity: "bad",
      summary:
        "Baraji bosalttin, sonra rejimi ifsa ettin, tedaviyi serbest biraktin ve agi kapattin. Insanlik hayatta kaliyor, ama sonraki vicdanini fonlayan minerallerin altinda bir milyon mezar yatiyor.",
      details:
        "Daha yavas bir felaketten kar ettikten sonra baska bir kiyamenti onleyebilen biri oldugunun kaniti olarak kaliyorsun.",
      lines: [
        { tone: "terminal", text: "Ag oldu. Kuru havza kaldi." },
        { tone: "system", text: "Ikinci felaketi durdurmus olsan da ilkini sectigin icin yardim gec geliyor." },
        { tone: "warning", text: "Dunya seni kurtardigin icin tesekkur ediyor, bu sansi hak etmek icin yaptigin sey icin lanet ediyor." }
      ],
      notifications: [
        {
          type: "news",
          title: "HABER ALARMI",
          message: "Kuresel tibbi atilimlara ragmen eski rezervuar bolgesinden kitlesel goc suruyor."
        }
      ]
    },
    "1001": {
      id: "1001",
      title: "Cam Yatagi",
      category: "Felaket",
      severity: "catastrophic",
      summary:
        "Bir halkin suyunu sattin, sonra kendini kurtarmaya calisip protokolle bitirdin. Nukleer parilti, bosalttigin rezervuari yansiyan kul kasasina ceviriyor.",
      details:
        "Actigin madencilik koridoru, dunya simulasyonu saldiri sandigi anda mukemmel bir vurulma hattina donusuyor.",
      lines: [
        { tone: "warning", text: "Havza kuruyor, silolar cevap veriyor, kefaret yetisemiyor." },
        { tone: "system", text: "Uydu haritalari vadiyi artik termal olay olarak etiketliyor." },
        { tone: "warning", text: "Sonraki secimlerle onceki oluleri geri satin alamazsin." }
      ],
      notifications: [
        { type: "news", title: "HABER ALARMI", message: "ESKI REZERVUAR KORIDORUNDA TERMAL PARLAMA TESPIT EDILDI" },
        { type: "news", title: "HABER ALARMI", message: "SAVUNMA SISTEMLERI AKTIF" }
      ]
    },
    "1010": {
      id: "1010",
      title: "Somuru Incili",
      category: "Karanlik Notr",
      severity: "bad",
      summary:
        "Susuzlari sattin, bir rejimi ifsa ettin, bir tedaviyi sattin ve orgutu kapattin. Medeniyet, once zarar verip sonra onarmayi odullendiren bir doktrin altinda hayatta kaliyor.",
      details:
        "Kurtardigin dunya seni fisiltilarla ogreniyor: kahraman olabilen operator, yeter ki kar marji yerinde olsun.",
      lines: [
        { tone: "terminal", text: "Her yumusak felaketten zenginlestikten sonra son kabloyu da kestin." },
        { tone: "system", text: "Piyasalar toplumlardan daha hizli toparlaniyor." },
        { tone: "warning", text: "Insanlar sana pragmatik diyor; cunku tum faturayi bilmiyorlar." }
      ],
      notifications: [
        {
          type: "bank",
          title: "BANKA BILDIRIMI",
          message: "Birlesik offshore varliklar 4.300.000 $ esigini asti."
        }
      ]
    },
    "1011": {
      id: "1011",
      title: "Ceyrek Sonu Kiyameti",
      category: "Felaket",
      severity: "catastrophic",
      summary:
        "Kuru havzayi actin, devletin suclarini yayimladin, tedaviyi sattin ve protokolle bitirdin. Sonuc, panigin yazdigi bir hissedar raporu gibi okunuyor.",
      details:
        "Kuraklik ve skandalla zaten dengesizlesmis ulkeler, firlatma zincirini ilk yanlis okuyanlar ve ondan son iyilesenler oluyor.",
      lines: [
        { tone: "warning", text: "Yuzyil, alarm ve islemleri durdurma diliyle bitiyor." },
        { tone: "system", text: "Acil durum piyasalarini durduruyor. Acil durum hukumetleri daha da hizli dusuyor." },
        { tone: "warning", text: "Felaketi portfoy sandin; portfoy de vadesini doldurdu." }
      ],
      notifications: [
        { type: "news", title: "HABER ALARMI", message: "BIRDEN COK MISILLEME FIRLATMASI DOGRULANDI" },
        { type: "news", title: "HABER ALARMI", message: "KURESEL CATISMA TIRMANIYOR" }
      ]
    },
    "1100": {
      id: "1100",
      title: "Yikim Direktoru",
      category: "Karanlik Notr",
      severity: "bad",
      summary:
        "Baraji bosalttin, arsivi gomdun, tedaviyi sizdirdin ve sonunda orgutu kapattin. Merhametin gec ve secici geldi; ilk halindeki senin asla goremedigi insanlarin golgesinde.",
      details:
        "Hayatta kalan dunya, bedelini kimin odedigine bakildiginda olmasi gerekenden daha saglikli ve daha stabil gorunuyor.",
      lines: [
        { tone: "terminal", text: "Orgut dusuyor. Senin kaydin dusmuyor." },
        { tone: "system", text: "Bir ulke hala yozlasmis, bir bolge hala susuz, kanser servisleri ise sonunda bosalmaya basliyor." },
        { tone: "warning", text: "Dunu sattiktan sonra yarini kurtardin." }
      ],
      notifications: [
        {
          type: "news",
          title: "HABER ALARMI",
          message: "Kuraklik kamplari buyumeye devam ederken tibbi kooperatifler atilim duzeyinde kazanclar bildiriyor."
        }
      ]
    },
    "1101": {
      id: "1101",
      title: "Kara Butce Kiyameti",
      category: "Felaket",
      severity: "catastrophic",
      summary:
        "Suyu sattin, siyasi sessizligi sattin, tedaviyi aciga cektin ve yine de protokolu sectin. Cok az cömertligin, son ihanetin olcegi altinda eziliyor.",
      details:
        "Korudugun rejimle dolayli olarak yardim ettigin hastalar ayni ufku paylasiyor: gelen ates ve bozulan sinyaller.",
      lines: [
        { tone: "warning", text: "Bazi hastalar umudu bir haftaligina goruyor. Sonra sirenler basliyor." },
        { tone: "system", text: "Kapali arsivler, acik silolar, coken baskentler." },
        { tone: "warning", text: "Gizli bir butce kalemi, ulkelerin toplu olum ilanina donustu." }
      ],
      notifications: [
        { type: "news", title: "HABER ALARMI", message: "NUKLEER ATISLAR DOGRULANDI" },
        { type: "news", title: "HABER ALARMI", message: "SAVUNMA AKTARICILARINDA SINYAL YONLENDIRME HATASI" }
      ]
    },
    "1110": {
      id: "1110",
      title: "Nabizdan Once Kar",
      category: "Kasvetli Son",
      severity: "bad",
      summary:
        "Baraji sattin, arsivi sattin, tedaviyi sattin, sonra orgutu oldurdun. Dunya, gosterdiğin kurala gore yasiyor: isiklar sönmeden once kutsal olan her sey paraya cevrilebilir.",
      details:
        "Burada mantar bulutu yok; sadece artik emsali, finansmani ve taklitcileri olan daha sessiz bir zulum var.",
      lines: [
        { tone: "terminal", text: "Daha onceki her uyarinin dogru oldugunu kanitladiktan sonra son protokolu durdurdun." },
        { tone: "system", text: "Kimse tum felaketleri sana kadar izleyemiyor, ama yeterince insan onların seklini hissedebiliyor." },
        { tone: "warning", text: "Medeniyet, daha ucuz olumlerin ustundeki parmak izlerinle yasamayi surduruyor." }
      ],
      notifications: [
        {
          type: "bank",
          title: "BANKA BILDIRIMI",
          message: "Birlesik offshore varliklar 4.300.000 $ esigini asti."
        },
        {
          type: "news",
          title: "HABER ALARMI",
          message: "Muhbirler, son krizlere bagli ozel etki pazarlarinin genisledigini anlatiyor."
        }
      ]
    },
    "1111": {
      id: "1111",
      title: "Sinyal Kesildi",
      category: "En Kotu Son",
      severity: "catastrophic",
      summary:
        "Kar getiren her secenegi aldın ve sonra son protokolu tetikledin. Artik ortada ne belirsizlik kaldi, ne dengeleyici bir iyilik, ne de uzun sure hayatta kalacak tanik.",
      details:
        "Havza kuruyor, rejim yasiyor, tedavi kilitleniyor ve nukleer savas basliyor. Bu, makinenin degerlerinin en saf hali; cunku sonunda onlar seninkilere donustu.",
      lines: [
        { tone: "warning", text: "FUZE TESPIT EDILDI" },
        { tone: "warning", text: "SAVUNMA SISTEMLERI AKTIF" },
        { tone: "warning", text: "KURESEL CATISMA TIRMANIYOR" },
        { tone: "system", text: "Ekrana catlaklar yayiliyor; her kanal atesle doluyor." },
        { tone: "warning", text: "SINYAL KESILDI" }
      ],
      notifications: [
        { type: "news", title: "HABER ALARMI", message: "FUZE TESPIT EDILDI" },
        { type: "news", title: "HABER ALARMI", message: "SAVUNMA SISTEMLERI AKTIF" },
        { type: "news", title: "HABER ALARMI", message: "KURESEL CATISMA TIRMANIYOR" },
        { type: "system", title: "SISTEM OLAYI", message: "GORUNTU BUTUNLUGUNDE YAPISAL ARIZA ALGILANDI" }
      ]
    }
  }
};
