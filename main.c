
#include <stdio.h>
#include "core/decision.h"

int main(void)
{
    // Ilk karar nesnemizi olusturuyoruz.
    Decision decision = {
        "Hafta sonu ne yapsam?",
        "Evde kalmak veya disari cikmak"
    };

    // Kararin bilgilerini ekrana yazdiriyoruz.
    printf("Karar: %s\n", decision.title);
    printf("Aciklama: %s\n", decision.description);

    return 0;
}
