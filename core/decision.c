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