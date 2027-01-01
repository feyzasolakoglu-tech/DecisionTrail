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


