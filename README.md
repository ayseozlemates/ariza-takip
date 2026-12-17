# Arıza Takip

React Native ve Expo Router kullanılarak geliştirilmiş teknik destek ve arıza takip uygulaması.

## Özellikler

- **Ana Ekran (`/`)**: Arıza Listesi ve Yeni Arıza ekranlarına geçiş.
- **Arıza Listesi (`/tickets`)**: `TicketCard` bileşeni ile kayıtların listelenmesi ve durum rozetleri (_Bekliyor_, _İşlemde_, _Çözüldü_).
- **Arıza Detayı (`/ariza/[id]`)**: Seçilen kaydın detayları, geri dönüş ve bulunamayan ID'ler için kontrollü bilgilendirme ekranı.
- **Yeni Arıza (`/new-ticket`)**: Başlık ve konum alanlarıyla taslak kayıt oluşturma.

## Çalıştırma

```bash
npm install
npx expo start
```
