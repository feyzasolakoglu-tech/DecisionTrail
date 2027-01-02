
#include <stdio.h>
#include <string.h>
#include <assert.h>
#include "../core/decision.h"

int main(void)
{
    Decision decision;

    // TEST 1: Yeni karar oluşturma
    assert(initDecision(&decision,
                        "Telefon almali miyim?",
                        "Telefonumu degistirmeyi dusunuyorum.") == 1);

    assert(decision.optionCount == 0);
    assert(decision.selectedOptionIndex == -1);

    // TEST 2: Alternatif ekleme
    assert(addOption(&decision, "Yeni telefon almak") == 1);
    assert(addOption(&decision, "Beklemek") == 1);

    assert(decision.optionCount == 2);

    // TEST 3: Karar bilgilerini duzenleme.
    assert(editDecision(&decision,
                        "Telefonumu degistirmeli miyim?",
                        "Butcemi degerlendirmek istiyorum.") == 1);

    assert(strcmp(decision.title,
                  "Telefonumu degistirmeli miyim?") == 0);

    // Duzenlemeden sonra alternatifler korunmali.
    assert(decision.optionCount == 2);
    assert(strcmp(decision.options[1].name, "Beklemek") == 0);

    // TEST 4: Bos baslik reddedilmeli.
    assert(editDecision(&decision, "", "Yeni aciklama") == 0);

    // Gecersiz guncelleme eski basligi bozmamali.
    assert(strcmp(decision.title,
                  "Telefonumu degistirmeli miyim?") == 0);

    
    // TEST 5: Alternatif adini duzenleme.
    assert(editOption(&decision, 1, "Biraz beklemek") == 1);
    assert(strcmp(decision.options[1].name, "Biraz beklemek") == 0);

    // TEST 6: Alternatif kapasitesi.
    assert(addOption(&decision, "Secenek 3") == 1);
    assert(addOption(&decision, "Secenek 4") == 1);
    assert(addOption(&decision, "Secenek 5") == 1);

    assert(decision.optionCount == 5);

    // Altinci alternatif reddedilmeli.
    assert(addOption(&decision, "Secenek 6") == 0);
    assert(decision.optionCount == 5);

    // TEST 7: Gecersiz alternatif silme.
    assert(removeOption(&decision, 10) == 0);
    assert(decision.optionCount == 5);

    // TEST 8: Gecersiz alternatif secimi.
    assert(selectOption(&decision, 10) == 0);
    assert(decision.selectedOptionIndex == -1);
              
    printf("Tum karar yonetimi testleri basarili!\n");

    return 0;
}
