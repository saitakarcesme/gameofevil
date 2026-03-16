import { en } from "./locales/en.js";
import { tr } from "./locales/tr.js";

export const DEFAULT_LANGUAGE = "en";
export const LANGUAGE_KEY = "gameofevil.language.v1";

export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "tr", label: "Türkçe" }
];

const TURKISH_PHRASE_REPLACEMENTS = [
  ["Yuzu yilin", "Yüzyılın"],
  ["yuzu yilin", "yüzyılın"],
  ["tekellik korunur", "tekel korunur"]
];

const TURKISH_WORD_REPLACEMENTS = new Map(
  Object.entries({
    aciga: "açığa",
    acik: "açık",
    aciklanamayan: "açıklanamayan",
    aciliyor: "açılıyor",
    actigin: "açtığın",
    akittin: "akıttın",
    ag: "ağ",
    agaclari: "ağaçları",
    agaclarinin: "ağaçlarının",
    agdan: "ağdan",
    agi: "ağı",
    agin: "ağın",
    aglari: "ağları",
    alani: "alanı",
    akcigerleriyle: "akciğerleriyle",
    algilandi: "algılandı",
    alici: "alıcı",
    alindi: "alındı",
    alti: "altı",
    anahtarlari: "anahtarları",
    araci: "aracı",
    arastirma: "araştırma",
    arayuz: "arayüz",
    ariza: "arıza",
    arsiv: "arşiv",
    arsivi: "arşivi",
    ates: "ateş",
    atesle: "ateşle",
    atilim: "atılım",
    atiliminin: "atılımının",
    atislar: "atışlar",
    aynalandi: "aynalandı",
    aynalanmis: "aynalanmış",
    aynali: "aynalı",
    bagimsiz: "bağımsız",
    bagli: "bağlı",
    bakildiginda: "bakıldığında",
    basbakan: "başbakan",
    basladi: "başladı",
    baslamadan: "başlamadan",
    baslat: "başlat",
    baslatiyor: "başlatıyor",
    baslatir: "başlatır",
    baslattiginda: "başlattığında",
    basliyor: "başlıyor",
    bastan: "baştan",
    bazi: "bazı",
    bicmeden: "biçmeden",
    bilinmeyen: "bilinmeyen",
    bir: "bir",
    birakiyorsun: "bırakıyorsun",
    birkac: "birkaç",
    birlesik: "birleşik",
    bolge: "bölge",
    bolgesel: "bölgesel",
    bolgeyi: "bölgeyi",
    bosalttin: "boşalttın",
    butun: "bütün",
    buyumeye: "büyümeye",
    buyuttu: "büyüttü",
    butce: "bütçe",
    butunlugunde: "bütünlüğünde",
    cagri: "çağrı",
    cagridan: "çağrıdan",
    cagrilari: "çağrıları",
    calisip: "çalışıp",
    calismaya: "çalışmaya",
    canli: "canlı",
    capinda: "çapında",
    catisma: "çatışma",
    catlaklar: "çatlaklar",
    cevirdi: "çevirdi",
    cevirdin: "çevirdin",
    cevresi: "çevresi",
    cevresini: "çevresini",
    ceyrek: "çeyrek",
    ciglik: "çığlık",
    cikar: "çıkar",
    cikarildi: "çıkarıldı",
    cikarinca: "çıkarınca",
    cik: "çık",
    cikardin: "çıkardın",
    cikiyor: "çıkıyor",
    cikis: "çıkış",
    cikmak: "çıkmak",
    cok: "çok",
    coktan: "çoktan",
    cokuyor: "çöküyor",
    cokerken: "çökerken",
    cokeriyorsun: "çökertiyorsun",
    cokus: "çöküş",
    cokusun: "çöküşün",
    "cömertligin": "cömertliğin",
    comertligin: "cömertliğin",
    cozmek: "çözmek",
    cozuldu: "çözüldü",
    cubugundaki: "çubuğundaki",
    cunku: "çünkü",
    cokusten: "çöküşten",
    daginik: "dağınık",
    degeri: "değeri",
    degerlerinin: "değerlerinin",
    degerini: "değerini",
    degil: "değil",
    degisti: "değişti",
    degisiklikler: "değişiklikler",
    digeri: "diğeri",
    dis: "dış",
    disi: "dışı",
    disari: "dışarı",
    dogru: "doğru",
    dogrulandi: "doğrulandı",
    dolandiriyor: "dolandırıyor",
    donulmez: "dönülmez",
    donustugu: "dönüştüğü",
    donusur: "dönüşür",
    donustu: "dönüştü",
    donusuyor: "dönüşüyor",
    dort: "dört",
    dugume: "düğüme",
    dugumlerde: "düğümlerde",
    dunya: "dünya",
    dunyanin: "dünyanın",
    dusebilir: "düşebilir",
    dusman: "düşman",
    dusuyor: "düşüyor",
    duzeyi: "düzeyi",
    duzeyinde: "düzeyinde",
    durdurmanin: "durdurmanın",
    erisim: "erişim",
    esigini: "eşiğini",
    esitsizlik: "eşitsizlik",
    ifsa: "ifşa",
    fisildiyor: "fısıldıyor",
    firlatma: "fırlatma",
    firladi: "fırladı",
    fuze: "füze",
    gayrimesru: "gayrimeşru",
    gec: "geç",
    gecerli: "geçerli",
    gecersiz: "geçersiz",
    geciriyor: "geçiriyor",
    genisledigini: "genişlediğini",
    gercege: "gerçeğe",
    gercegi: "gerçeği",
    gerceklik: "gerçeklik",
    gercek: "gerçek",
    gecirilen: "geçirilen",
    girisiminden: "girişiminden",
    golgesinde: "gölgesinde",
    gonulluler: "gönüllüler",
    gosteriyor: "gösteriyor",
    gore: "göre",
    goremedigi: "göremediği",
    gorevi: "görevi",
    gorevde: "görevde",
    gormemesi: "görmemesi",
    gormezden: "görmezden",
    gorunen: "görünen",
    goruyorsun: "görüyorsun",
    gozunu: "gözünü",
    gogu: "göğü",
    gosterdigin: "gösterdiğin",
    "gosterdiğin": "gösterdiğin",
    gosteriyle: "gösteriyle",
    gucenmis: "gücenmiş",
    guclu: "güçlü",
    gucsuz: "güçsüz",
    gunlugu: "günlüğü",
    guncellenir: "güncellenir",
    guven: "güven",
    gurultusu: "gürültüsü",
    guzel: "güzel",
    haftaligina: "haftalığına",
    henuz: "henüz",
    hatirlanir: "hatırlanır",
    hattin: "hattın",
    hayirsever: "hayırsever",
    hirsizlik: "hırsızlık",
    hizlandirir: "hızlandırır",
    hizlandirilmis: "hızlandırılmış",
    hizli: "hızlı",
    hukumet: "hükümet",
    hukumeti: "hükümeti",
    hukumetleri: "hükümetleri",
    icgudulerinden: "içgüdülerinden",
    iceri: "içeri",
    iceride: "içeride",
    iceriden: "içeriden",
    icin: "için",
    icinde: "içinde",
    icme: "içme",
    istegi: "isteği",
    ilac: "ilaç",
    ilaci: "ilacı",
    incili: "incili",
    insanlar: "insanlar",
    insanlara: "insanlara",
    insanlari: "insanları",
    insani: "insanı",
    isiklar: "ışıklar",
    ismi: "ismi",
    istahinin: "iştahının",
    istikrar: "istikrar",
    istersen: "istersen",
    istiyorsan: "istiyorsan",
    ikinci: "ikinci",
    iyi: "iyi",
    iyilesenler: "iyileşenler",
    iyiligini: "iyiliğini",
    ilk: "ilk",
    kalacagina: "kalacağına",
    kaldi: "kaldı",
    kaldin: "kaldın",
    kalinca: "kalınca",
    kalmis: "kalmış",
    kapaniyor: "kapanıyor",
    kapatinca: "kapatınca",
    kapattin: "kapattın",
    karardir: "karardır",
    karanlik: "karanlık",
    karistiriyor: "karıştırıyor",
    kasayi: "kasayı",
    kayit: "kayıt",
    kayitli: "kayıtlı",
    kayiplardan: "kayıplardan",
    kaynagi: "kaynağı",
    kaynagini: "kaynağını",
    kancalari: "kancaları",
    kaniti: "kanıtı",
    kisiyi: "kişiyi",
    kilitli: "kilitli",
    kilmasi: "kılması",
    kitligin: "kıtlığın",
    kiyamet: "kıyamet",
    kiyameti: "kıyameti",
    kiyisal: "kıyısal",
    kotu: "kötü",
    kotuleserek: "kötüleşerek",
    kulleri: "külleri",
    kuraklik: "kuraklık",
    kurtardigin: "kurtardığın",
    kurtardin: "kurtardın",
    kurtarilan: "kurtarılan",
    kuresel: "küresel",
    kullanilamiyor: "kullanılamıyor",
    luks: "lüks",
    masaustunde: "masaüstünde",
    manset: "manşet",
    menu: "menü",
    mudahale: "müdahale",
    muhurlu: "mühürlü",
    munhasirlik: "münhasırlık",
    muzayedesi: "müzayedesi",
    nabizdan: "nabızdan",
    nasil: "nasıl",
    notlari: "notları",
    notr: "nötr",
    nukleer: "nükleer",
    nufuz: "nüfuz",
    obur: "öbür",
    odeme: "ödeme",
    odullendiren: "ödüllendiren",
    odagini: "odağını",
    ogrendi: "öğrendi",
    olum: "ölüm",
    olumcul: "ölümcül",
    oluleri: "ölüleri",
    olusu: "oluşu",
    onarilabilir: "onarılabilir",
    once: "önce",
    onceki: "önceki",
    onluyorsun: "önlüyorsun",
    okuyacagini: "okuyacağını",
    operator: "operatör",
    orgu: "örgü",
    orgusu: "örgüsü",
    orgut: "örgüt",
    orgutu: "örgütü",
    ozel: "özel",
    ozgurlestirdin: "özgürleştirdin",
    pahali: "pahalı",
    paneli: "paneli",
    parcasi: "parçası",
    parilti: "parıltı",
    provasina: "provasına",
    piyasalarini: "piyasalarını",
    portfoy: "portföy",
    protokolu: "protokolü",
    rusvet: "rüşvet",
    sagduyun: "sağduyun",
    saglama: "sağlama",
    sagliklilasiyor: "sağlıklılaşıyor",
    saldiri: "saldırı",
    saldiriyi: "saldırıyı",
    saldiriyla: "saldırıyla",
    saniyeligine: "saniyeliğine",
    sarsintiydi: "sarsıntıydı",
    savas: "savaş",
    sehirde: "şehirde",
    sekilde: "şekilde",
    seklini: "şeklini",
    sectigin: "seçtiğin",
    sectik: "seçtik",
    secenegi: "seçeneği",
    seceneklerden: "seçeneklerden",
    secilen: "seçilen",
    secici: "seçici",
    secim: "seçim",
    secimlerle: "seçimlerle",
    sec: "seç",
    sessizligi: "sessizliği",
    sey: "şey",
    sifa: "şifa",
    sifreli: "şifreli",
    sikismasi: "sıkışması",
    simdi: "şimdi",
    siniflandiriyor: "sınıflandırıyor",
    sinir: "sınır",
    sinyal: "sinyal",
    siradaki: "sıradaki",
    sirayla: "sırayla",
    sirket: "şirket",
    sirketin: "şirketin",
    sizdirilirsa: "sızdırılırsa",
    sogumadan: "soğumadan",
    soguk: "soğuk",
    somuru: "sömürü",
    sonmeden: "sönmeden",
    sonuclar: "sonuçlar",
    sonucta: "sonuçta",
    soz: "söz",
    sozlesmesinde: "sözleşmesinde",
    suclari: "suçları",
    surduruyor: "sürdürüyor",
    sure: "süre",
    surec: "süreç",
    sureci: "süreci",
    surukledigi: "sürüklediği",
    savunmasiz: "savunmasız",
    susuzlugu: "susuzluğu",
    susuzlari: "susuzları",
    satin: "satın",
    sirasinda: "sırasında",
    tanik: "tanık",
    taniklarin: "tanıkların",
    tesekkur: "teşekkür",
    tibbi: "tıbbi",
    tikanan: "tıkanan",
    tusuna: "tuşuna",
    tum: "tüm",
    uc: "üç",
    uygulanir: "uygulanır",
    ulke: "ülke",
    ulkelerin: "ülkelerin",
    universiteler: "üniversiteler",
    ustundeki: "üstündeki",
    ustune: "üstüne",
    uyaniyor: "uyanıyor",
    uyari: "uyarı",
    yansiyan: "yansıyan",
    yaratinca: "yaratınca",
    yarim: "yarım",
    yasamayi: "yaşamayı",
    yasayacak: "yaşayacak",
    yasiyor: "yaşıyor",
    yasadigini: "yaşadığını",
    yazilim: "yazılım",
    yanit: "yanıt",
    yanitini: "yanıtını",
    yeralti: "yeraltı",
    yerlesti: "yerleşti",
    yonetim: "yönetim",
    yonlendirilen: "yönlendirilen",
    yorgeye: "yörüngeye",
    yuk: "yük",
    yukleniyor: "yükleniyor",
    yuklenecek: "yüklenecek",
    yuklendi: "yüklendi",
    yumusak: "yumuşak",
    yuzyil: "yüzyıl",
    yuzu: "yüzü",
    yuzunden: "yüzünden",
    verdigin: "verdiğin",
    degerlerinin: "değerlerinin",
    gecerli: "geçerli",
    gosteriyor: "gösteriyor",
    haritasi: "haritası",
    kalkinma: "kalkınma",
    mantiginin: "mantığının",
    monitorumdeki: "monitörümdeki",
    olani: "olanı",
    olduguna: "olduğuna",
    oldugunu: "olduğunu",
    oldugu: "olduğu",
    altinda: "altında",
    akittin: "akıttın",
    artik: "artık",
    baslatiyorum: "başlatıyorum",
    bilinmiyor: "bilinmiyor",
    butun: "bütün",
    canli: "canlı",
    bolgeyi: "bölgeyi",
    degerlerinin: "değerlerinin",
    derinlesiyor: "derinleşiyor",
    dogrulanmamis: "doğrulanmamış",
    doguruyor: "doğuruyor",
    durdurmanin: "durdurmanın",
    gecerli: "geçerli",
    girisiminden: "girişiminden",
    gosteriyor: "gösteriyor",
    gok: "gök",
    guven: "güven",
    haritasi: "haritası",
    havzasinin: "havzasının",
    hukmu: "hükmü",
    ilk: "ilk",
    kalkinma: "kalkınma",
    kaniti: "kanıtı",
    kapilarin: "kapıların",
    kapilara: "kapılara",
    kilmasi: "kılması",
    monitorumdeki: "monitörümdeki",
    plansiz: "plansız",
    sabri: "sabrı",
    saniyorsun: "sanıyorsun",
    sattin: "sattın",
    seyin: "şeyin",
    sikisma: "sıkışma",
    sizdirilan: "sızdırılan",
    sizintidan: "sızıntıdan",
    tamamlandi: "tamamlandı",
    taramalari: "taramaları",
    uzanip: "uzanıp",
    varmis: "varmış",
    yeralti: "yeraltı",
    yukleniyor: "yükleniyor",
    yukseliyor: "yükseliyor",
    yasadigini: "yaşadığını",
    birakiyorsun: "bırakıyorsun",
    aciyor: "açıyor",
    cevirdi: "çevirdi",
    tamamlandi: "tamamlandı",
    dakikalik: "dakikalık",
    dosyalari: "dosyaları",
    gorecegine: "göreceğine",
    hasarli: "hasarlı",
    parayi: "parayı",
    sectin: "seçtin",
    sonuc: "sonuç",
    yayimla: "yayımla",
    yayimlarsan: "yayımlarsan",
    zirhli: "zırhlı"
  })
);

const packs = {
  en,
  tr: normalizeTurkishLocale(tr)
};

const numberLocales = {
  en: "en-US",
  tr: "tr-TR"
};

export function isSupportedLanguage(language) {
  return Object.prototype.hasOwnProperty.call(packs, language);
}

export function getLanguageLabel(language) {
  return SUPPORTED_LANGUAGES.find((entry) => entry.code === language)?.label ?? DEFAULT_LANGUAGE;
}

export function getSavedLanguage() {
  const savedLanguage = window.localStorage.getItem(LANGUAGE_KEY);
  return isSupportedLanguage(savedLanguage) ? savedLanguage : DEFAULT_LANGUAGE;
}

export function saveLanguage(language) {
  if (!isSupportedLanguage(language)) {
    return;
  }

  window.localStorage.setItem(LANGUAGE_KEY, language);
}

export function getLocalePack(language = getSavedLanguage()) {
  return packs[isSupportedLanguage(language) ? language : DEFAULT_LANGUAGE];
}

export function formatCurrency(value, language = getSavedLanguage()) {
  return new Intl.NumberFormat(numberLocales[language] ?? numberLocales.en, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function normalizeTurkishLocale(pack) {
  return normalizeLocaleValue(pack, repairTurkishText);
}

function normalizeLocaleValue(value, repairText) {
  if (typeof value === "string") {
    return repairText(value);
  }

  if (typeof value === "function") {
    return (...args) => normalizeLocaleValue(value(...args), repairText);
  }

  if (Array.isArray(value)) {
    return value.map((entry) => normalizeLocaleValue(entry, repairText));
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, normalizeLocaleValue(entry, repairText)])
    );
  }

  return value;
}

function repairTurkishText(text) {
  let repaired = text;

  TURKISH_PHRASE_REPLACEMENTS.forEach(([source, replacement]) => {
    repaired = repaired.replaceAll(source, replacement);
  });

  return repaired.replace(/\p{L}+/gu, (word) => {
    const replacement = TURKISH_WORD_REPLACEMENTS.get(getTurkishLookupKey(word));
    return replacement ? preserveTurkishCase(word, replacement) : word;
  });
}

function preserveTurkishCase(original, replacement) {
  if (original === original.toLocaleUpperCase("tr-TR")) {
    return replacement.toLocaleUpperCase("tr-TR");
  }

  const originalLower = original.toLocaleLowerCase("tr-TR");
  if (original === capitalizeTurkish(originalLower)) {
    return capitalizeTurkish(replacement);
  }

  return replacement;
}

function capitalizeTurkish(value) {
  if (!value) {
    return value;
  }

  return value.charAt(0).toLocaleUpperCase("tr-TR") + value.slice(1);
}

function getTurkishLookupKey(word) {
  return word
    .replaceAll("I", "i")
    .replaceAll("İ", "i")
    .toLocaleLowerCase("tr-TR")
    .normalize("NFKD")
    .replace(/\u0307/g, "");
}
