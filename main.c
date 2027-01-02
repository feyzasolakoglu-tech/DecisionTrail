
#include <stdio.h>
#include "core/collection.h"

int main(void)
{
    DecisionCollection collection;
    Decision decision;

    // Karar koleksiyonunu baslat.
    if (!initCollection(&collection))
    {
        return 1;
    }

    // Yeni bir karar olustur.
    if (!initDecision(&decision,
                      "Hafta sonu ne yapsam?",
                      "Hafta sonu icin plan yapmak istiyorum."))
    {
        return 1;
    }

    // Kararin alternatiflerini ekle.
    if (!addOption(&decision, "Evde dinlenmek") ||
        !addOption(&decision, "Arkadaslarla bulusmak"))
    {
        return 1;
    }

    // Ikinci alternatifi sec.
    if (!selectOption(&decision, 1))
    {
        return 1;
    }

    // Karari koleksiyona ekle.
    if (!addDecision(&collection, &decision))
    {
        return 1;
    }

    // Kaydedilen karara ulas.
    Decision *savedDecision = getDecision(&collection, 0);

    if (savedDecision == NULL)
    {
        return 1;
    }

    // Kararin bilgilerini goster.
    printf("--- DECISIONTRAIL ---\n");
    printf("Karar: %s\n", savedDecision->title);

    printf("\nAlternatifler:\n");

    for (int i = 0; i < savedDecision->optionCount; i++)
    {
        printf("%d. %s\n", i + 1,
               savedDecision->options[i].name);
    }

    printf("\nSecilen yol: %s\n",
           savedDecision->options[savedDecision->selectedOptionIndex].name);

    printf("Toplam karar: %d\n", collection.count);

    return 0;
}
