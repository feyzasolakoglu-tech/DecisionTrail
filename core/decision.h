#ifndef DECISION_H
#define DECISION_H

#include "option.h"
#include "priority.h"

#define MAX_OPTIONS 5

// Bir kararın temel bilgilerini tutan yapı
typedef struct {
    char title[100];
    char description[300];

    Option options[MAX_OPTIONS];
    int optionCount;

    int selectedOptionIndex;


    Priority priorities[MAX_PRIORITIES];
    int priorityCount;

} Decision;

// Karara yeni bir alternatif ekler.

int addOption(Decision *decision, const char *name);


// Belirtilen indeksteki alternatifi siler.
int removeOption(Decision *decision, int index);

// Bir alternatifin adini degistirir.
int editOption(Decision *decision, int index, const char *newName);

// Yeni bir kararin temel bilgilerini olusturur.
int initDecision(Decision *decision, const char *title,
                 const char *description);
// Kararın başlığını ve açıklamasını gunceller.
int editDecision(Decision *decision,
                 const char *newTitle,
                 const char *newDescription);

 // Kullanicinin sectigi alternatifi kaydeder.
int selectOption(Decision *decision, int index);

// Karara yeni bir oncelik ekler.
int addPriority(Decision *decision, const char *name, int importance);
#endif
