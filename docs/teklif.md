# Teklif verisi • kimya.quote.v1

[Örnek teklif ekranını açın](https://umitmuratozgan-netizen.github.io/kimya-siparis-masasi/#teklif). Seçili talep için önce miktarı ve vade uyuşmazlıklarını çözün. **Örnek teklif aç** bağımsız DEMO-01 oluşturur. Bu, bekleyen siparişteki uyarıları kaldırmaz.

## Hesap

Tek ürün, tek müşteri, tek para birimi. Birim fiyat bir net ton içindir. Tutarlar 100 alt birim = 1 para birimi olacak şekilde tam sayı. Oranlar baz puandır. Her aşamada en yakın alt birime yuvarlanır, yarım yukarı çıkar. İndirim yalnız ürüne uygulanır. Bu örnekte ek navlun aynı vergi matrahına dahildir. KDV elle girilir. Gerçek oran, matrah ve muafiyet kurumun mali işler ekibince belirlenmelidir.

| Alan | Karşılığı |
|---|---|
| schema, mode, status, writeAllowed | kimya.quote.v1, demo, draft, false |
| reference | Örnek sipariş referansı, tekil belge anahtarı değildir |
| customerCode, shipTo, material | Kurgu kimlikler, firma kodları değildir |
| concentrationMassPercent, sourceBasis, netKg | Kütle yüzdesi, active veya net ve çözelti kilogramı |
| paymentDays, requestedDelivery, validDays, createdAt | Vade, serbest metin talep tarihi, geçerlilik ve UTC oluşturma zamanı |
| currency, unit, unitPriceMinor | TRY / USD / EUR, net_tonne, net ton başına alt birim |
| grossMinor | netKg × unitPriceMinor ÷ 1000 |
| discountBps, discountMinor | Ürün indirim oranı ve indirimi |
| freightMinor, taxableMinor | Ek navlun ve indirim sonrası ürün + navlun |
| taxBps, taxMinor, totalMinor | Vergi oranı, vergi tutarı, vergi dahil toplam |

## Örnek

15.000 kg, 18.000 TRY/ton, %5 indirim, 1.000 TRY ek navlun ve örnek %20 KDV ile toplam 309.000 TRY. JSON içinde totalMinor = 30900000.

## Özel sistem için bağlantı planı

Bir dosyanın JSON olması herhangi bir ERP'ye doğrudan uygun olduğu anlamına gelmez. Bu sürümde çalışan SAP, Logo veya Mikro bağlantısı yoktur. Demo dosyalarını gerçek sisteme yazmayın.

Özel sürümde her sistem için bir çeviri katmanı gerekir. Firma kimliği, müşteri ve malzeme kodu, tesis, satış organizasyonu, ölçü birimi, teslim ve fiyat koşulları onaylı ana veriden eşleştirilmelidir. Tarayıcıdan gelen toplam, fiyat, izin ve durum bilgisine güvenilmez. Sunucu fiyatı yeniden hesaplar. Vergi, kredi, marj, kanal ve onay kontrolü sunucuda tekrarlanır. Onaydan sonra değişiklikte önceki onay iptal edilir.

İlk testte firma ortamında yalnız karşılaştırma yapın. Teklif numarası ile sipariş numarası ayrı tutulur. Yetkili kişi göndermeden müşteri iletişimi kurulmaz. Müşteri kabulü, yetki ve mükerrerlik kontrolü olmadan sipariş açılmaz. Denetim günlüğüne sürüm, kaynak ve onay kaydı eklenir.
