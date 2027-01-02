#include <stddef.h>
#include "collection.h"


// Karar koleksiyonunu başlatır
int initCollection(DecisionCollection *collection)
{
    if (collection == NULL)
    {
        return 0;
    }

    collection->count = 0;

    return 1;
}

int addDecision(DecisionCollection *collection, const Decision *decision)
{
    // Gecersiz adres kontrolu.
    if (collection == NULL || decision == NULL)
    {
        return 0;
    }

    if (collection->count < 0 ||
        collection->count >= MAX_DECISIONS)
    {
        return 0;
    }

    if (decision->title[0] == '\0' ||
        decision->optionCount < 0 ||
        decision->optionCount > MAX_OPTIONS)
    {
        return 0;
    }

    // Karari koleksiyondaki siradaki yere kopyala.
    collection->decisions[collection->count] = *decision;

    // Karar sayisini artir.
    collection->count++;

    return 1;
}
