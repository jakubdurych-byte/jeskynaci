/**
 * Automatické sezónní téma pro Jeskyňáčky
 * Podle aktuálního měsíce v roce vybere roční období a nastaví atribut data-season na <html>.
 * Spouští se v <head> ještě před vykreslením stránky, takže barvy neprobliknou.
 *
 * Roční období:
 * - Jaro   (spring): březen – květen   (3–5)
 * - Léto   (summer): červen – srpen    (6–8)
 * - Podzim (autumn): září – listopad   (9–11)
 * - Zima   (winter): prosinec – únor   (12, 1, 2)
 */
(function () {
    const VALID_SEASONS = ['spring', 'summer', 'autumn', 'winter'];

    function detectSeason(date) {
        const month = date.getMonth() + 1; // 1 = leden ... 12 = prosinec
        if (month >= 3 && month <= 5) return 'spring';
        if (month >= 6 && month <= 8) return 'summer';
        if (month >= 9 && month <= 11) return 'autumn';
        return 'winter';
    }

    function getActiveSeason() {
        try {
            const param = new URLSearchParams(window.location.search).get('season');
            if (param && VALID_SEASONS.includes(param.toLowerCase())) {
                return param.toLowerCase();
            }
        } catch (e) {
            // ignorovat případnou chybu URLSearchParams
        }
        return detectSeason(new Date());
    }

    const season = getActiveSeason();
    const root = document.documentElement;
    root.classList.add('js');
    root.setAttribute('data-season', season);
    window.JESKYNACCI_SEASON = season;
})();
