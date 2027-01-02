
#include <stdio.h>
#include <string.h>
#include <assert.h>
#include "../core/collection.h"

int main(void)
{
    DecisionCollection collection;
    Decision firstDecision;
    Decision secondDecision;

    // TEST 1: Bos koleksiyon olusturma.
    assert(initCollection(&collection) == 1);
    assert(collection.count == 0);

    // TEST 2: Ilk karari ekleme.
    assert(initDecision(&firstDecision,
                        "Hafta sonu ne yapsam?",
                        "Bir plan secmek istiyorum.") == 1);

    assert(addOption(&firstDecision, "Evde kalmak") == 1);
    assert(addOption(&firstDecision, "Sinemaya gitmek") == 1);

    assert(addDecision(&collection, &firstDecision) == 1);

    // TEST 3: Ikinci karari ekleme.
    assert(initDecision(&secondDecision,
                        "Telefon almali miyim?",
                        "Telefonumu degistirmeyi dusunuyorum.") == 1);

    assert(addOption(&secondDecision, "Yeni telefon almak") == 1);
    assert(addOption(&secondDecision, "Beklemek") == 1);

    assert(addDecision(&collection, &secondDecision) == 1);

    // Koleksiyonda iki karar olmali.
    assert(collection.count == 2);

    // TEST 4: Ikinci karari bulma.
    Decision *found = getDecision(&collection, 1);

    assert(found != NULL);
    assert(strcmp(found->title, "Telefon almali miyim?") == 0);
    assert(found->optionCount == 2);

    // TEST 5: Ilk karari silme.
    assert(removeDecision(&collection, 0) == 1);
    assert(collection.count == 1);

    // !!! Ikinci karar artik index 0'da olmali.
    found = getDecision(&collection, 0);

    assert(found != NULL);
    assert(strcmp(found->title, "Telefon almali miyim?") == 0);

    // TEST 6: Gecersiz indeksler reddedilmeli.
    assert(getDecision(&collection, 5) == NULL);
    assert(removeDecision(&collection, 5) == 0);

    // Gecersiz silme karar sayisini degistirmemeli.
    assert(collection.count == 1);

    printf("Tum koleksiyon testleri basarili!\n");

    return 0;
}
