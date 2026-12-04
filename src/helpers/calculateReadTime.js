export function calculateReadTime(amountOfWords) {
    if (amountOfWords === 0) return 0;
    //aantal woorden delen door 100 en dat maal 0.3 voor de tijd in minuten.
    const minutes = (amountOfWords / 100) * 0.3;
    //geeft altijd een waarde van minimaal 1 mee (bijvoorbeeld als er hele lange woorden achter elkaar geplaatst zijn) en rond af naar boven.
    return Math.max(1, Math.ceil(minutes));
}

export function countWords(text){
    //als de tekst leeg is, woordcount 0 meegeven
    if (!text) return 0;

    //verwijderen van spaties, tabs en enters zodat hij alleen de woorden telt
    const cleanedText = text.trim();
    //als de gebruiker alleen veel keer op enter gedrukt heeft, dan meegeven dat de tekst uit 0 woorden bestaat.
    if (cleanedText === "") return 0;

    //splitsen van de tekst op basis van dubbele spaties, tabs en enters. daarna een length die de lengte telt en meegeeft.
    return cleanedText.split(/\s+/).length;
}

export default calculateReadTime;