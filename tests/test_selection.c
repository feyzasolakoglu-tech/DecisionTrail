
#include <stdio.h>
#include <string.h>
#include <assert.h>
#include "../core/decision.h"

int main(void)
{
    Decision decision;

    // TEST 1: Secili alternatifi silmek.
    assert(initDecision(&decision, "Bugun ne yapsam?", "Test karari") == 1);

    assert(addOption(&decision, "Evde kalmak") == 1);
    assert(addOption(&decision, "Kitap okumak") == 1);
    assert(addOption(&decision, "Spor yapmak") == 1);

    // Üçüncü alternatifi sec
    assert(selectOption(&decision, 2) == 1);
    assert(decision.selectedOptionIndex == 2);

    // Secili alternatifi sil
    assert(removeOption(&decision, 2) == 1);

    // Secim sifirlanmali.
    assert(decision.selectedOptionIndex == -1);
    assert(decision.optionCount == 2);


    // TEST 2: Secili alternatiften oncekini silmek
    assert(initDecision(&decision, "Bugun ne yapsam?", "Test karari") == 1);

    assert(addOption(&decision, "Evde kalmak") == 1);
    assert(addOption(&decision, "Kitap okumak") == 1);
    assert(addOption(&decision, "Spor yapmak") == 1);

    // Ucuncu alternatifi seç
    assert(selectOption(&decision, 2) == 1);

    // Ikinci alternatifi sil
    assert(removeOption(&decision, 1) == 1);

    // Spor yapmak artik index 1'de olmalı
    assert(decision.selectedOptionIndex == 1);
    assert(strcmp(decision.options[1].name, "Spor yapmak") == 0);


    // TEST 3: Secili alternatiften sonrakini silmek.
    assert(initDecision(&decision, "Bugun ne yapsam?", "Test karari") == 1);

    assert(addOption(&decision, "Evde kalmak") == 1);
    assert(addOption(&decision, "Kitap okumak") == 1);
    assert(addOption(&decision, "Spor yapmak") == 1);

    // Ikinci alternatifi seç
    assert(selectOption(&decision, 1) == 1);

    // Ucuncu alternatifi sil
    assert(removeOption(&decision, 2) == 1);

    // Kitap okumak hala index 1'de olmalı
    assert(decision.selectedOptionIndex == 1);
    assert(strcmp(decision.options[1].name, "Kitap okumak") == 0);


    printf("Tum secim silme testleri basarili!\n");

    return 0;
}
