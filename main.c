
#include <stdio.h>
#include "core/decision.h"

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

    // Bos baslikla karar olusturmayi deniyoruz.
Decision invalidDecision;

if (initDecision(&invalidDecision, "", "Deneme aciklamasi"))
{
    printf("HATA: Bos baslik kabul edildi!\n");
}
else
{
    printf("Bos baslik reddedildi! Test basarili.\n");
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

    return 0;
}
