#ifndef PRIORITY_H
#define PRIORITY_H
#define MAX_PRIORITIES 5

// Kullanicinin karar verirken onemsedigi kriter.
typedef struct {
    char name[100];
    int importance;
} Priority;

#endif
