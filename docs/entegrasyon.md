# Bir kurum bunu kendi sisteminde nasıl kullanabilir?

## Bugün

GitHub Pages yalnızca tanıtım ekranıdır. index.html herhangi bir arka uç çağırmaz. Depoyu kopyalamak şirkete bir ERP bağlantısı vermez. Şirket verisi, alan adları, erişim bilgileri, gizli talimatlar ve gerçek belgeler bu depoya, tarayıcı koduna veya issue kayıtlarına eklenmemelidir.

## Önerilen özel pilot

1. Firma kendi ortamında tek ürün grubundan örnekleri kimliksizleştirir. Süreç sahibi beklenen kararları etiketler.
2. Önce gerçek sisteme bağlanmadan örnek tabloyla kontrol edilir. Örnek alanlar müşteri kodu, teslim yeri, ürün kodu, derişim, miktar türü, vade, kanal yetkisi, sipariş no ve revizyondur.
3. Firmanın izole uygulama sunucusu yalnızca yetkili servislerden veri okur. Oturum, rol ve işlem kayıtları burada yönetilir. Erişim sırları yalnızca kurumun güvenli altyapısında kalır.
4. İstenirse kurumun onayladığı model, metinden aday alanları ve kanıt satırlarını çıkarır. Eksik alan boş kalır. Belgelerin içindeki talimatlar yürütülmez. Modelin ERP yazma yetkisi olmaz.
5. Onaylı ürün sözlüğü, güncel müşteri ana verisi ve sözleşmeler eşleştirilir. Kaynak, geçerlilik tarihi ve sürüm tutulur. Eski sipariş öneri kaynağıdır. Güncel bir fiyat, limit veya yetkiyi geçersiz kılamaz.
6. Yetkili kişi önerileri inceler. İlk pilotta kayıt, teslim sözü ve müşteriye mesaj gönderimi kapalıdır. Sonraki aşamada kayıt gerekirse ayrı yetki, tekil işlem anahtarı, yeniden sorgulama ve denetim izi gerekir.

## SAP ekibine sorulacaklar

- Ürün, sürüm, lisans, test ortamı, özel alanlar, mevcut Fiori uygulamaları ve onay süreçleri neler?
- [F8947](https://help.sap.com/docs/SAP_S4HANA_CLOUD/a376cd9ea00d476b96f18dea1247e6a5/565f8b8bd23944f1b04836a1b424c647.html) ile mevcut satın alma belgelerinden satış talebi çıkarılabiliyor mu?
- Uygun S/4HANA kurulumunda [satış siparişi simülasyonu](https://help.sap.com/docs/SAP_S4HANA_CLOUD/03c04db2a7434731b7fe21dca77440da/b64937ce2692427594ee794ad033b8b3.html) hangi kontrolleri döndürüyor? Dönmeyen bilgiye geçti denmemelidir.
- ECC veya özel yazılımda desteklenen servis ya da firma içi rapor var mı? Ekran otomasyonu ancak BT onaylı, izole test ortamında değerlendirilir.

## Maliyet ve kabul

Çevrimdışı örnekte bulut model çağrısı yoktur. Özel kurulum için geliştirme, SAP danışmanlığı ve lisansları, model, belge okuma, sunucu, güvenlik ve destek ayrı hesaplanır. Hacim tek başına yeterli değildir. Belge başına sayfa, tekrar, istisna oranı ve insan inceleme süresini de ölçün.

Başlangıçta 30 örnekle kural geliştirin, 20 ayrı belgeyle bağımsız test yapın. Kritik yanlış kabul, gereksiz bekletme ve medyan aktif süreyi ölçün. Bu küçük test canlı kullanımı onaylamaya yetmez.
