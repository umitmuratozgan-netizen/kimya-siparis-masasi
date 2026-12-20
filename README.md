# Kimya Sipariş Masası

**Bir müşteri “20 ton %50 sıvı kostik” istediğinde ne kadar ürün sevk edersiniz?** Miktar net çözeltiyi ifade ediyorsa 20 ton, aktif maddeyi ifade ediyorsa kütlece %50 varsayımıyla 40 ton çözelti gerekir. Sözleşme ve sipariş bu ayrımı netleştirmiyorsa önce teyit alınır.

[**Tarayıcıda deneyin**](https://umitmuratozgan-netizen.github.io/kimya-siparis-masasi/) · [**v0.3.0 indir**](https://github.com/umitmuratozgan-netizen/kimya-siparis-masasi/releases/tag/v0.3.0) · [Kurumsal bağlantı rehberi](docs/entegrasyon.md)

Satış, finans ve planlama ekipleri için Türkçe, kural tabanlı bir **ön değerlendirme prototipi**. Telefon ve bilgisayarda çalışır. Kullanıcı hesabı, API anahtarı veya ERP lisansı gerekmez. Yalnızca kurgu örnekler girin.

## Yönetici asistanı

[**Satış raporunu açın**](https://umitmuratozgan-netizen.github.io/kimya-siparis-masasi/yonetici.html) · [İş yükü ve yatırım hesabı](https://umitmuratozgan-netizen.github.io/kimya-siparis-masasi/yonetici.html#kapasite)

“Bugün”, “son on gün ihracat” veya “son 15 gün kostik” yazın. Ürün, pazar, tonaj, net satış ve katkı dökümünü inceleyin. Eksi katkılı örnek belgeleri seçip CSV olarak indirebilirsiniz. İş yükü hesabı sipariş ve raporlama sürelerini ayrı tutar. Çalışan eşdeğeri kapasite ölçüsüdür, işten çıkarma veya nakit tasarrufu tahmini değildir.

60 günlük tüm kayıtlar tarayıcıda üretilen kurgu verilerdir. Dönemler cihaz tarihine göre belirlenir. Komutlar sınırlı Türkçe kalıplarla eşleşir. Canlı ERP, yapay zekâ modeli veya Skydive bağlantısı bulunmaz. Sesle komut ve seslendirme cihaz desteğine bağlıdır. Mikrofon yalnız isteğe bağlı olarak açılır. Tarayıcı ses tanıma için harici hizmet kullanabilir. Gizli bilgi söylemeyin. Çevrimdışıyken yazı ve düğmeleri kullanın.

## Fiyat teklifi hazırlayın

[Doğrudan fiyat teklifini açın](https://umitmuratozgan-netizen.github.io/kimya-siparis-masasi/#teklif). Net ton fiyatı, indirim, ek navlun, para birimi, geçerlilik ve örnek KDV oranını kontrol edin. **Yazdır / PDF kaydet** yalnız teklif taslağını yazdırır. JSON dosyası teknik ekiplerin alanları incelemesi içindir. Gerçek sipariş veya teklif gönderilmez.

[Alanlar, hesap ve ERP bağlantı planı](docs/teklif.md)

## Bir dakikada deneyin

1. **Miktar teyidi** ekranında “aktif madde” seçin. Karşılanabilir miktar 24 ton olduğundan 16 ton açık çıkar. “Net çözelti”yi seçip farkı görün.
2. **Teslim ve vade** örneğinde 6 ton açığın planlamaya, 30 gün ek vadenin finansa ayrıldığını görün.
3. **Tekrar gelen talep** ile aynı numarayı revizyondan ayırma ihtiyacını inceleyin.
4. **Eksiksiz talep** üzerinden örnek ön kaydı inceleyin. Hiçbir sipariş kaydedilmez.
5. **Kendiniz deneyin** bölümünde miktar, stok, vade, müşteri eşleşmesi ve satış kanalını değiştirin. Ardından alttaki kapasite hesabına kendi örnek sürelerinizi yazın.

## Neyi kontrol eder?

| Sinyal | Önerilen işlem |
|---|---|
| Benzer unvan veya eksik eşleşme | Cari kod ve teslim adresiyle teyit |
| Bayi yetkisi belirsiz | Fiyat teklifinden önce kanal kontrolü |
| Teslim açığı | Planlama incelemesi, otomatik tarih sözü yok |
| Vade farkı | Koşulların teyidi ve gerekiyorsa yetkili onayı |
| Kayıtlı sipariş numarası | Tekrar veya revizyon incelemesi |

Örneklerdeki ürün, fiyat dışı ticari koşullar ve stoklar temsili. Gerçek miktar hesabı için ürün spesifikasyonu, sözleşme ve analiz gerekir. Kimyasal ürünlerin sevk ve güvenlik uygunluğunu bu uygulama belirlemez.

## Yerel kullanım

Sürümden **index.html** ve **yonetici.html** dosyalarını aynı klasöre indirin ve tarayıcıda açın. Her iki ekran da ayrı ayrı çevrimdışı çalışır. Uygulama form alanlarını sunucuya göndermez, analitik veya kalıcı kayıt kullanmaz. GitHub Pages üzerinde sayfanın açılması normal bir internet isteğidir. Paylaşımlı cihazda gerçek veri girmeyin.

**Sürüm sınırı** — Serbest metin okuma, yapay zekâ çıkarımı, OCR, gerçek cari eşleştirme, kimlik doğrulama, SAP sorgusu ve kayıt işlemi yoktur. Örnek mesaj alanları önceden tanımlıdır. Hesap ve karar kuralları tarayıcıda çalışır. Bu sürümle canlı sipariş yönetmeyin.

## Geliştirici testi

Güncel Node.js, Google Chrome ve test amaçlı playwright-core gerekir. Depo kökünde aşağıdaki komutları çalıştırın.

```sh
npm install --no-save --ignore-scripts playwright-core
node tests/demo.cjs
node tests/quote.cjs
node tests/manager.cjs
```

Testler 390 ve 1366 pikselde dört senaryoyu, özel girişleri, yanlış değerleri, sıfırlamayı ve yatay taşmayı kontrol eder. Test süreci internetsiz tarayıcı bağlamı kullanır.

[Bir hata bildirin](https://github.com/umitmuratozgan-netizen/kimya-siparis-masasi/issues). Yalnızca kurgu örnek kullanın. Müşteri belgeleri, sistem erişimleri veya şirket ekran görüntüleri paylaşmayın.

**Sürüm** 0.3.0 · **Kullanım** Demoyu bağlantıdan veya indirerek değerlendirebilirsiniz. Ticari dağıtım ve kodun başka üründe kullanımı için ayrıca izin alın.

