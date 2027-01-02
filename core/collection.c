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


int removeDecision(DecisionCollection *collection, int index)
{
    if (collection == NULL)
    {
        return 0;
    }

    if (collection->count < 0 ||
        collection->count > MAX_DECISIONS ||
        index < 0 ||
        index >= collection->count)
    {
        return 0;
    }

    for (int i = index; i < collection->count - 1; i++)
    {
        collection->decisions[i] = collection->decisions[i + 1];
    }

    collection->count--;

    return 1;
}


Decision *getDecision(DecisionCollection *collection, int index)
{
    if (collection == NULL)
    {
        return NULL;
    }

    if (collection->count < 0 ||
        collection->count > MAX_DECISIONS ||
        index < 0 ||
        index >= collection->count)
    {
        return NULL;
    }

    // Istenen kararin adresini dondur.
    return &collection->decisions[index];
}

