#ifndef DECISION_H
#define DECISION_H

#include "option.h"

#define MAX_OPTIONS 5

// Bir kararın temel bilgilerini tutan yapı
typedef struct {
    char title[100];
    char description[300];

    Option options[MAX_OPTIONS];
    int optionCount;
} Decision;

// Karara yeni bir alternatif ekler.
// Basariliysa 1, basarisizsa 0 dondurur.
int addOption(Decision *decision, const char *name);

/*
// Belirtilen indeksteki alternatifi siler.
// Basariliysa 1, basarisizsa 0 dondurur.*/
int removeOption(Decision *decision, int index);

// Bir alternatifin adini degistirir.
// Basariliysa 1, basarisizsa 0 dondurur.
int editOption(Decision *decision, int index, const char *newName);

// Yeni bir kararin temel bilgilerini olusturur.
// Basariliysa 1, basarisizsa 0 dondurur.
int initDecision(Decision *decision, const char *title,
                 const char *description);
#endif
