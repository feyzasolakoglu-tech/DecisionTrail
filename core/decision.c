#include <string.h>
#include "decision.h"

//bir karara yeni alternatif ekler
int addOption(Decision *decision, const char *name) {
if(decision==NULL || name==NULL || name[0]=='\0') {
    return 0;
}

if(decision->optionCount<0 || decision->optionCount>=MAX_OPTIONS) {
    return 0;
}

// yeni alternatifin adı diziye sıgıyor mu?
if (strlen(name) >= sizeof(decision->options[0].name))
{
    return 0;
}

strcpy(decision->options[decision->optionCount].name, name);

decision->optionCount++;
return 1;
}


 // Bir kararın belirtilen indeksindeki alternatifi siler.
int removeOption(Decision *decision, int index)
{
    // Karar gecerli mi?
    if (decision == NULL)
    {
        return 0;
    }

    // Indeks gecerli mi?
    if (index < 0 || index >= decision->optionCount)
    {
        return 0;
    }

    // Silinen elemandan sonrakileri bir sola kaydir.
    for (int i = index; i < decision->optionCount - 1; i++)
    {
        decision->options[i] = decision->options[i + 1];
    }

    // Alternatif sayisini bir azalt.
    decision->optionCount--;

    // Silinen alternatif seciliyse secimi sifirla.
    if (decision->selectedOptionIndex == index)
    {
        decision->selectedOptionIndex = -1;
    }
    // Secili alternatif sola kaydiysa indeksini guncelle.
    else if (decision->selectedOptionIndex > index)
    {
        decision->selectedOptionIndex--;
    }

    return 1;
}


 // Bir alternatifin adini degistirir.
int editOption(Decision *decision, int index, const char *newName)
{
    if (decision == NULL || newName == NULL || newName[0] == '\0')
    {
        return 0;
    }

    if (index < 0 || index >= decision->optionCount)
    {
        return 0;
    }

    if (strlen(newName) >= sizeof(decision->options[0].name))
    {
        return 0;
    }

    strcpy(decision->options[index].name, newName);

    return 1;
}


 // Yeni bir karar olusturur.
int initDecision(Decision *decision, const char *title,
                 const char *description)
{
    if (decision == NULL || title == NULL || description == NULL)
    {
        return 0;
    }

    if (title[0] == '\0')
    {
        return 0;
    }

    if (strlen(title) >= sizeof(decision->title))
    {
        return 0;
    }

    if (strlen(description) >= sizeof(decision->description))
    {
        return 0;
    }

    // Baslik ve aciklamayi kaydet.
    strcpy(decision->title, title);
    strcpy(decision->description, description);

    // Yeni kararin henuz alternatifi yok.
    decision->optionCount = 0;
    decision->selectedOptionIndex = -1;
    return 1;
}

int editDecision(Decision *decision, const char *newTitle, const char *newDescription) {

    if(decision==NULL || newTitle==NULL || newDescription==NULL) {
        return 0;
    }

    if(newTitle[0]=='\0') {
        return 0;
    }

    if(strlen(newTitle)>=sizeof(decision->title) || strlen(newDescription)>=sizeof(decision->description)) {
       return 0; 
    }

    strcpy(decision->title, newTitle);
    strcpy(decision->description, newDescription);

    return 1;
}

int selectOption(Decision *decision, int index) {

if(decision==NULL) {
    return 0;
}

if(decision->optionCount<0 || decision->optionCount > MAX_OPTIONS || index<0 || index>=decision->optionCount) {
    return 0;
}

decision->selectedOptionIndex=index;
return 1;
}

