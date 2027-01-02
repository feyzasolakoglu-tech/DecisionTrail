
#ifndef COLLECTION_H
#define COLLECTION_H

#include "decision.h"

#define MAX_DECISIONS 20


typedef struct {
    Decision decisions[MAX_DECISIONS];
    int count;
} DecisionCollection;

// Karar koleksiyonunu bos olarak baslatir.
int initCollection(DecisionCollection *collection);

// Koleksiyona yeni karar ekler.
int addDecision(DecisionCollection *collection, const Decision *decision);

// Belirtilen indeksteki karari siler.
int removeDecision(DecisionCollection *collection, int index);

// Belirtilen indeksteki kararin adresini dondurur.
Decision *getDecision(DecisionCollection *collection, int index);
#endif
