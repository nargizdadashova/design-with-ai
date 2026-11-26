# Eleştiri Listesi

Her maddeyi **0, 1 veya 2** ile puanlayın: 0 = yok/kötü, 1 = kısmen, 2 = iyi. En yüksek puan 20'dir.

AI'ın kendi raporuna güvenmeyin; ekranlara **siz** bakın.

| # | Madde | Tur 1 | Tur 2 | Tur 3 |
| --- | --- | --- | --- | --- |
| 1 | **Hiyerarşi:** Her ekranda gözün ilk gittiği tek bir şey var. |1| 2| |
| 2 | **Ana aksiyon:** Her ekranda ne yapmam gerektiği 2 saniyede belli. | 0| 2| |
| 3 | **Kontrast:** Metinler **iki temada da** rahat okunuyor (4.5:1, [kontrol et](https://webaim.org/resources/contrastchecker/)). |1|1 | |
| 4 | **Renk:** Gri tonlar taşıyor; vurgu rengi sadece seçili / güncel olanda. |1 |1 | |
| 5 | **Tipografi:** Tek aile, en fazla 5 boyut, rakamlar sütunda hizalı. |2| | |
| 6 | **Boşluk:** Ait olan şeyler yakın, gruplar arası nefes alıyor. |2| 1| |
| 7 | **Tıklama ve durumlar:** Butonlar rahat tıklanır (ana buton ≥ 44px); hover, odak ve boş/hata durumları var. |1| 1| |
| 8 | **Form:** Alanların görünür etiketi var, hata durumu düşünülmüş. |1|1 | |
| 9 | **Özgünlük:** "AI yaptı" belli değil (gradient, emoji ikon, her şey ortalı vb. yok). | 1| 2| |
| 10 | **Persona:** Bu tasarım DESIGN.md'deki kişiye gerçekten uygun. || | |
| | **Toplam (20)** | | | |

## Tur 3: Hedefli geri bildirim

Tur 2'de en düşük puan alan 3 madde için AI'a **somut** geri bildirim verin.

| ❌ Belirsiz | ✅ Hedefli |
| --- | --- |
| "Daha güzel yap." | "Listede tarih kaybolmuş; tarihi ilk sütuna al, değeri 15px medium, gün adını soluk yaz." |
| "Daha modern olsun." | "Gölgeleri kaldır; derinliği panel → inset katmanı ve 1px çizgiyle ver." |
| "Buton kötü." | "Kayıt butonu açık temada vurgu renginde ve 3.1:1; --btn rengine al, 44px yap, formun sağ altına koy." |

Yazdığınız geri bildirimler:

1. kat planinda butun masalar degil bos masalar gorunsun 
2. acik modda renkler gri degil daha koyu renk yap vurgulari belirgin yap,rezerve et buttonu daha belirgin renkde temayla uyumlu olsun(soft renk tercih et)
3. rezarvasyonlarim kisminda soyle olsun degistirme secenegi olsun ayni rezarvasyon ayni saat ama mesela zemin kata gecmek isteyen olursa ona degistire bilsin


## Tur 3: Skill'e işleyin

Bu turda öğrendiğiniz en az **2 kuralı** `skills/ui-design/SKILL.md` dosyasının en altındaki **Team learnings** bölümüne yazın (Kural / Neden / Örnek). Sonra AI'a skill'i yeniden okutup `round-3/index.html`'i üretin.

Böylece bir dahaki sefere aynı hatayı düzeltmenize gerek kalmaz: skill artık sizin zevkinizi biliyor.
