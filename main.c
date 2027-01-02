
#include <stdio.h>
#include "core/decision.h"
#include "core/collection.h"

int main(void)
{
    
    // Yeni bir karar olusturuyoruz.
    Decision decision;

    if (initDecision(&decision,
                     "Hafta sonu ne yapsam?",
                     "Hafta sonu icin bir plan secmek istiyorum."))
    {
        printf("Karar basariyla olusturuldu!\n");
    }
    else
    {
        printf("Karar olusturulamadi!\n");
        return 1;
    }

    // Karara ilk uc alternatifi ekliyoruz.
    addOption(&decision, "Evde kalmak");
    addOption(&decision, "Sinemaya gitmek");
    addOption(&decision, "Arkadaslarla bulusmak");



    // 2. Kararin temel bilgilerini yazdiriyoruz.
    printf("Karar: %s\n", decision.title);
    printf("Aciklama: %s\n\n", decision.description);

    // 3. Dorduncu alternatifi eklemeyi deniyoruz.
    if (addOption(&decision, "Parkta yuruyus yapmak"))
    {
        printf("Dorduncu alternatif eklendi!\n");
    }
    else
    {
        printf("Alternatif eklenemedi!\n");
    }

    // 4. Besinci alternatifi eklemeyi deniyoruz.
    if (addOption(&decision, "Kitap okumak"))
    {
        printf("Besinci alternatif eklendi!\n");
    }
    else
    {
        printf("Besinci alternatif eklenemedi!\n");
    }

    // 5. Dizi doluyken altinci alternatifi deniyoruz.
    if (addOption(&decision, "Muzeye gitmek"))
    {
        printf("Altinci alternatif eklendi!\n");
    }
    else
    {
        printf("Altinci alternatif eklenemedi! Dizi dolu.\n");
    }

    // 6. Ikinci alternatifi siliyoruz.
    if (removeOption(&decision, 1))
    {
        printf("Ikinci alternatif silindi!\n");
    }
    else
    {
        printf("Alternatif silinemedi!\n");
    }

    // 7. Gecersiz indeksle silme islemini test ediyoruz.
    if (removeOption(&decision, 10))
    {
        printf("Alternatif silindi!\n");
    }
    else
    {
        printf("Gecersiz indeks! Alternatif silinemedi.\n");
    }

    // 8. Dorduncu alternatifin adini degistiriyoruz.
    if (editOption(&decision, 3, "Roman okumak"))
    {
        printf("Alternatif guncellendi!\n");
    }
    else
    {
        printf("Alternatif guncellenemedi!\n");
    }

    // 9. Son alternatif listesini yazdiriyoruz.
    printf("\n--- GUNCEL ALTERNATIFLER ---\n");

    for (int i = 0; i < decision.optionCount; i++)
    {
        printf("%d. %s\n", i + 1, decision.options[i].name);
    }


    // Kararlarimizi saklayacagimiz koleksiyonu olustur.
    DecisionCollection collection;

    initCollection(&collection);

    // Ilk kararimizi koleksiyona ekle.
    addDecision(&collection, &decision);

    // Ikinci bir karar olustur.
    Decision secondDecision;

    if (initDecision(&secondDecision,
                     "Yeni telefon almali miyim?",
                     "Mevcut telefonumu degistirmeyi dusunuyorum."))
    {
        addOption(&secondDecision, "Yeni telefon almak");
        addOption(&secondDecision, "Eski telefonla devam etmek");

        addDecision(&collection, &secondDecision);
    }

    // Koleksiyonumuzdaki kararlari listele.
    printf("\n--- KARAR KOLEKSIYONU ---\n");
    printf("Toplam karar: %d\n", collection.count);

    for (int i = 0; i < collection.count; i++)
    {
        printf("%d. %s\n", i + 1,
               collection.decisions[i].title);
    }


    // Koleksiyondaki ilk karari siliyoruz
    printf("\n--- KARAR SILME TESTI ---\n");

    if (removeDecision(&collection, 0))
    {
        printf("Ilk karar silindi!\n");
    }
    else
    {
        printf("Karar silinemedi!\n");
    }

    printf("Kalan karar sayisi: %d\n", collection.count);

    for (int i = 0; i < collection.count; i++)
    {
        printf("%d. %s\n", i + 1,
               collection.decisions[i].title);
    }


    // Koleksiyondaki ilk karari bul.
    printf("\n--- KARAR BULMA TESTI ---\n");

    Decision *found = getDecision(&collection, 0);

    if (found != NULL)
    {
        printf("Bulunan karar: %s\n", found->title);
    }
    else
    {
        printf("Karar bulunamadi!\n");
    }

// Gecersiz indeks testi.
Decision *invalid = getDecision(&collection, 5);

if (invalid == NULL)
{
    printf("Gecersiz indeks reddedildi!\n");
}
else
{
    printf("HATA: Gecersiz karar bulundu!\n");
}


    // Koleksiyondaki telefon kararini duzenliyoruz.
    printf("\n--- KARAR DUZENLEME TESTI ---\n");

    Decision *toEdit = getDecision(&collection, 0);

    if (toEdit != NULL)
    {
        printf("Eski baslik: %s\n", toEdit->title);

        if (editDecision(
                toEdit,
                "Telefonumu simdi mi degistirmeliyim?",
                "Butcemi ve telefonumun durumunu degerlendirmek istiyorum."))
        {
            printf("Karar basariyla guncellendi!\n");
            printf("Yeni baslik: %s\n", toEdit->title);
            printf("Yeni aciklama: %s\n", toEdit->description);

            printf("Alternatif sayisi: %d\n", toEdit->optionCount);

            for (int i = 0; i < toEdit->optionCount; i++)
            {
                printf("%d. %s\n", i + 1, toEdit->options[i].name);
            }
        }
    }

    
    // Kullanicinin alternatif secimini test ediyoruz.
    printf("\n--- ALTERNATIF SECME TESTI ---\n");

    if (toEdit != NULL)
    {
        if (selectOption(toEdit, 1))
        {
            printf("Secim basariyla kaydedildi!\n");

            printf("Secilen indeks: %d\n",
                   toEdit->selectedOptionIndex);

            printf("Secilen alternatif: %s\n",
                   toEdit->options[toEdit->selectedOptionIndex].name);
        }
        else
        {
            printf("Secim yapilamadi!\n");
        }
    }

    
    return 0;
}
