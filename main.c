
#include <stdio.h>
#include "core/decision.h"

int main(void)
{
    // Bir karar ve uc alternatif olusturuyoruz.
    Decision decision = {
        "Hafta sonu ne yapsam?",
        "Hafta sonu icin bir plan secmek istiyorum.",
        {
            {"Evde kalmak"},
            {"Sinemaya gitmek"},
            {"Arkadaslarla bulusmak"}
        },
        3
    };


    // Karara yeni bir alternatif ekle
    if (addOption(&decision, "Parkta yuruyus yapmak"))
    {
        printf("Yeni alternatif eklendi!\n\n");
    }
    else
    {
        printf("Alternatif eklenemedi!\n\n");
    }


    // Besinci alternatifi eklemeyi dene.
    if (addOption(&decision, "Kitap okumak"))
    {
        printf("Besinci alternatif eklendi!\n");
    }

    // Altinci alternatifi eklemeyi dene.
    if (addOption(&decision, "Muzeye gitmek"))
    {
        printf("Altinci alternatif eklendi!\n");
    }
    else
    {
        printf("Altinci alternatif eklenemedi! Dizi dolu.\n");
    }


    printf("Karar: %s\n", decision.title);
    printf("Aciklama: %s\n", decision.description);

    printf("\nAlternatifler:\n");

    for (int i = 0; i < decision.optionCount; i++)
    {
        printf("%d. %s\n", i + 1, decision.options[i].name);
    }

    return 0;
}
