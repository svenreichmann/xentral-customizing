  // Jeder neue Eintrag wird einfach als weiteres Objekt in dieses Array eingetragen.
  // direction folgt der Namenskonvention der JSON-Dateien, z. B. "[Shopware >> Connect]" oder "[Connect >> Xentral]".
  //
  // type steuert, was in der Spalte "Typ/Richtung" angezeigt wird:
  //   - "json" (Standard, auch wenn type weggelassen wird): zeigt "Flow" + Zeilenumbruch + direction
  //   - "sql": zeigt "SQL Bericht"
  //   - "php": zeigt "Customizing"
  const flows = [
    {
      direction: "[Shopware >> Connect]",
      title: "Nur Bestellungen mit offenem Lieferstatus übergeben",
      customer: "Pokéviert e.K.",
      productiveLink: "https://app.productive.io/45369-xentral-erp-software-gmbh/d/deal/4073981/services",
      zendeskLink: "https://xentral.zendesk.com/agent/tickets/303059",
      funktionsbeschreibung: "Bevor Bestellungen aus dem angebundenen Shopware-Shop an Xentral Connect übergeben werden, prüft dieser automatisierte Ablauf zusätzlich, wie weit die Lieferung jeder Bestellung bereits fortgeschritten ist. Nur Bestellungen, deren Lieferung noch nicht angestoßen wurde, werden für die Übergabe vorgemerkt. Bestellungen, die bereits ganz oder teilweise versendet, retourniert oder storniert wurden, bleiben außen vor und werden kein zweites Mal aufgegriffen. Der Ablauf ergänzt die bestehenden Abrufkriterien automatisch im Hintergrund, bei jeder Übergabe, ganz ohne manuelles Zutun. So kommen bei Xentral Connect ausschließlich die Bestellungen an, die tatsächlich noch bearbeitet werden müssen.",
      mehrwert: "Shopware unterscheidet den Lieferstatus einer Bestellung als eigenständigen Wert, unabhängig vom Bestell- und Zahlstatus. Diese Genauigkeit lässt sich direkt nutzen: Xentral Connect übernimmt ausschließlich Bestellungen, die wirklich noch offen sind. Bestellungen, die im Shop schon abgeschlossen, teilweise versendet oder außerhalb von Xentral erledigt wurden, tauchen im Auftragswesen erst gar nicht mehr auf. Das Lager arbeitet dadurch nur die Fälle ab, die wirklich noch Aufmerksamkeit brauchen, ohne doppelte Einträge, ohne Nachsortieren, ohne Rückfragen, welche Bestellung schon raus ist. Gerade wenn mehrere Kanäle oder ein externer Dienstleister ins Spiel kommen, bleibt die Auftragsampel damit verlässlich und die Übersicht im Tagesgeschäft erhalten.",
      pitchOneLiner: "Xentral Connect übernimmt aus deinem Shopware-Shop nur die Bestellungen, die wirklich noch offen sind, alles andere bleibt draußen.",
      pitchText: "Kennst du das? Im Shop sind Bestellungen längst raus, aber bei Xentral tauchen sie trotzdem noch als offen auf. Jemand muss von Hand prüfen, was schon erledigt ist und was noch drauf wartet, verpackt zu werden. Mit Xentral Connect für Shopware passiert das nicht mehr. Der Abgleich prüft bei jeder Übergabe automatisch den Lieferstatus jeder Bestellung und lässt nur die durch, die wirklich noch offen sind. Schon versendete, retournierte oder stornierte Bestellungen kommen gar nicht erst bei Xentral an. Dein Team sieht auf einen Blick, was heute wirklich zu tun ist, ohne Nachsortieren, ohne Rückfragen im Lager. Das spart Zeit an jedem einzelnen Arbeitstag.",
      objections: [
        { einwand: "Wir nutzen schon den Standard-Connector für Shopware.", antwort: "Genau der bleibt bestehen. Dieser Ablauf ergänzt ihn nur um einen zusätzlichen Filter, ohne dass sich am bestehenden Setup etwas ändert." },
        { einwand: "Reicht nicht auch der normale Bestellstatus?", antwort: "Der Bestellstatus sagt nichts darüber aus, ob schon versendet wurde. Erst der eigenständige Lieferstatus aus Shopware macht die Unterscheidung möglich." }
      ]
    },
    {
      direction: "[Connect >> Shopify]",
      title: "PDF-Dokumente automatisch an Shopify übergeben",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Sobald ein neues Bild- oder Dokumentmedium zu einem Produkt in Xentral hinzugefügt wird, prüft dieser automatisierte Ablauf, ob es sich um ein PDF-Dokument handelt, zum Beispiel ein Datenblatt oder eine Bedienungsanleitung. Ist das der Fall, wird geprüft, ob das Dokument in Shopify schon hinterlegt ist. Neue Dokumente werden automatisch hochgeladen, vorhandene werden erkannt und nicht doppelt übertragen. Je nachdem, ob es sich um ein Hauptprodukt oder eine Variante handelt, wird der Dokumentlink anschließend am richtigen Produkt in Shopify hinterlegt, sodass er dort direkt angezeigt werden kann. Bilder oder andere Dateitypen werden von diesem Ablauf nicht angefasst.",
      mehrwert: "Produktdatenblätter, Bedienungsanleitungen oder Sicherheitsdatenblätter liegen häufig in Xentral, müssen im Shop aber separat gepflegt werden, damit Kund:innen sie herunterladen können. Mit diesem Ablauf entfällt der doppelte Pflegeaufwand: Sobald ein PDF in Xentral hinterlegt wird, steht es automatisch auch im Shopify-Shop zum Download bereit, korrekt am Haupt- oder Variantenprodukt. Das reduziert veraltete oder fehlende Downloads im Shop und sorgt dafür, dass Kund:innen immer die aktuelle Version des Dokuments finden, ohne dass jemand manuell nachpflegen muss.",
      pitchOneLiner: "Neues Datenblatt in Xentral hochgeladen, direkt im Shopify-Shop zum Download bereit, ganz ohne Zusatzaufwand.",
      pitchText: "Kennst du das? Ein neues Datenblatt oder eine Anleitung landet in Xentral, aber im Shop taucht sie erst auf, wenn sie jemand manuell hochlädt. Bis dahin sucht dein Kunde vergeblich nach der PDF-Datei. Mit Xentral Connect für Shopify passiert das automatisch: Sobald ein PDF am Produkt in Xentral hängt, wird es geprüft, hochgeladen und direkt am richtigen Produkt in Shopify hinterlegt, egal ob Haupt- oder Variantenprodukt. Bereits vorhandene Dokumente werden erkannt und nicht doppelt hochgeladen. Deine Kund:innen finden ihre Unterlagen immer aktuell und du sparst dir das manuelle Nachpflegen im Shop.",
      objections: []
    },
    {
      direction: "[Connect >> Shopify]",
      title: "Stücklisten von JIT-Produkten in Shopify anzeigen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Für Produkte, die aus mehreren Einzelteilen just-in-time zusammengestellt werden, ermittelt dieser automatisierte Ablauf nach jeder Produktaktualisierung in Xentral die vollständige Stückliste mit allen Bestandteilen und deren Mengen. Diese Liste wird automatisch aufbereitet und in ein Shopify-Feld am jeweiligen Produkt geschrieben. So steht im Shop jederzeit aktuell, aus welchen Komponenten sich ein zusammengestelltes Produkt zusammensetzt. Produkte ohne Stückliste bleiben von diesem Ablauf unberührt.",
      mehrwert: "Bei just-in-time zusammengestellten Produkten, zum Beispiel Sets oder individuell konfigurierten Artikeln, wissen Kund:innen im Shop oft nicht genau, was tatsächlich im Paket enthalten ist. Weil die Stückliste automatisch aus Xentral in ein Shopify-Feld übertragen wird, ist die Zusammensetzung immer korrekt und aktuell hinterlegt, ohne dass Vertrieb oder Content-Team die Angaben von Hand im Shop pflegen müssen. Das reduziert Rückfragen zum Lieferumfang und sorgt für weniger Retouren durch falsche Erwartungen.",
      pitchOneLiner: "Was in einem JIT-Produkt steckt, sieht dein Kunde im Shop immer korrekt, ganz ohne manuelle Pflege.",
      pitchText: "Kennst du das? Ein Set aus mehreren Teilen wird in Xentral fertig konfiguriert, aber im Shop steht nirgends genau, was drinsteckt. Also fragt der Kunde nach oder schickt das Paket zurück, weil die Erwartung nicht gepasst hat. Mit Xentral Connect für Shopify wird die komplette Stückliste, jedes Teil mit Menge, automatisch aus Xentral gezogen und direkt am Produkt im Shop hinterlegt. Ändert sich die Zusammensetzung, zieht der Shop automatisch nach. Niemand im Team muss die Angaben von Hand nachtragen, und deine Kund:innen wissen vor dem Kauf genau, was sie bekommen.",
      objections: []
    },
    {
      direction: "[Connect >> Shopify]",
      title: "Zusätzliche Variantenbilder im Hauptprodukt zeigen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Wird einer Produktvariante in Xentral ein weiteres Bild hinzugefügt, das nicht das erste Hauptbild ist, überträgt dieser automatisierte Ablauf es zusätzlich in die Bildergalerie des übergeordneten Hauptprodukts bei Shopify. So sehen Kund:innen auf der Hauptproduktseite auch Fotos, die ursprünglich nur einer bestimmten Variante zugeordnet waren, zum Beispiel einer bestimmten Farbe. Bereits vorhandene Bilder werden erkannt und nicht doppelt hochgeladen, das erste Bild jeder Variante bleibt unangetastet.",
      mehrwert: "Kund:innen entscheiden sich häufig schon auf der Hauptproduktseite für oder gegen einen Kauf, bevor sie überhaupt eine Variante ausgewählt haben. Wenn zusätzliche Variantenbilder automatisch auch im Hauptprodukt erscheinen, wirkt die Produktseite von Anfang an vollständiger und überzeugender, ohne dass jemand Bilder manuell zwischen Varianten und Hauptprodukt kopieren muss. Das spart Zeit bei der Produktpflege und sorgt für ein einheitlicheres Bild im Shop.",
      pitchOneLiner: "Zusätzliche Variantenbilder landen automatisch auch im Hauptprodukt, deine Produktseite wirkt von Anfang an vollständig.",
      pitchText: "Kennst du das? Du lädst in Xentral schöne zusätzliche Fotos zu einer bestimmten Farbvariante hoch, aber auf der Hauptproduktseite im Shop sieht der Kunde davon nichts, weil die Bilder nur an der Variante hängen. Mit Xentral Connect für Shopify werden zusätzliche Variantenbilder automatisch auch in die Bildergalerie des Hauptprodukts übernommen. Bereits hochgeladene Bilder werden erkannt und nicht doppelt eingefügt. Deine Produktseite wirkt dadurch von Anfang an vollständiger, ohne dass du Bilder manuell zwischen Varianten und Hauptprodukt hin- und herkopierst. Gerade bei Farb- oder Materialvarianten macht das direkt einen besseren ersten Eindruck.",
      objections: []
    },
    {
      direction: "[Connect >> Shopify]",
      title: "Bestandsmeldung für JIT-Produkte aus Halbfertigware korrigieren",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bei Produkten, die aus mehreren Teilen just-in-time zusammengebaut werden, prüft dieser automatisierte Ablauf vor jeder Bestandsmeldung an Shopify, ob eine der benötigten Komponenten eine Halbfertigware ist. Ist das der Fall, wird nicht der Bestand des fertigen Produkts an Shopify gemeldet, sondern der tatsächlich verfügbare Bestand dieser Halbfertigware. Dieser Wert ersetzt automatisch die ursprünglich berechnete Menge für den passenden Lagerort in Shopify. Produkte ohne eine solche Komponente werden von diesem Ablauf nicht verändert.",
      mehrwert: "Bei just-in-time zusammengebauten Produkten liegt oft kein fertiges Stück auf Lager, sondern nur die Halbfertigware, aus der bei Bedarf zusammengebaut wird. Würde Shopify den Bestand des fertigen Produkts melden, stünde dort fälschlicherweise „nicht verfügbar“, obwohl noch produziert und verkauft werden könnte. Weil dieser Ablauf stattdessen den Bestand der Halbfertigware an Shopify meldet, bleibt das Produkt im Shop korrekt verkäuflich, solange noch Halbfertigware vorhanden ist. Das verhindert entgangene Verkäufe durch eine falsch gemeldete Verfügbarkeit, ganz ohne manuelles Nachjustieren des Bestands.",
      pitchOneLiner: "Xentral meldet bei JIT-Produkten den Bestand der Halbfertigware an Shopify, damit dein Shop nicht fälschlich „ausverkauft“ zeigt.",
      pitchText: "Kennst du das? Ein Produkt wird erst bei Bestellung aus einer Halbfertigware zusammengebaut, im Lager liegt also kein fertiges Stück. Trotzdem zeigt der Shop „nicht verfügbar“, weil er nur auf den Bestand des fertigen Produkts schaut. Mit Xentral Connect für Shopify passiert das nicht mehr: Erkennt der Ablauf, dass ein Produkt aus einer Halbfertigware gebaut wird, meldet er stattdessen deren Bestand an Shopify. Das Produkt bleibt verkäuflich, solange noch Halbfertigware da ist. Du verlierst keine Verkäufe durch eine falsch gemeldete Verfügbarkeit, und niemand muss den Bestand von Hand nachjustieren.",
      objections: []
    },
    {
      direction: "[Xentral]",
      title: "Versandkosten für Angebote per Klick neu berechnen",
      customer: "ANY DI GmbH",
      productiveLink: "https://app.productive.io/45369-xentral-erp-software-gmbh/d/deal/3530716/services",
      zendeskLink: "https://xentral.zendesk.com/agent/tickets/293211",
      funktionsbeschreibung: "Über eine eigene Schaltfläche auf einem Angebot in Xentral lässt sich die Versandkostenposition mit einem Klick automatisch neu berechnen. Der Ablauf ermittelt zunächst, ob die Lieferung nach Deutschland oder in ein anderes EU-Land geht, und bezieht anschließend den Netto-Warenwert des Angebots ein. Je nach Bestellwert und Zielland wird ein passender, gestaffelter Versandkostensatz angewendet, größere Bestellungen zahlen dabei anteilig weniger. Das Ergebnis wird direkt als Versandkostenposition im Angebot hinterlegt, entweder durch Aktualisieren einer bereits vorhandenen Position oder durch Anlage einer neuen. Bestellungen außerhalb von Deutschland und der EU werden von diesem Ablauf nicht berechnet.",
      mehrwert: "Versandkosten für Angebote nach Land und Bestellwert von Hand zu kalkulieren kostet Zeit und ist fehleranfällig, insbesondere wenn dabei gestaffelte Prozentsätze berücksichtigt werden müssen. Mit einem Klick auf die Schaltfläche im Angebot übernimmt Xentral diese Berechnung zuverlässig und nach denselben Regeln, unabhängig davon, wer im Team das Angebot gerade bearbeitet. Das sorgt für einheitliche, nachvollziehbare Versandkosten in allen Angeboten und verhindert, dass durch manuelle Rechenfehler zu wenig oder zu viel Versand berechnet wird.",
      pitchOneLiner: "Versandkosten fürs Angebot berechnest du nicht mehr selbst, ein Klick auf die Schaltfläche reicht.",
      pitchText: "Kennst du das? Bei jedem Angebot musst du erst nachschauen, welcher Versandkostensatz für das Zielland und den Bestellwert gilt, und das dann von Hand ausrechnen. Das kostet Zeit und irgendwann schleicht sich ein Rechenfehler ein. Mit dieser Schaltfläche in Xentral passiert das automatisch: Ein Klick, und die Versandkosten werden nach Land und Netto-Bestellwert korrekt berechnet und direkt im Angebot hinterlegt. Egal wer im Team das Angebot erstellt, das Ergebnis ist immer nach denselben Regeln berechnet. Das spart Zeit bei jedem einzelnen Angebot und sorgt für saubere, einheitliche Versandkosten.",
      objections: []
    },
    {
      direction: "[Xentral]",
      title: "Versandprodukt automatisch an gewählte Versandart anpassen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Wird bei einem Auftrag in Xentral die Versandart geändert, prüft dieser Ablauf, ob im Auftrag noch die allgemeine Versandkostenposition hinterlegt ist, die beim Anlegen automatisch vergeben wird. Ist das der Fall, ersetzt der Ablauf sie durch das Versandprodukt, das zur tatsächlich gewählten Versandart passt, inklusive der passenden Einkaufspreise für diese Versandart. Menge, Preis, Steuersatz und Rabatt der ursprünglichen Position werden dabei unverändert übernommen. Findet sich kein passender Einkaufspreis für das neue Versandprodukt, wird die Position nicht getauscht.",
      mehrwert: "Ohne diesen Ablauf bleibt im Auftrag oft ein allgemeines Versandprodukt stehen, selbst wenn längst eine bestimmte Versandart wie ein bestimmter Paketdienst gewählt wurde. Dadurch stimmen Kostenauswertungen und Margenberechnung je Versandart nicht mehr, weil die tatsächlichen Versandkosten nicht dem richtigen Produkt zugeordnet sind. Weil dieser Ablauf automatisch das passende Versandprodukt samt Einkaufspreis einträgt, sobald sich die Versandart ändert, bleiben Kostenauswertungen je Versandart korrekt, ohne dass jemand die Position von Hand austauschen muss.",
      pitchOneLiner: "Ändert sich die Versandart im Auftrag, tauscht Xentral automatisch die passende Versandkostenposition ein.",
      pitchText: "Kennst du das? Ein Auftrag wird mit einer allgemeinen Versandkostenposition angelegt, später wählt jemand eine bestimmte Versandart aus, aber die Position im Auftrag bleibt die alte, allgemeine. Am Monatsende stimmen die Versandkosten je Versandart dann nicht mehr. Mit diesem Ablauf in Xentral passiert das nicht mehr: Sobald sich die Versandart am Auftrag ändert, wird die passende Versandkostenposition samt korrektem Einkaufspreis automatisch eingetragen, Menge, Preis und Steuersatz bleiben dabei erhalten. Deine Kostenauswertung je Versandart stimmt dadurch wieder, ganz ohne manuelles Nacharbeiten im Auftrag.",
      objections: []
    },
    {
      direction: "[Connect >> Xentral]",
      title: "Kostenlose Versandposition aus Bestellung entfernen",
      customer: "Horl",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Nach der Zuordnung einer Bestellung prüft dieser automatisierte Ablauf, ob die ermittelten Versandkosten exakt 0 Euro betragen. Ist das der Fall, wird die Versandkostenposition vollständig aus der Bestellung entfernt, anstatt sie mit dem Wert 0 an Xentral zu übergeben. Bestellungen mit tatsächlichen Versandkosten bleiben von diesem Ablauf unberührt.",
      mehrwert: "Die Xentral-API akzeptiert keine Versandkostenposition mit dem Wert null. Ohne diesen Ablauf würde die Übergabe einer Bestellung mit kostenlosem Versand deshalb fehlschlagen. Weil die leere Versandkostenposition automatisch entfernt wird, kommen auch Bestellungen mit Gratisversand zuverlässig bei Xentral an, ohne dass jemand die Übergabe manuell nachbearbeiten muss.",
      pitchOneLiner: "Bestellungen mit kostenlosem Versand kommen jetzt zuverlässig bei Xentral an, ganz ohne Fehlermeldung.",
      pitchText: "Kennst du das? Ein Kunde bekommt kostenlosen Versand, aber die Bestellung bleibt bei der Übergabe an Xentral hängen, weil das System mit einer Versandkostenposition von 0 Euro nichts anfangen kann. Mit diesem Ablauf passiert das nicht mehr. Sobald die Versandkosten bei 0 Euro liegen, wird die Position automatisch aus der Bestellung entfernt, bevor sie bei Xentral ankommt. Bestellungen mit echten Versandkosten laufen wie gewohnt weiter. Dein Team muss keine hängengebliebenen Bestellungen mehr von Hand nachbearbeiten, nur weil der Versand für den Kunden nichts gekostet hat.",
      objections: [
        { einwand: "Wir bieten selten kostenlosen Versand an, brauchen wir das wirklich?", antwort: "Sobald auch nur eine Aktion oder ein Schwellenwert für Gratisversand existiert, verhindert dieser Ablauf, dass genau diese Bestellungen an der Übergabe scheitern." },
        { einwand: "Könnte die Versandkostenposition nicht einfach auf 0 gesetzt werden?", antwort: "Die Xentral-API akzeptiert keinen Null-Wert für Versandkosten. Die Position muss deshalb entfernt statt auf 0 gesetzt werden." }
      ]
    },
    {
      direction: "[Shopware >> Xentral]",
      title: "Versandkostenpositionen mit Netto-Wert 0 automatisch entfernen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Nach der Zuordnung einer Bestellung aus Shopware durchläuft dieser automatisierte Ablauf alle Versandkostenpositionen der Bestellung. Für jede Position wird geprüft, ob der Netto-Warenwert exakt 0 beträgt. Ist das der Fall, wird genau diese Versandkostenposition aus der Bestellung entfernt, alle anderen Positionen bleiben unverändert erhalten.",
      mehrwert: "Bestellungen können mehrere Versandkostenpositionen enthalten, von denen einzelne durch Rabattaktionen oder besondere Konditionen einen Netto-Wert von 0 aufweisen. Weil dieser Ablauf gezielt nur die betroffenen Positionen entfernt und nicht die gesamte Versandkostenstruktur, bleiben korrekte Versandkosten in der Bestellung erhalten, während wertlose Leerpositionen gar nicht erst in Xentral ankommen. Das hält die Auftragsübersicht sauber, ohne dass jemand einzelne Positionen von Hand aussortieren muss.",
      pitchOneLiner: "Wertlose Versandkostenpositionen filtert Xentral automatisch heraus, bevor sie deine Aufträge unübersichtlich machen.",
      pitchText: "Kennst du das? Eine Bestellung aus Shopware hat mehrere Versandkostenpositionen, aber eine davon steht mit einem Netto-Wert von 0 im Auftrag, obwohl sie inhaltlich gar nichts mehr aussagt. Mit diesem Ablauf für Shopware passiert das nicht mehr. Jede Versandkostenposition der Bestellung wird automatisch geprüft, und sobald der Netto-Wert bei 0 liegt, verschwindet genau diese Position aus dem Auftrag. Positionen mit echten Versandkosten bleiben unangetastet. Deine Aufträge zeigen dadurch nur noch Versandkosten, die auch tatsächlich etwas bedeuten, ganz ohne manuelles Aufräumen im Nachhinein.",
      objections: [
        { einwand: "Reicht es nicht, alle Versandkostenpositionen zu entfernen?", antwort: "Nein, dann würden auch echte Versandkosten verschwinden. Der Ablauf prüft deshalb jede Position einzeln und entfernt nur die, deren Netto-Wert bei 0 liegt." }
      ]
    },
    {
      direction: "[Connect >> Xentral]",
      title: "Unbekannte Artikelnummer automatisch als neuen Artikel in Xentral anlegen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Vor der Zuordnung einer Bestellung prüft dieser automatisierte Ablauf für jede Bestellposition, ob die Artikelnummer aus dem Shop bereits als Artikel in Xentral existiert. Ist das nicht der Fall, wird automatisch ein neuer Artikel angelegt, mit der Artikelnummer, dem Namen und der Beschreibung aus der Bestellung, als Lagerartikel und dem passenden Projekt zugeordnet. Fehlt eine Artikelbeschreibung, wird ersatzweise der Platzhalter „XXX“ hinterlegt. Optional lässt sich über einen Parameter ein Xentral-Tag hinterlegen, mit dem automatisch angelegte Artikel zusätzlich gekennzeichnet werden. Existiert der Artikel bereits, greift der Ablauf nicht ein.",
      mehrwert: "Ohne hinterlegten Artikel in Xentral kann eine Bestellung nicht übergeben werden. Bislang musste dafür jemand händisch prüfen, welche Artikelnummern aus dem Shop in Xentral fehlen, und sie einzeln nachpflegen, bevor die Bestellung weiterlaufen konnte. Weil dieser Ablauf fehlende Artikel automatisch mit den Daten aus der Bestellung anlegt, kommen auch Bestellungen mit bisher unbekannten Artikelnummern direkt durch. Das optionale Tag macht automatisch angelegte Artikel im Nachgang leicht auffindbar, falls die Stammdaten später noch manuell ergänzt werden sollen.",
      pitchOneLiner: "Unbekannte Artikelnummern legt Xentral automatisch als Artikel an, statt die Bestellung hängen zu lassen.",
      pitchText: "Kennst du das? Eine Bestellung kommt rein, aber die Artikelnummer aus dem Shop existiert in Xentral noch nicht. Die Bestellung bleibt liegen, bis jemand den Artikel von Hand nachträgt. Mit diesem Ablauf passiert das nicht mehr. Fehlt ein Artikel in Xentral, wird er automatisch mit Nummer, Name und Beschreibung aus der Bestellung angelegt, direkt als Lagerartikel im richtigen Projekt. Ein optionales Tag markiert automatisch angelegte Artikel, damit dein Team sie später leicht wiederfindet und bei Bedarf vervollständigen kann. Bestellungen mit neuen Artikelnummern laufen dadurch sofort weiter, ganz ohne manuelles Nachpflegen.",
      objections: [
        { einwand: "Sind die automatisch angelegten Artikel dann nicht unvollständig?", antwort: "Sie enthalten Nummer, Name und Beschreibung aus der Bestellung und lassen sich über das optionale Tag jederzeit gezielt wiederfinden, um Stammdaten später zu ergänzen." },
        { einwand: "Was passiert, wenn die Artikelbeschreibung im Shop fehlt?", antwort: "Dann setzt der Ablauf automatisch den Platzhalter „XXX“, damit der Artikel trotzdem vollständig angelegt werden kann." }
      ]
    },
    {
      direction: "[Amazon >> Connect]",
      title: "Unbekannte Amazon-Artikelnummer automatisch als neuen Artikel in Xentral anlegen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Vor der Zuordnung einer Amazon-Bestellung prüft dieser automatisierte Ablauf für jede Bestellposition zunächst, ob die Amazon-Artikelnummer bereits als externe Referenz oder als Artikelnummer in Xentral hinterlegt ist. Ist keine der beiden Prüfungen erfolgreich, wird automatisch ein neuer Artikel angelegt, mit der Amazon-Artikelnummer, dem Produkttitel und der ASIN als Beschreibung, als Lagerartikel im über einen Parameter festgelegten Projekt. Optional lässt sich zusätzlich ein Xentral-Tag hinterlegen, mit dem automatisch angelegte Artikel gekennzeichnet werden. Ist keine Projekt-ID hinterlegt, bricht der Ablauf kontrolliert mit einer Fehlermeldung ab.",
      mehrwert: "Bei Amazon-Bestellungen kann ein Artikel in Xentral entweder über die Artikelnummer oder über eine hinterlegte externe Referenz bereits bekannt sein. Dieser Ablauf prüft beide Wege, bevor er von einer wirklich unbekannten Artikelnummer ausgeht, und verhindert so, dass bereits verknüpfte Artikel versehentlich doppelt angelegt werden. Für tatsächlich neue Artikelnummern liefert die ASIN als automatische Beschreibung sofort einen eindeutigen Bezug zum Amazon-Angebot. Das erspart die manuelle Prüfung und Anlage neuer Artikel bei jeder Amazon-Bestellung mit bisher unbekannter Artikelnummer.",
      pitchOneLiner: "Unbekannte Amazon-Artikelnummern legt Xentral automatisch als Artikel an, inklusive ASIN zur eindeutigen Zuordnung.",
      pitchText: "Kennst du das? Eine Amazon-Bestellung kommt rein, aber die Artikelnummer ist weder als Artikel noch als externe Referenz in Xentral hinterlegt. Bisher musste dann jemand von Hand prüfen und den Artikel nachtragen. Mit diesem Ablauf für Amazon passiert das automatisch. Erst wird geprüft, ob der Artikel über eine externe Referenz oder die Artikelnummer schon bekannt ist. Ist beides nicht der Fall, legt Xentral den Artikel selbstständig an, mit Produkttitel und ASIN als Beschreibung, direkt im richtigen Projekt. Ein optionales Tag markiert automatisch angelegte Artikel für die spätere Nachbearbeitung. Amazon-Bestellungen mit neuen Artikelnummern laufen dadurch ohne Verzögerung weiter.",
      objections: [
        { einwand: "Warum wird zweimal geprüft, ob der Artikel bekannt ist?", antwort: "Amazon-Artikel können entweder direkt über die Artikelnummer oder über eine hinterlegte externe Referenz verknüpft sein. Beide Wege werden geprüft, damit kein bereits verknüpfter Artikel versehentlich doppelt angelegt wird." },
        { einwand: "Was passiert ohne hinterlegte Projekt-ID?", antwort: "Dann bricht der Ablauf kontrolliert mit einer Fehlermeldung ab, statt einen Artikel ohne gültiges Projekt anzulegen." }
      ]
    },
    {
      direction: "[Connect >> Xentral]",
      title: "Fehlende oder unbekannte Artikelnummer durch Dummy-Artikel ersetzen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Vor der Zuordnung einer Bestellung prüft dieser automatisierte Ablauf für jede Bestellposition, ob eine Artikelnummer aus dem Shop überhaupt vorhanden ist und, falls ja, ob dazu ein Artikel in Xentral existiert. Fehlt die Artikelnummer oder existiert kein passender Artikel in Xentral, wird die Position durch einen über einen Parameter definierten Dummy-Artikel ersetzt. Ist der Artikel bekannt, bleibt die Position unverändert.",
      mehrwert: "Ohne hinterlegten Artikel bricht die Übergabe einer Bestellung an Xentral mit der Fehlermeldung ab, dass kein Artikel mit dieser Nummer gefunden wurde. Weil dieser Ablauf fehlende und unbekannte Artikelnummern automatisch durch einen festgelegten Dummy-Artikel ersetzt, laufen auch solche Bestellungen zuverlässig durch, ohne dass jemand die Übergabe manuell nachbearbeiten oder den passenden Artikel händisch heraussuchen muss.",
      pitchOneLiner: "Fehlt eine Artikelnummer oder ist sie unbekannt, springt Xentral automatisch auf einen Dummy-Artikel um.",
      pitchText: "Kennst du das? Eine Bestellung hat gar keine Artikelnummer oder eine, die es in Xentral nicht gibt, und die Übergabe bricht mit der Meldung ab, dass kein Artikel gefunden wurde. Mit diesem Ablauf passiert das nicht mehr. Fehlt die Artikelnummer oder ist sie unbekannt, wird die Position automatisch durch einen von dir festgelegten Dummy-Artikel ersetzt. Ist die Artikelnummer bekannt, bleibt die Position unangetastet. Bestellungen mit fehlenden oder unbekannten Artikelnummern laufen dadurch trotzdem durch, und dein Team muss keine abgebrochenen Übergaben mehr von Hand nachbearbeiten.",
      objections: [
        { einwand: "Verschwindet dadurch nicht Information über den ursprünglichen Artikel?", antwort: "Die ursprüngliche Artikelnummer bleibt in der Shop-Bestellung selbst erhalten, nur für die Übergabe an Xentral wird sie durch den Dummy-Artikel ersetzt." }
      ]
    },
    {
      direction: "[Amazon >> Connect]",
      title: "Unbekannte Amazon-Artikelnummer durch Dummy-Artikel ersetzen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Vor der Zuordnung einer Amazon-Bestellung prüft dieser automatisierte Ablauf für jede Bestellposition, ob die Amazon-Artikelnummer bereits als externe Referenz oder als Artikelnummer in Xentral hinterlegt ist. Ist keine der beiden Prüfungen erfolgreich, wird die Artikelnummer der Position durch einen über einen Parameter definierten Dummy-Artikel ersetzt. Ist der Artikel über einen der beiden Wege bekannt, bleibt die Position unverändert.",
      mehrwert: "Bei Amazon-Bestellungen kann ein Artikel entweder über die Artikelnummer oder über eine externe Referenz mit Xentral verknüpft sein. Dieser Ablauf prüft beide Wege, bevor er eine Artikelnummer als unbekannt einstuft und durch den festgelegten Dummy-Artikel ersetzt. Dadurch scheitert die Übergabe einer Amazon-Bestellung nicht mehr an einer Artikelnummer, die zwar nicht direkt, aber über eine externe Referenz durchaus bekannt ist, und wirklich unbekannte Artikelnummern blockieren die Bestellung trotzdem nicht.",
      pitchOneLiner: "Unbekannte Amazon-Artikelnummern ersetzt Xentral automatisch durch einen Dummy-Artikel, echte Zuordnungen bleiben unangetastet.",
      pitchText: "Kennst du das? Eine Amazon-Bestellung bleibt hängen, weil die Artikelnummer in Xentral nicht bekannt ist, obwohl der Artikel eigentlich über eine externe Referenz längst verknüpft ist. Mit diesem Ablauf für Amazon passiert das nicht mehr. Erst wird geprüft, ob der Artikel über eine externe Referenz oder die Artikelnummer bekannt ist. Ist beides nicht der Fall, ersetzt Xentral die Artikelnummer automatisch durch einen von dir festgelegten Dummy-Artikel. Ist der Artikel bekannt, bleibt die Position unverändert. Amazon-Bestellungen mit wirklich unbekannten Artikelnummern laufen dadurch trotzdem durch, ohne dass jemand sie von Hand nachbearbeiten muss.",
      objections: [
        { einwand: "Wie unterscheidet sich das vom generellen Dummy-SKU-Ablauf für andere Shops?", antwort: "Bei Amazon wird zusätzlich die externe Referenz geprüft, weil Artikel dort auch ohne identische Artikelnummer bereits verknüpft sein können." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Trinkgeld-Position aus Shopify auf festen Xentral-Artikel mappen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Nach der Zuordnung einer Bestellung durchsucht dieser automatisierte Ablauf alle Bestellpositionen nach einer Trinkgeld-Position, erkennbar am Produktnamen „Tip“ ohne hinterlegte Artikelnummer. Wird eine solche Position gefunden, erhält sie automatisch die über einen Parameter festgelegte Artikelnummer eines eigens dafür angelegten Trinkgeld-Artikels in Xentral. Bestellungen ohne Trinkgeld-Position bleiben von diesem Ablauf unberührt.",
      mehrwert: "Trinkgeld-Positionen aus Shopify besitzen von sich aus keine Artikelnummer und würden die Übergabe einer Bestellung an Xentral deshalb blockieren. Weil dieser Ablauf die Trinkgeld-Position automatisch erkennt und auf einen festen, dafür angelegten Artikel in Xentral mappt, kommen auch Bestellungen mit Trinkgeld zuverlässig durch, und das Trinkgeld selbst lässt sich in Xentral sauber auswerten, statt in einer fehlgeschlagenen Übergabe unterzugehen.",
      pitchOneLiner: "Trinkgeld aus Shopify landet automatisch auf einem festen Artikel in Xentral, statt die Bestellung zu blockieren.",
      pitchText: "Kennst du das? Ein Kunde gibt im Shopify-Checkout Trinkgeld, aber diese Position hat keine Artikelnummer und lässt die Übergabe an Xentral scheitern. Mit diesem Ablauf passiert das nicht mehr. Erkennt der Ablauf eine Trinkgeld-Position ohne Artikelnummer, ordnet er sie automatisch einem von dir festgelegten Trinkgeld-Artikel in Xentral zu. Alle anderen Positionen bleiben unverändert. Bestellungen mit Trinkgeld laufen dadurch genauso zuverlässig durch wie alle anderen, und du kannst das Trinkgeld in Xentral sauber auswerten, statt jede betroffene Bestellung von Hand zu retten.",
      objections: [
        { einwand: "Muss der Trinkgeld-Artikel in Xentral schon existieren?", antwort: "Ja, der Ablauf setzt nur die hinterlegte Artikelnummer ein. Der passende Artikel dafür muss vorher einmal in Xentral angelegt werden." }
      ]
    },
    {
      type: "sql",
      title: "Verfügbare Menge für Stücklisten- und JIT-Produkte berechnen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Dieser SQL-Bericht ermittelt direkt aus der Xentral-Datenbank, wie viele Einheiten eines Stücklisten- oder JIT-Produkts aktuell tatsächlich zusammengebaut werden könnten. Für jede benötigte Komponente wird deren Lagerbestand um bereits reservierte Mengen und um Mengen reduziert, die in laufenden Produktionsaufträgen gebunden sind. Die verbleibende verfügbare Menge je Komponente wird durch den jeweiligen Bedarf pro Stück geteilt, und die kleinste dieser Komponentenmengen bestimmt die insgesamt produzierbare Stücklistenmenge. Der Bericht listet zusätzlich alle Komponenten einzeln mit Bestand, Reservierung und laufender Produktion auf.",
      mehrwert: "Ob ein Stücklisten- oder JIT-Produkt aktuell verkauft werden kann, hängt vom knappsten Bauteil ab, nicht vom Bestand des fertigen Produkts, das oft gar nicht auf Lager liegt. Ohne diesen Bericht müsste jemand für jede Komponente einzeln Bestand, Reservierungen und laufende Produktion abgleichen, um die tatsächlich mögliche Stückzahl zu ermitteln. Weil der Bericht diese Rechnung für jede Komponente automatisch durchführt und die produzierbare Menge auf einen Blick ausgibt, lassen sich Verkaufsfähigkeit und Nachbestellbedarf für zusammengesetzte Produkte sofort einschätzen, ohne manuelle Abstimmung zwischen Lager, Produktion und Vertrieb.",
      pitchOneLiner: "Wie viele Sets du aktuell wirklich bauen kannst, zeigt dir dieser Bericht auf einen Blick, komponentengenau.",
      pitchText: "Kennst du das? Ein Set aus mehreren Teilen gilt im System als verfügbar, aber in Wahrheit fehlt eine einzelne Komponente, weil sie längst reserviert oder in Produktion gebunden ist. Erst beim Zusammenbau fällt das auf. Mit diesem Bericht passiert das nicht mehr. Für jede Komponente rechnet er Bestand, Reservierungen und laufende Produktion gegen, und die knappste Komponente bestimmt, wie viele Sets tatsächlich produzierbar sind. Du siehst sofort, wo der Engpass liegt und wie viele Einheiten du wirklich zusagen kannst. Nachbestellungen für Komponenten planst du dadurch gezielt, statt erst beim gescheiterten Zusammenbau zu merken, dass etwas fehlt.",
      objections: [
        { einwand: "Reicht nicht der Lagerbestand des fertigen Produkts als Kennzahl?", antwort: "Bei Stücklisten- und JIT-Produkten liegt oft kein fertiges Stück auf Lager. Erst der Blick auf jede einzelne Komponente zeigt, wie viele Einheiten wirklich zusammengebaut werden können." }
      ]
    },
    {
      type: "sql",
      title: "Lagerreichweite und Fehlmenge je Artikel berechnen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Dieser SQL-Bericht wertet je Artikel direkt in der Xentral-Datenbank Bestand, Reservierungen, offene Bestellungen und Verkäufe der letzten 14 Tage aus, getrennt nach Amazon-Lager und eigenem Lager. Daraus berechnet er die aktuelle Lagerreichweite in Monaten je Kanal, den anhand eines hinterlegten oder pauschal festgelegten Ziel-Vorrats in Monaten benötigten Sollbestand sowie die daraus resultierende Fehlmenge. Zusätzlich ermittelt er speziell für Amazon die fehlende Menge bis zu einer über einen Parameter definierten Ziel-Reichweite.",
      mehrwert: "Ohne diesen Bericht müsste für jeden Artikel einzeln zusammengetragen werden, wie viel Bestand an welchem Lagerort liegt, wie schnell er sich verkauft und wie viel bereits nachbestellt wurde, um eine fundierte Nachbestellentscheidung zu treffen. Weil der Bericht Bestand, Verkaufsgeschwindigkeit und offene Bestellungen je Artikel und Kanal automatisch zusammenführt, zeigt er auf einen Blick, welche Artikel unter die gewünschte Lagerreichweite fallen und wie viele Einheiten fehlen. Die separate Betrachtung von Amazon-Lager und eigenem Lager macht dabei sichtbar, wo genau der Engpass entsteht, statt nur einen Gesamtbestand auszuweisen.",
      pitchOneLiner: "Welche Artikel bald knapp werden, zeigt dir dieser Bericht, getrennt nach Amazon und eigenem Lager.",
      pitchText: "Kennst du das? Ein Artikel verkauft sich gut, aber ob der Bestand für die nächsten Wochen reicht, weißt du erst, wenn du Lagerbestand, Verkaufszahlen und offene Bestellungen mühsam von Hand zusammenrechnest. Mit diesem Bericht passiert das automatisch. Er zeigt dir je Artikel die aktuelle Lagerreichweite in Monaten, getrennt nach Amazon und eigenem Lager, und rechnet direkt aus, wie viele Einheiten bis zu deinem gewünschten Ziel-Vorrat fehlen. Für Amazon bekommst du zusätzlich die exakte Fehlmenge bis zu deiner Wunsch-Reichweite. Nachbestellungen planst du dadurch vorausschauend, bevor ein Artikel tatsächlich ausgeht.",
      objections: [
        { einwand: "Warum wird zwischen Amazon und eigenem Lager unterschieden?", antwort: "Verkaufsgeschwindigkeit und Bestandssituation unterscheiden sich je Kanal oft deutlich. Erst die getrennte Betrachtung zeigt, ob z. B. gezielt Amazon-Lager nachgeliefert werden muss." }
      ]
    },
    {
      type: "sql",
      title: "Dateianhänge einer Kundenadresse auf einen Blick",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Dieser SQL-Bericht listet direkt aus der Xentral-Datenbank alle Dateien auf, die über ein Stichwort als Anhang einer Adresse verknüpft sind. Zu jeder Datei zeigt er Dateinummer, Titel, Beschreibung und Löschstatus zusammen mit der Kundennummer und dem Namen der zugehörigen Adresse.",
      mehrwert: "Ohne diesen Bericht lässt sich nur direkt in der jeweiligen Adresse in Xentral nachsehen, welche Dateien dort hinterlegt sind, Adresse für Adresse einzeln. Weil der Bericht alle Datei-Adresse-Zuordnungen gesammelt ausgibt, inklusive Löschstatus, lässt sich in einer einzigen Übersicht prüfen, welche Dokumente zu welchem Kunden gehören und ob dabei bereits gelöschte Dateien noch als verknüpft geführt werden.",
      pitchOneLiner: "Welche Dateien zu welchem Kunden gehören, siehst du in einer einzigen Übersicht, statt Adresse für Adresse nachzuschauen.",
      pitchText: "Kennst du das? Ein Dokument soll einem bestimmten Kunden zugeordnet sein, aber ob die Verknüpfung wirklich stimmt, lässt sich nur in der einzelnen Adresse in Xentral nachprüfen. Bei vielen Kunden wird das schnell mühsam. Mit diesem Bericht bekommst du alle Datei-Adresse-Zuordnungen auf einen Blick, mit Dateinummer, Titel, Beschreibung, Löschstatus und der zugehörigen Kundennummer. So findest du sofort, welche Dokumente bei welchem Kunden hinterlegt sind, und erkennst auch gelöschte Dateien, die noch als verknüpft geführt werden. Das macht die Dateiverwaltung über viele Kunden hinweg deutlich übersichtlicher, ganz ohne Adresse für Adresse zu prüfen.",
      objections: [
        { einwand: "Warum auch gelöschte Dateien anzeigen?", antwort: "So lässt sich erkennen, ob eine Verknüpfung trotz Löschung noch besteht, und bei Bedarf gezielt aufräumen." }
      ]
    },
    {
      type: "sql",
      title: "Offene Posten (OPOS) zu einem beliebigen Stichtag ermitteln",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Dieser SQL-Bericht rekonstruiert direkt aus der Xentral-Datenbank den Zahlungsstatus aller Rechnungen zu einem frei wählbaren Stichtag. Er wertet dafür Zahlungseingänge, Zahlungsausgänge, Gutschriften und Rechnungsprotokolle bis zu diesem Datum aus und ermittelt je Rechnung den offenen Betrag, den Zahlungsstatus, eventuelle Teilzahlungen mit Datum, die verwendete Zahlungsart sowie den Status des zugehörigen Auftrags. Über Parameter lassen sich Zeitraum, Projekt, Kundennummer und Belegnummer eingrenzen, vollständig bezahlte Rechnungen werden automatisch ausgeblendet.",
      mehrwert: "Xentral zeigt den aktuellen Zahlungsstatus einer Rechnung, aber nicht ohne Weiteres, wie der Stand zu einem beliebigen Datum in der Vergangenheit war, etwa zum Monats- oder Quartalsende. Weil dieser Bericht Zahlungseingänge, Zahlungsausgänge und Gutschriften bis zu einem gewählten Stichtag zurückrechnet, lässt sich der historische Offene-Posten-Stand jederzeit nachvollziehen, inklusive Teilzahlungen und Zahlungsart. Das erspart die manuelle Rekonstruktion des Zahlungsstands für Monatsabschlüsse, Mahnwesen oder Rückfragen zu einzelnen Kunden.",
      pitchOneLiner: "Offene Rechnungen zu jedem beliebigen Stichtag, nicht nur zu heute, siehst du mit diesem Bericht auf einen Blick.",
      pitchText: "Kennst du das? Für den Monatsabschluss brauchst du die offenen Posten zum Stichtag, aber Xentral zeigt dir nur den heutigen Zahlungsstatus. Also rechnest du Zahlungseingänge und Gutschriften von Hand zurück, Rechnung für Rechnung. Mit diesem Bericht passiert das automatisch. Du gibst einen Stichtag ein, optional gefiltert nach Projekt, Kunde oder Belegnummer, und bekommst je Rechnung den offenen Betrag, Zahlungsstatus, Teilzahlungen mit Datum und die genutzte Zahlungsart. Vollständig bezahlte Rechnungen blendet der Bericht automatisch aus. Monatsabschlüsse und Rückfragen zu einzelnen Kunden bearbeitest du dadurch deutlich schneller, ganz ohne manuelle Rückrechnung.",
      objections: [
        { einwand: "Warum reicht der aktuelle Zahlungsstatus in Xentral nicht aus?", antwort: "Der aktuelle Status zeigt nur den heutigen Stand. Für Monatsabschlüsse oder rückwirkende Prüfungen brauchst du den Stand zu einem bestimmten Datum in der Vergangenheit, und genau den liefert der Bericht." }
      ]
    },
    {
      type: "sql",
      title: "Verpackungsmengen je Rechnung für die Grüner-Punkt-Meldung berechnen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Dieser SQL-Bericht ermittelt direkt aus der Xentral-Datenbank das Verpackungsgewicht je Rechnungsposition für die Meldung an die Verpackungslizenzierung. Dafür werden Stücklisten bis zu vier Ebenen tief aufgelöst, sodass auch in Sets verbaute Komponenten einzeln berücksichtigt werden. Je Komponente oder Einzelartikel wird eine hinterlegte Gewichtseigenschaft verwendet, ersatzweise das Nettogewicht des Artikels. Zu jeder Rechnungsposition wird zusätzlich das Empfangsland aus dem zugehörigen Lieferschein ermittelt. Der Bericht lässt sich nach Zeitraum, Belegnummer und Empfangsland eingrenzen, stornierte und noch nicht freigegebene Rechnungen werden ausgeschlossen.",
      mehrwert: "Für die Meldung bei der Verpackungslizenzierung wird das tatsächlich verkaufte Verpackungsgewicht benötigt, aufgeschlüsselt nach Material und teils nach Empfangsland. Ohne diesen Bericht müsste dafür jede Rechnungsposition einzeln inklusive verbauter Set-Komponenten und hinterlegter Materialgewichte von Hand ausgewertet werden. Weil der Bericht Stücklisten automatisch auflöst, die passende Gewichtseigenschaft je Komponente zieht und das Empfangsland ergänzt, liefert er die Datengrundlage für die Meldung in einem Durchlauf, statt sie manuell aus mehreren Quellen zusammenzutragen.",
      pitchOneLiner: "Die Datengrundlage für deine Grüner-Punkt-Meldung liefert dieser Bericht in einem Durchlauf, bis auf die einzelne Set-Komponente genau.",
      pitchText: "Kennst du das? Für die Meldung bei der Verpackungslizenzierung brauchst du das verkaufte Verpackungsgewicht je Material, aber in Sets verbaute Komponenten und einzelne Gewichtseigenschaften musst du von Hand zusammensuchen. Mit diesem Bericht passiert das automatisch. Er löst Stücklisten bis zu vier Ebenen tief auf, zieht je Komponente die hinterlegte Gewichtseigenschaft oder ersatzweise das Nettogewicht, und ergänzt zu jeder Rechnungsposition das Empfangsland aus dem Lieferschein. Gefiltert nach Zeitraum, Beleg oder Land bekommst du damit die komplette Datengrundlage für deine Verpackungsmeldung in einem Durchlauf, ganz ohne manuelle Zusammenstellung aus mehreren Quellen.",
      objections: [
        { einwand: "Werden auch Komponenten aus mehrstufigen Stücklisten berücksichtigt?", antwort: "Ja, der Bericht löst Stücklisten bis zu vier Ebenen tief auf, sodass auch tief verschachtelte Komponenten in die Gewichtsberechnung einfließen." }
      ]
    },
    {
      type: "php",
      title: "Kommissionierliste als PDF mit Lagerplatz, Artikelbild und Barcode erzeugen",
      customer: "Matthies Gartenfachzentrum GmbH",
      productiveLink: "https://app.productive.io/45369-xentral-erp-software-gmbh/d/deal/3783927/activity",
      zendeskLink: "https://xentral.zendesk.com/agent/tickets/296042",
      funktionsbeschreibung: "Zu einer Xentral-Kommissionier-ID ruft dieser Programmier-Baustein automatisch alle zugehörigen Lieferscheine ab und fasst deren Positionen je Artikel zusammen. Zu jedem Artikel werden Nummer, Bezeichnung, EAN, Standardlagerplatz und ein Produktbild ergänzt, Versandkosten- und Rabattpositionen werden automatisch herausgefiltert, da sie im Lager kein physisches Gegenstück haben. Aus den sortierten Zeilen entstehen eine PDF-Gesamtliste über alle Lagerplätze sowie zusätzlich ein eigenes PDF je Lagerplatz, jede Zeile mit automatisch erzeugtem Barcode, EAN-13, EAN-8 oder Code 39 je nach hinterlegtem Wert, sowie leeren Feldern für „gepickt“ und Pickmenge zum Abhaken während der Kommissionierung. Alle PDFs werden im Hintergrund zusätzlich per E-Mail und FTP verteilt, wobei sich einzelne Lagerplätze gezielt an eigene E-Mail-Adressen weiterleiten lassen, während eine zentrale Adresse immer die komplette Sendung erhält.",
      mehrwert: "Ohne diesen Baustein müsste die Kommissionierliste manuell zusammengestellt oder aufwendig pro Lagerplatz sortiert werden, inklusive Bildern und Barcodes für die Scanner im Lager. Weil Artikelbild, Barcode und Lagerplatz automatisch auf jeder Zeile erscheinen und Felder für „gepickt“ und Pickmenge schon vorbereitet sind, kommissioniert das Lagerteam schneller und ohne Artikelnummern von Hand abzutippen. Weil zusätzlich ein eigenes PDF je Lagerplatz entsteht und sich diese Teillisten automatisch an die jeweils zuständige Mailadresse verteilen lassen, kann jeder Lagerbereich oder externe Standort direkt mit der eigenen Liste arbeiten, ohne die Gesamtliste zu teilen oder manuell aufzutrennen.",
      pitchOneLiner: "Deine Kommissionierliste kommt automatisch als PDF, sortiert nach Lagerplatz, mit Bild, Barcode und direkt an die richtige Mailadresse.",
      pitchText: "Kennst du das? Dein Lagerteam kommissioniert mit einer Liste ohne Bilder und ohne Barcode, tippt Artikelnummern von Hand ab und sortiert Lagerplätze selbst, jede Zone bekommt außerdem die komplette Liste statt nur den eigenen Teil. Mit diesem Baustein zieht sich das System zu jeder Kommissionierung automatisch alle Lieferscheine, erzeugt daraus ein PDF je Lagerplatz mit Produktbild, passendem Barcode und Feldern für „gepickt“ und Pickmenge. Versandkosten- und Rabattpositionen filtert der Baustein automatisch heraus. Jede Teilliste geht direkt per Mail an die zuständige Adresse, zusätzlich per FTP an weitere Systeme, ganz ohne manuellen Zwischenschritt. Dein Team pickt schneller, scannt statt zu tippen, und hat immer nur die Liste für den eigenen Lagerplatz in der Hand.",
      objections: [
        { einwand: "Brauchen wir dafür ein eigenes Hosting?", antwort: "Ja, der Baustein läuft als eigenständiger Service außerhalb von Xentral, zum Beispiel auf Railway, und wird nur über Xentrals externe PDF-Schnittstelle angebunden. Das Hosting dafür liegt beim Kunden." },
        { einwand: "Was passiert, wenn Mail oder FTP mal nicht erreichbar sind?", antwort: "Beide Kanäle laufen unabhängig voneinander und blockieren nie die PDF-Antwort an Xentral. Fällt ein Kanal aus, kommt die Liste trotzdem sofort." },
        { einwand: "Lässt sich die Mail-Verteilung je Lagerplatz frei einstellen?", antwort: "Ja, über eine einfache Konfiguration wird jedem Lagerplatz eine oder mehrere E-Mail-Adressen zugeordnet, die zentrale Adresse erhält zusätzlich immer die komplette Sendung." }
      ]
    },
    {
      type: "php",
      title: "PDF-Belege aus konfigurierbaren Vorlagen erzeugen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Dieser Programmier-Baustein erzeugt PDF-Belege, indem er Felder aus einem JSON-Datenpaket an festen Millimeter-Positionen auf ein optionales Hintergrund-PDF legt, zum Beispiel vorgestaltetes Briefpapier mit Logo. Jede Belegart, aktuell umgesetzt für Rechnungen und mit sieben weiteren geplant, besitzt eine eigene Definitionsdatei mit fünf Bereichen: Adressfeld, Infobox mit Belegnummer und Kundendaten, freiem Kopftext, einer Positionstabelle mit konfigurierbaren Spalten und einem Fußtext für Zahlungsbedingungen. Felder greifen über einfache Pfadangaben auf das Datenpaket zu und lassen sich mit vordefinierten Formatierungen für Datum, Währung oder Zahl versehen. Die Sprache kommt pro Anfrage aus dem Datenpaket, Texte werden aus einer je Belegart und Sprache hinterlegten Übersetzungsdatei geladen, jede Speicherung einer Definition legt zudem automatisch eine neue Version an. Eine visuelle Drag-and-Drop-Oberfläche zum Positionieren der Felder ist als nächste Ausbaustufe vorgesehen.",
      mehrwert: "Ohne diesen Baustein müsste für jede neue Beleg-Vorlage oder Sprachversion direkt im Programmcode entwickelt und als neue Version ausgerollt werden. Weil Aufbau, Übersetzung und Hintergrund je Belegart als Definitionsdatei hinterlegt sind, lassen sich Layout und Sprache anpassen, ohne den Beleg-Code selbst zu verändern, frühere Versionen bleiben dabei automatisch nachvollziehbar. Weil eine Sprache allein durch eine zusätzliche Übersetzungsdatei ergänzt wird, ganz ohne Code-Änderung, wächst die Lösung mit neuen Märkten oder Kund:innen mit, statt bei jeder Sprache neu entwickelt werden zu müssen. Die Architektur ist von Anfang an auf alle acht Belegarten ausgelegt, wodurch sich die Lösung nach und nach erweitern lässt, ohne die Grundstruktur für jede weitere Belegart neu aufzubauen.",
      pitchOneLiner: "Deine Rechnungs-PDFs entstehen aus einer Definitionsdatei mit Versionierung, mit dem Fundament für sieben weitere Belegarten.",
      pitchText: "Kennst du das? Für jede neue PDF-Vorlage oder Sprachversion eines Belegs brauchst du eigentlich ein Entwicklerteam, das den Code anpasst und neu auf die Systeme bringt. Mit diesem Baustein läuft das anders. Aktuell erzeugt er Rechnungen, indem er Adressfeld, Infobox, Kopftext, Positionstabelle und Fußtext auf ein optionales Hintergrund-PDF mit deinem Briefpapier legt, die Struktur ist von Anfang an für sieben weitere Belegarten ausgelegt. Jede Speicherung einer Definition legt automatisch eine neue Version an, du kannst also jederzeit zurück. Neue Sprachen ergänzt du über eine zusätzliche Übersetzungsdatei, ganz ohne Code. Eine visuelle Oberfläche zum Positionieren der Felder per Drag-and-Drop ist als nächster Schritt geplant, aktuell läuft die Anpassung über die Schnittstelle.",
      objections: [
        { einwand: "Gibt es schon eine visuelle Oberfläche zum Gestalten der Belege?", antwort: "Noch nicht, aktuell werden Definitionen als JSON über die Schnittstelle gepflegt. Eine Drag-and-Drop-Oberfläche zum Positionieren der Felder ist als nächste Ausbaustufe vorgesehen." },
        { einwand: "Was passiert, wenn wir uns bei einer Anpassung vertun?", antwort: "Jede Speicherung einer Definition legt automatisch eine neue Version an, ein früherer Stand lässt sich also jederzeit wiederherstellen." }
      ]
    },
    {
      direction: "[Connect >> Shopware]",
      title: "UVP-Preise automatisch je Währung an Shopware 6 übergeben",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bevor Preisdaten an Shopware 6 übergeben werden, ruft dieser automatisierte Ablauf alle hinterlegten Verkaufspreise eines Artikels ab und sucht darunter gezielt eine bestimmte Preisgruppe für die unverbindliche Preisempfehlung, erkennbar an unbegrenzter Gültigkeit und Priorität 1. Wird ein solcher UVP-Preis gefunden, ermittelt der Ablauf die passende Steuerart, normal, reduziert oder steuerfrei, berechnet daraus den Bruttopreis und ordnet das Ergebnis über eine Zuordnungstabelle der jeweiligen Währung zu. Für jede Währung, in der ein passender Verkaufspreis existiert, wird der berechnete UVP als durchgestrichener Vergleichspreis ergänzt. Findet sich keine passende Zuordnung, bleibt der reguläre Verkaufspreis unverändert, fehlt die Währung in der Zuordnungstabelle, wird das im Log vermerkt.",
      mehrwert: "Ohne diesen Ablauf müsste eine unverbindliche Preisempfehlung für jede in Shopware 6 hinterlegte Währung einzeln gepflegt werden, inklusive der jeweils passenden Steuerberechnung. Weil eine einzige UVP-Preisgruppe in Xentral genügt und die Umrechnung inklusive Steuerart automatisch je Währung erfolgt, entfällt die mehrfache manuelle Pflege desselben Vergleichspreises. Neue Währungen lassen sich einfach über die Zuordnungstabelle ergänzen, ohne die Preisgruppe selbst anzufassen.",
      pitchOneLiner: "Eine UVP-Preisgruppe in Xentral reicht, dein Shopware-Shop zeigt den passenden Vergleichspreis in jeder Währung automatisch.",
      pitchText: "Kennst du das? Deine unverbindliche Preisempfehlung soll in jeder Shop-Währung als durchgestrichener Vergleichspreis auftauchen, aber dafür müsstest du sie eigentlich für jede Währung einzeln berechnen und pflegen. Mit diesem Ablauf reicht eine einzige UVP-Preisgruppe in Xentral. Der Ablauf holt sich automatisch die passende Steuerart, berechnet daraus den Bruttopreis und ordnet ihn über eine Zuordnungstabelle jeder hinterlegten Währung zu. Dein Shopware-Shop bekommt den Vergleichspreis für jede Währung direkt mitgeliefert, ganz ohne doppelte Preispflege. Fehlt eine Währung in der Zuordnung, siehst du das sofort im Log und kannst sie einfach ergänzen.",
      objections: [
        { einwand: "Müssen wir die UVP-Preisgruppe für jede Währung einzeln anlegen?", antwort: "Nein, eine einzige UVP-Preisgruppe mit unbegrenzter Gültigkeit reicht. Die Umrechnung je Währung übernimmt der Ablauf automatisch über die Zuordnungstabelle." },
        { einwand: "Was passiert, wenn für eine Währung kein UVP hinterlegt ist?", antwort: "Der reguläre Verkaufspreis bleibt für diese Währung unverändert, es wird lediglich kein zusätzlicher Vergleichspreis ergänzt." },
        { einwand: "Berücksichtigt der Ablauf auch unterschiedliche Steuersätze?", antwort: "Ja, der Ablauf erkennt normale, reduzierte und steuerfreie Sätze automatisch und berechnet daraus den passenden Bruttopreis." }
      ]
    },
    {
      direction: "[Shopware >> Connect]",
      title: "Adyen-PSP-Referenz als Transaktions-ID übernehmen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bei Bestellungen, die im Shopware-Shop über Adyen bezahlt wurden, ersetzt dieser automatisierte Ablauf während der Auftragsübernahme die interne Transaktions-ID durch die tatsächliche PSP-Referenz von Adyen. Ob eine Bestellung über Adyen abgewickelt wurde, wird anhand der im Verkaufskanal hinterlegten Zahlungsmethode erkannt. Die PSP-Referenz wird aus dem entsprechenden benutzerdefinierten Feld der Shopware-Transaktion gelesen und direkt in die gemappte Bestellung geschrieben, bevor diese an Xentral übergeben wird. Bestellungen mit anderen Zahlungsarten bleiben von diesem Ablauf unberührt.",
      mehrwert: "Ohne diesen Ablauf trägt jede über Adyen bezahlte Bestellung zunächst nur die von Shopware vergebene interne Transaktions-ID, die sich nicht direkt einem Eintrag in den Adyen-Auszahlungen zuordnen lässt. Weil die tatsächliche PSP-Referenz automatisch übernommen wird, lässt sich jede Zahlung direkt mit den Angaben von Adyen abgleichen, ohne die Referenz für jede Bestellung einzeln im Shop-Backend nachzuschlagen. Das erleichtert die Zahlungszuordnung in der Buchhaltung deutlich.",
      pitchOneLiner: "Über Adyen bezahlte Bestellungen tragen bei dir automatisch die echte PSP-Referenz, kein Nachschlagen im Shop-Backend mehr nötig.",
      pitchText: "Kennst du das? Eine Bestellung wurde über Adyen bezahlt, aber in Xentral steht nur eine interne Transaktions-ID, die mit den Adyen-Auszahlungen nichts zu tun hat. Für den Zahlungsabgleich musst du die echte Referenz jedes Mal einzeln im Shop-Backend nachschlagen, bevor du sie manuell in die Buchhaltung übernimmst. Mit diesem Ablauf übernimmt Xentral die tatsächliche PSP-Referenz von Adyen automatisch in die Transaktions-ID, sobald eine Bestellung über Adyen bezahlt wurde. Andere Zahlungsarten bleiben unverändert. Deine Buchhaltung kann jede Zahlung direkt mit den Adyen-Auszahlungen abgleichen, ohne Referenzen händisch zusammenzutragen.",
      objections: [
        { einwand: "Woran erkennt der Ablauf, dass über Adyen bezahlt wurde?", antwort: "Anhand der im Verkaufskanal hinterlegten Zahlungsmethode. Nur Bestellungen mit dieser Zahlungsmethode werden angepasst, alle anderen bleiben unverändert." },
        { einwand: "Betrifft das auch andere Zahlungsdienstleister?", antwort: "Nein, der Ablauf greift ausschließlich bei der hinterlegten Adyen-Zahlungsmethode. Für andere Zahlungsarten bleibt die ursprüngliche Transaktions-ID erhalten." }
      ]
    },
    {
      direction: "[Connect >> Xentral]",
      title: "Bundesstaat bei mexikanischen Adressen automatisch entfernen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bei Bestellungen mit einer Rechnungs- oder Lieferadresse in Mexiko entfernt dieser automatisierte Ablauf während der Auftragsübernahme den hinterlegten Bundesstaat aus der jeweiligen Adresse. Rechnungs- und Lieferadresse werden dabei unabhängig voneinander geprüft, sodass beispielsweise nur die Lieferadresse angepasst wird, wenn ausschließlich diese in Mexiko liegt. Alle übrigen Adressangaben bleiben unverändert, betroffen ist ausschließlich das Feld für den Bundesstaat.",
      mehrwert: "Ohne diesen Ablauf würde bei mexikanischen Adressen ein Bundesstaat in Xentral hinterlegt, der dort zu fehlerhaften oder unvollständigen Adressdaten führen kann. Weil der Ablauf das Feld für Rechnungs- und Lieferadresse automatisch und unabhängig voneinander leert, kommen betroffene Bestellungen mit einer bereinigten Adresse in Xentral an, ohne dass jemand das Feld händisch korrigieren muss.",
      pitchOneLiner: "Bei mexikanischen Adressen entfernt Xentral den Bundesstaat automatisch, für Rechnungs- und Lieferadresse getrennt.",
      pitchText: "Kennst du das? Bei Bestellungen aus Mexiko landet ein Bundesstaat in der Adresse, der bei dir eigentlich nicht gebraucht wird und im Zweifel sogar zu falschen Adressdaten führt. Jemand müsste das Feld händisch korrigieren, für Rechnungs- und Lieferadresse einzeln. Mit diesem Ablauf prüft Xentral bei jeder Bestellung automatisch, ob Rechnungs- oder Lieferadresse in Mexiko liegt, und entfernt in diesem Fall den Bundesstaat aus der jeweiligen Adresse. Beide Adressen werden dabei unabhängig voneinander behandelt. Alle anderen Adressangaben bleiben unverändert, deine Bestellungen kommen direkt mit einer bereinigten Adresse in Xentral an.",
      objections: [
        { einwand: "Wird auch geprüft, wenn nur eine der beiden Adressen in Mexiko liegt?", antwort: "Ja, Rechnungs- und Lieferadresse werden unabhängig voneinander geprüft. Nur die tatsächlich betroffene Adresse wird angepasst." },
        { einwand: "Werden auch andere Adressfelder verändert?", antwort: "Nein, der Ablauf greift ausschließlich in das Feld für den Bundesstaat. Straße, Postleitzahl, Ort und Land bleiben unverändert." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Personalisierungsangaben aus Shopify als Artikel-Attribut übernehmen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Sind einer Shopify-Bestellposition benutzerdefinierte Attribute hinterlegt, zum Beispiel eine Gravur oder ein individueller Wunschtext, fasst dieser automatisierte Ablauf während der Auftragsübernahme alle diese Angaben zu einem einzigen Text zusammen. Der zusammengefasste Text wird als Wert eines konfigurierbaren Xentral-Attributs an der jeweiligen Bestellposition gespeichert, standardmäßig unter dem Attribut „Personalisierung“. Positionen ohne benutzerdefinierte Attribute bleiben von diesem Ablauf unberührt.",
      mehrwert: "Ohne diesen Ablauf müssten personalisierte Artikelangaben aus dem Shop einzeln nachgeschlagen werden, um sie im Lager oder bei der Fertigung korrekt umzusetzen. Weil alle hinterlegten Angaben automatisch zu einem Attribut zusammengeführt werden, liegt die komplette Personalisierung direkt an der Bestellposition in Xentral vor, ohne zwischen Shop und Xentral wechseln zu müssen.",
      pitchOneLiner: "Gravur, Wunschtext & Co. aus Shopify landen automatisch als fertiges Attribut direkt an der Bestellposition in Xentral.",
      pitchText: "Kennst du das? Ein Kunde bestellt einen personalisierten Artikel mit Gravur oder Wunschtext, aber im Lager oder in der Fertigung muss jemand erst im Shop nachsehen, was genau gewünscht war. Mit diesem Ablauf übernimmt Xentral alle benutzerdefinierten Attribute einer Shopify-Bestellposition automatisch und fasst sie zu einem Text zusammen. Dieser Text landet direkt als Attribut an der passenden Position, standardmäßig unter „Personalisierung“. Dein Team sieht die komplette Individualisierung sofort in Xentral, ohne zwischen Shop und Warenwirtschaft zu wechseln. Bestellpositionen ohne Personalisierung bleiben unverändert.",
      objections: [
        { einwand: "Lässt sich das Attribut, in dem die Angaben landen, anpassen?", antwort: "Ja, welches Xentral-Attribut befüllt wird, ist über einen Parameter im Ablauf konfigurierbar, standardmäßig ist es die Personalisierung." },
        { einwand: "Was passiert bei Bestellpositionen ohne benutzerdefinierte Attribute?", antwort: "Diese Positionen bleiben unverändert, der Ablauf greift ausschließlich, wenn tatsächlich Angaben hinterlegt sind." },
        { einwand: "Gibt es das auch als Variante für die Artikelbeschreibung statt eines Attributs?", antwort: "Ja, ein eigener Ablauf schreibt dieselben Angaben stattdessen direkt in die Artikelbeschreibung der Bestellposition." }
      ]
    },
    {
      direction: "[Shopware6 >> Connect]",
      title: "Konfigurationsmerkmale aus Shopware 6 in die Artikelbeschreibung übernehmen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Enthält eine Shopware-6-Bestellposition Konfigurationsmerkmale eines konfigurierbaren Artikels, etwa gewählte Ausstattungsoptionen, fasst dieser automatisierte Ablauf während der Auftragsübernahme diese Merkmale zu einem Text zusammen. Der Text wird direkt in das Beschreibungsfeld der jeweiligen Bestellposition in Xentral geschrieben. Positionen ohne hinterlegte Konfigurationsmerkmale bleiben von diesem Ablauf unberührt.",
      mehrwert: "Ohne diesen Ablauf wäre die gewählte Artikelkonfiguration nur im Shop selbst nachvollziehbar, in Xentral stünde an der Bestellposition lediglich der Artikel ohne die gewählten Merkmale. Weil die Konfiguration automatisch in die Artikelbeschreibung der Position übernommen wird, ist im Lager und in der Fertigung auf einen Blick erkennbar, welche Ausstattung der Kunde tatsächlich gewählt hat.",
      pitchOneLiner: "Welche Konfiguration dein Kunde in Shopware 6 gewählt hat, steht automatisch direkt an der Bestellposition in Xentral.",
      pitchText: "Kennst du das? Ein Kunde konfiguriert einen Artikel im Shop mit bestimmten Ausstattungsoptionen, aber in Xentral steht an der Bestellposition nur der Artikel selbst, ohne die gewählten Details. Welche Optionen tatsächlich gewählt wurden, müsste jemand im Shop-Backend nachschlagen, bevor Lager oder Fertigung starten können. Mit diesem Ablauf übernimmt Xentral die gewählten Konfigurationsmerkmale automatisch in die Artikelbeschreibung der Bestellposition. Dein Team sieht direkt beim Öffnen der Bestellung in Xentral, welche Ausstattung gewählt wurde, ganz ohne Blick in den Shop. Positionen ohne Konfiguration bleiben unverändert.",
      objections: [
        { einwand: "Betrifft das nur konfigurierbare Artikel?", antwort: "Ja, der Ablauf greift ausschließlich, wenn an der Bestellposition tatsächlich Konfigurationsmerkmale hinterlegt sind." },
        { einwand: "Wird die ursprüngliche Artikelbeschreibung überschrieben?", antwort: "Die Konfigurationsmerkmale werden in das Beschreibungsfeld der Bestellposition geschrieben, betroffen ist ausschließlich dieses Feld an der jeweiligen Position." }
      ]
    },
    {
      direction: "[Connect >> Shopware 6]",
      title: "Artikelübersetzungen und Lieferzeit an Shopware 6 übergeben",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bevor Artikelstammdaten an Shopware 6 übergeben werden, liest dieser automatisierte Ablauf mehrere Xentral-Freifelder eines Artikels aus, in denen Artikelbezeichnung und Artikelbeschreibung für verschiedene Sprachen hinterlegt sind, und ordnet sie den passenden Shopware-6-Übersetzungen zu, unter anderem für Englisch, Französisch, Spanisch, Italienisch, Niederländisch, Finnisch, Schwedisch, Dänisch, Polnisch und Japanisch. Zusätzlich liest der Ablauf ein weiteres Freifeld mit der Lieferzeit als Text aus, gleicht diesen Wert mit den in Shopware 6 hinterlegten Lieferzeiten ab und übernimmt bei einem Treffer die passende Lieferzeit-ID in die Artikeldaten. Wird keine passende Lieferzeit gefunden, bleibt das Feld unverändert.",
      mehrwert: "Ohne diesen Ablauf müssten Artikelbezeichnung, Artikelbeschreibung und Lieferzeit für jede Sprache beziehungsweise jeden Markt direkt in Shopware 6 gepflegt werden, zusätzlich zur bereits in Xentral hinterlegten Pflege. Weil alle Übersetzungen und die Lieferzeit aus denselben Xentral-Freifeldern automatisch übernommen werden, genügt eine einzige Pflegestelle für alle Sprachversionen und Märkte. Die Lieferzeit wird dabei automatisch der passenden, in Shopware 6 hinterlegten Lieferzeit zugeordnet, ohne dass die ID händisch nachgeschlagen werden muss.",
      pitchOneLiner: "Artikeltexte in zehn Sprachen und die passende Lieferzeit pflegst du einmal in Xentral, Shopware 6 übernimmt den Rest automatisch.",
      pitchText: "Kennst du das? Für jeden internationalen Markt müsstest du Artikelname, Beschreibung und Lieferzeit eigentlich zusätzlich in Shopware 6 pflegen, obwohl die Angaben längst in Xentral hinterlegt sind. Mit diesem Ablauf reicht die Pflege an einer Stelle. Xentral liest deine Freifelder für Artikelbezeichnung und Artikelbeschreibung in den hinterlegten Sprachen aus und ordnet sie automatisch den passenden Shopware-6-Übersetzungen zu. Die hinterlegte Lieferzeit gleicht der Ablauf zusätzlich automatisch mit den in Shopware 6 verfügbaren Lieferzeiten ab und übernimmt die passende ID. Findet sich keine passende Lieferzeit, bleibt das Feld einfach unverändert. Du pflegst einmal, dein Shop zeigt es in jeder Sprache.",
      objections: [
        { einwand: "Für welche Sprachen funktioniert die Übersetzung?", antwort: "Aktuell unter anderem für Englisch, Französisch, Spanisch, Italienisch, Niederländisch, Finnisch, Schwedisch, Dänisch, Polnisch und Japanisch, jeweils über ein festes Freifeld pro Sprache." },
        { einwand: "Was passiert, wenn die Lieferzeit in Xentral nicht zu einer Shopware-Lieferzeit passt?", antwort: "Dann bleibt die Lieferzeit-ID an der Position unverändert, es wird keine falsche Zuordnung erzwungen." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Personalisierungsangaben aus Shopify in die Artikelbeschreibung übernehmen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Sind einer Shopify-Bestellposition benutzerdefinierte Attribute hinterlegt, zum Beispiel eine Gravur oder ein individueller Wunschtext, fasst dieser automatisierte Ablauf während der Auftragsübernahme alle diese Angaben zu einem einzigen Text zusammen und schreibt ihn direkt in das Beschreibungsfeld der jeweiligen Bestellposition in Xentral, versehen mit dem Zusatz „Individualisierung“. Positionen ohne benutzerdefinierte Attribute bleiben von diesem Ablauf unberührt.",
      mehrwert: "Ohne diesen Ablauf müssten personalisierte Artikelangaben aus dem Shop einzeln nachgeschlagen werden. Weil alle hinterlegten Angaben automatisch in die Artikelbeschreibung der Bestellposition übernommen werden, ist die komplette Personalisierung beim Öffnen der Bestellung in Xentral direkt sichtbar, ohne zusätzliches Attribut und ohne Blick in den Shop.",
      pitchOneLiner: "Gravur, Wunschtext & Co. aus Shopify stehen automatisch direkt in der Artikelbeschreibung der Bestellposition.",
      pitchText: "Kennst du das? Ein Kunde bestellt einen personalisierten Artikel mit Gravur oder Wunschtext, aber im Lager oder in der Fertigung muss jemand erst im Shop nachsehen, was genau gewünscht war. Mit diesem Ablauf übernimmt Xentral alle benutzerdefinierten Attribute einer Shopify-Bestellposition automatisch und schreibt sie als Text, mit dem Zusatz „Individualisierung“, direkt in die Artikelbeschreibung der Position. Dein Team sieht die komplette Personalisierung sofort beim Öffnen der Bestellung in Xentral, ganz ohne Blick in den Shop oder ein zusätzliches Attribut. Bestellpositionen ohne Personalisierung bleiben unverändert.",
      objections: [
        { einwand: "Worin unterscheidet sich das vom Ablauf, der ein Attribut befüllt?", antwort: "Hier landet der zusammengefasste Text direkt in der Artikelbeschreibung der Position, nicht in einem separaten Attribut. Welche Variante passt, hängt davon ab, wo die Angaben angezeigt werden sollen." },
        { einwand: "Wird die bestehende Artikelbeschreibung überschrieben?", antwort: "Der zusammengefasste Text wird an der Bestellposition ergänzt, betroffen ist ausschließlich das Beschreibungsfeld dieser einen Position." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Shopify-Bestellungen mit bestimmtem Tag zusätzlich abrufen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bevor Xentral Connect Bestellungen aus Shopify abruft, ergänzt dieser automatisierte Ablauf die Abfrage um ein zusätzliches Kriterium: Neben den regulär abgerufenen offenen Bestellungen mit passendem Zahlstatus, und POS-Bestellungen, sofern die Kassenanbindung aktiv ist, werden zusätzlich alle Bestellungen mit einem bestimmten, hinterlegten Tag abgerufen, unabhängig von deren Liefer- oder Zahlstatus. Welches Tag berücksichtigt wird, zum Beispiel für Gutscheinbestellungen, ist im Ablauf konfigurierbar.",
      mehrwert: "Ohne diesen Ablauf würden Bestellungen mit einem besonderen Tag nur dann bei Xentral ankommen, wenn sie zusätzlich die regulären Abrufkriterien erfüllen, etwa einen offenen Lieferstatus. Bestellungen, die im Shop bereits abgeschlossen sind, aber trotzdem in Xentral benötigt werden, zum Beispiel Gutscheinbestellungen, blieben sonst außen vor. Weil das Tag die Abfrage gezielt erweitert, kommen diese Bestellungen zusätzlich und zuverlässig bei Xentral an, ohne die bestehenden Abrufkriterien für alle anderen Bestellungen zu verändern.",
      pitchOneLiner: "Bestellungen mit einem bestimmten Tag holt Xentral zusätzlich ab, unabhängig vom Liefer- oder Zahlstatus.",
      pitchText: "Kennst du das? Bestimmte Bestellungen, zum Beispiel für Gutscheine, sind im Shop längst abgeschlossen, sollen aber trotzdem bei Xentral ankommen. Der reguläre Abruf lässt sie außen vor, weil er nur offene Bestellungen mit passendem Zahlstatus berücksichtigt. Mit diesem Ablauf ergänzt du die Abfrage um ein Tag deiner Wahl. Alle Bestellungen mit diesem Tag werden zusätzlich abgerufen, ganz gleich, welchen Liefer- oder Zahlstatus sie im Shop haben. Die bestehenden Abrufkriterien für alle anderen Bestellungen bleiben davon unberührt. So kommen auch Sonderfälle wie Gutscheinbestellungen zuverlässig bei dir an.",
      objections: [
        { einwand: "Muss das Tag 'gift_card' heißen?", antwort: "Nein, welches Tag berücksichtigt wird, ist frei konfigurierbar, 'gift_card' ist nur die Standardeinstellung." },
        { einwand: "Werden dadurch andere Bestellungen doppelt abgerufen?", antwort: "Nein, das Tag erweitert die Abfrage lediglich um zusätzliche Treffer, die bestehenden Kriterien für reguläre Bestellungen bleiben unverändert." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "SKU aus Shopify-Metafeld für Bestellpositionen übernehmen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Ist an einer Shopify-Bestellung ein Metafeld mit dem Namen „sku“ hinterlegt, liest dieser automatisierte Ablauf daraus eine Liste von Zuordnungen zwischen ursprünglicher und gewünschter Artikelnummer. Für jede Bestellposition wird geprüft, ob deren Artikelnummer in dieser Zuordnung enthalten ist. Trifft das zu, wird die Artikelnummer der Position durch die zugeordnete Zielartikelnummer ersetzt und die ursprüngliche Shopify-Produkt-ID entfernt, sodass Xentral Connect die Position anschließend über die neue Artikelnummer statt über die Produkt-ID zuordnet. Positionen ohne passende Zuordnung bleiben unverändert.",
      mehrwert: "Ohne diesen Ablauf müsste eine abweichende Artikelnummer-Zuordnung entweder im Shop selbst oder händisch bei jeder betroffenen Bestellung nachgezogen werden. Weil die Zuordnung zentral als Metafeld an der Bestellung hinterlegt und automatisch ausgewertet wird, kommen betroffene Positionen bereits mit der richtigen Artikelnummer in Xentral an, ohne dass jemand die Zuordnung von Hand nachträgt.",
      pitchOneLiner: "Über ein Metafeld an der Bestellung ersetzt Xentral abweichende Shopify-Artikelnummern automatisch durch die richtige.",
      pitchText: "Kennst du das? Manche Bestellungen brauchen eine andere Artikelnummer, als im Shop hinterlegt ist, zum Beispiel bei speziellen Vertriebswegen. Ohne Anpassung würde Xentral die im Shop hinterlegte, aber falsche Nummer übernehmen. Mit diesem Ablauf liest Xentral ein Metafeld an der Bestellung aus, das die Zuordnung von ursprünglicher zu gewünschter Artikelnummer enthält. Passt die Artikelnummer einer Position zur Zuordnung, ersetzt Xentral sie automatisch durch die richtige Nummer, noch bevor die Bestellung angelegt wird. Positionen ohne passende Zuordnung bleiben unverändert. Manuelles Nachtragen der richtigen Artikelnummer entfällt damit komplett.",
      objections: [
        { einwand: "Wo wird die Zuordnung gepflegt?", antwort: "In einem Metafeld an der Bestellung selbst, mit dem Namen 'sku'. Der Ablauf liest daraus automatisch die Liste der Zuordnungen aus." },
        { einwand: "Was passiert, wenn keine passende Zuordnung gefunden wird?", antwort: "Dann bleibt die ursprüngliche Artikelnummer der Position unverändert, der Ablauf greift ausschließlich bei einem tatsächlichen Treffer." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Fehlende Rechnungsadresse bei TikTok-Bestellungen durch Lieferadresse ersetzen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bei Bestellungen aus dem TikTok-Vertriebskanal in Shopify prüft dieser automatisierte Ablauf während der Auftragsübernahme, ob die Rechnungsadresse leer ist. Ist das der Fall, wird die Rechnungsadresse automatisch durch die vorhandene Lieferadresse ersetzt. Bestellungen aus anderen Vertriebskanälen oder mit bereits vorhandener Rechnungsadresse bleiben von diesem Ablauf unberührt.",
      mehrwert: "Ohne diesen Ablauf käme eine Bestellung aus dem TikTok-Kanal ohne Rechnungsadresse in Xentral an, was die weitere Bearbeitung, etwa die Rechnungsstellung, erschwert. Weil die Lieferadresse automatisch als Rechnungsadresse übernommen wird, sobald die Rechnungsadresse fehlt, liegt zu jeder Bestellung eine vollständige Adresse vor, ohne dass jemand die fehlende Angabe von Hand ergänzen muss.",
      pitchOneLiner: "Fehlt bei einer TikTok-Bestellung die Rechnungsadresse, übernimmt Xentral automatisch die Lieferadresse.",
      pitchText: "Kennst du das? Bestellungen aus deinem TikTok-Kanal kommen manchmal ohne Rechnungsadresse an, weil der Kanal diese Angabe nicht immer mitliefert. Ohne Anpassung würde die Bestellung in Xentral mit einer leeren Rechnungsadresse landen, was spätestens bei der Rechnungsstellung zum Problem wird. Mit diesem Ablauf prüft Xentral bei jeder Bestellung aus dem TikTok-Kanal automatisch, ob die Rechnungsadresse fehlt. Ist das der Fall, übernimmt Xentral direkt die vorhandene Lieferadresse als Rechnungsadresse. Bestellungen mit bereits vorhandener Rechnungsadresse oder aus anderen Kanälen bleiben unverändert. Jede TikTok-Bestellung landet damit vollständig adressiert in Xentral.",
      objections: [
        { einwand: "Betrifft das auch andere Vertriebskanäle?", antwort: "Nein, der Ablauf greift ausschließlich bei Bestellungen aus dem konfigurierten TikTok-Kanal. Für andere Kanäle bleibt die Rechnungsadresse unverändert." },
        { einwand: "Was passiert, wenn doch eine Rechnungsadresse vorhanden ist?", antwort: "Dann bleibt sie unverändert, der Ablauf ersetzt die Rechnungsadresse ausschließlich, wenn sie tatsächlich leer ist." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Musterbestellungen ohne passendes Tag vom Import ausschließen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bei jeder eingehenden Bestellung prüft dieser automatisierte Ablauf während der Auftragsübernahme deren Tags. Bestellungen ganz ohne Tags werden automatisch als Musterbestellung eingestuft und nicht importiert. Bei Bestellungen mit Tags wird geprüft, ob eines davon dem hinterlegten Tag „xentral“ entspricht. Ist das der Fall, wird die Bestellung normal importiert, andernfalls gilt sie ebenfalls als Musterbestellung und wird nicht übernommen.",
      mehrwert: "Ohne diesen Ablauf würden auch interne Test- oder Musterbestellungen aus dem Shop ganz normal in Xentral landen und dort die echten Kundenbestellungen unnötig vermischen, zum Beispiel in Auswertungen oder im Lager. Weil ausschließlich Bestellungen mit dem passenden Tag importiert werden, bleiben Musterbestellungen zuverlässig draußen, ohne dass jemand sie händisch aussortieren muss.",
      pitchOneLiner: "Musterbestellungen ohne das passende Tag filtert Xentral automatisch aus, bevor sie überhaupt importiert werden.",
      pitchText: "Kennst du das? Für Tests oder Muster legst du im Shop Bestellungen an, die eigentlich nie im echten Tagesgeschäft in Xentral auftauchen sollten, aber ohne Filter landen sie trotzdem dort und vermischen sich mit echten Bestellungen. Mit diesem Ablauf prüft Xentral jede eingehende Bestellung automatisch auf ihre Tags. Bestellungen ganz ohne Tags oder ohne das hinterlegte Tag gelten als Musterbestellung und werden gar nicht erst importiert. Nur Bestellungen mit dem passenden Tag kommen normal bei dir an. Dein Lager und deine Auswertungen bleiben dadurch frei von Test- und Musterdaten, ganz ohne manuelles Aussortieren.",
      objections: [
        { einwand: "Muss das Tag genau 'xentral' heißen?", antwort: "In diesem Ablauf ja, das Tag ist aber grundsätzlich frei konfigurierbar und lässt sich an eure eigene Tag-Konvention anpassen." },
        { einwand: "Werden dadurch auch echte Bestellungen versehentlich ausgeschlossen?", antwort: "Nur wenn ihnen das hinterlegte Tag fehlt. Solange echte Bestellungen konsequent mit dem passenden Tag versehen werden, bleibt der Import davon unberührt." }
      ]
    },
    {
      direction: "[Connect >> Xentral]",
      title: "Gutschein-Zahlung als Rabattposition in Xentral abbilden",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Wurde eine Bestellung ganz oder teilweise per Gutschein bezahlt, erzeugt dieser automatisierte Ablauf während der Auftragsübernahme für jede Gutschein-Zahlung eine eigene Rabattposition in der Bestellung. Die Rabattposition verweist auf ein festgelegtes Gutschein-Produkt, ist als steuerbefreit gekennzeichnet und übernimmt den gezahlten Betrag sowie die Bezeichnung der Zahlungsart. Zusätzlich ermittelt der Ablauf für das Zahlmittelfeld der Bestellung automatisch eine verbleibende, nicht per Gutschein bezahlte Zahlungsart, sofern eine solche vorhanden ist, oder greift andernfalls auf die Gutschein-Zahlungsart selbst zurück.",
      mehrwert: "Ohne diesen Ablauf würde eine Gutschein-Zahlung in Xentral nur unklar über das allgemeine Zahlmittelfeld abgebildet, ohne dass der eingelöste Betrag als nachvollziehbare Position in der Bestellung erscheint. Weil jede Gutschein-Zahlung automatisch als eigene, steuerbefreite Rabattposition mit dem passenden Betrag angelegt wird, lässt sich die Gutschein-Einlösung in der Buchhaltung eindeutig nachvollziehen, ohne dass jemand die Zahlung händisch aufschlüsseln muss.",
      pitchOneLiner: "Jede Gutschein-Zahlung landet automatisch als eigene, steuerbefreite Rabattposition in der Bestellung.",
      pitchText: "Kennst du das? Ein Kunde bezahlt eine Bestellung teilweise mit einem Gutschein, aber in Xentral taucht davon nur eine unklare Angabe im Zahlmittelfeld auf, ohne nachvollziehbaren Betrag. Für die Buchhaltung bleibt unklar, wie viel tatsächlich per Gutschein eingelöst wurde. Mit diesem Ablauf legt Xentral für jede Gutschein-Zahlung automatisch eine eigene Rabattposition an, steuerbefreit und mit dem korrekten Betrag. Bleibt neben dem Gutschein noch eine andere Zahlungsart übrig, übernimmt Xentral diese automatisch als Zahlmittel der Bestellung. Deine Buchhaltung sieht auf einen Blick, wie viel per Gutschein eingelöst wurde, ganz ohne manuelles Nachrechnen.",
      objections: [
        { einwand: "Welches Produkt wird für die Rabattposition verwendet?", antwort: "Ein fest hinterlegtes Gutschein-Produkt, das im Ablauf konfiguriert ist. Alle Gutschein-Zahlungen laufen darüber." },
        { einwand: "Was passiert, wenn eine Bestellung zu 100% per Gutschein bezahlt wurde?", antwort: "Dann gibt es keine weitere Zahlungsart, die Gutschein-Zahlungsart selbst wird in diesem Fall als Zahlmittel der Bestellung übernommen." }
      ]
    },
    {
      direction: "[WooCommerce >> Connect]",
      title: "Gutschein-Einlösungen aus WooCommerce als Rabatt abbilden",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Wurden bei einer WooCommerce-Bestellung ein oder mehrere Gutscheine eingelöst, ermittelt dieser automatisierte Ablauf während der Auftragsübernahme zunächst den passenden Steuersatz für das Lieferland aus den in Xentral hinterlegten Steuersätzen. Für jeden eingelösten Gutschein wird daraus der Netto- und Bruttobetrag berechnet und als eigene Rabattposition mit Gutschein-Code, Brutto- und Nettobetrag sowie Steuersatz in die Bestellung übernommen. Findet sich kein passender Steuersatz, wird mit 0% weitergerechnet.",
      mehrwert: "Ohne diesen Ablauf würde die Einlösung eines Gutscheins in einer WooCommerce-Bestellung nur als pauschale Reduzierung des Gesamtbetrags ankommen, ohne nachvollziehbaren Netto- und Bruttobetrag je Gutschein. Weil jede Einlösung automatisch mit dem korrekten, für das Lieferland ermittelten Steuersatz sowie Netto- und Bruttobetrag als eigene Rabattposition angelegt wird, lässt sich jede Gutschein-Zahlung eindeutig nachvollziehen, auch wenn mehrere Gutscheine in derselben Bestellung eingelöst wurden.",
      pitchOneLiner: "Jede Gutschein-Einlösung aus WooCommerce landet automatisch mit korrektem Steuersatz als eigene Rabattposition in Xentral.",
      pitchText: "Kennst du das? Ein Kunde löst in deinem WooCommerce-Shop einen oder mehrere Gutscheine ein, aber in Xentral taucht davon nur eine pauschale Reduzierung des Gesamtbetrags auf, ohne Netto- und Bruttobetrag je Gutschein. Für die Buchhaltung bleibt unklar, wie sich der Betrag zusammensetzt. Mit diesem Ablauf ermittelt Xentral automatisch den passenden Steuersatz für das Lieferland und legt für jede Gutschein-Einlösung eine eigene Rabattposition an, mit Gutschein-Code, Netto- und Bruttobetrag. Auch bei mehreren eingelösten Gutscheinen in einer Bestellung bleibt jede Einlösung einzeln nachvollziehbar, ganz ohne manuelles Aufschlüsseln.",
      objections: [
        { einwand: "Was passiert, wenn kein passender Steuersatz gefunden wird?", antwort: "Dann rechnet der Ablauf mit 0% Steuer weiter, damit die Bestellung trotzdem vollständig verarbeitet wird." },
        { einwand: "Funktioniert das auch bei mehreren Gutscheinen in einer Bestellung?", antwort: "Ja, jeder eingelöste Gutschein wird einzeln durchlaufen und als eigene Rabattposition angelegt." }
      ]
    },
    {
      direction: "[WooCommerce >> Connect]",
      title: "WooCommerce-Gebühren und Gutscheincodes als Rabatt abbilden",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Enthält eine WooCommerce-Bestellung zusätzliche Gebührenpositionen oder eingelöste Gutscheincodes, ermittelt dieser automatisierte Ablauf während der Auftragsübernahme zunächst den passenden Steuersatz für das Lieferland aus den in Xentral hinterlegten Steuersätzen. Für jede Gebührenposition und jeden Gutscheincode wird daraus eine eigene Rabattposition mit Bezeichnung, Netto- und Bruttobetrag sowie Steuersatz gebildet. Bei Gutscheincodes wird zusätzlich der jeweilige Code in der Bezeichnung hinterlegt. Bestellungen ohne Gebühren oder Gutscheincodes bleiben von diesem Ablauf unberührt.",
      mehrwert: "Ohne diesen Ablauf würden Gebührenpositionen und Gutscheincode-Rabatte aus WooCommerce nur als schwer nachvollziehbare Reduzierung oder Ergänzung des Gesamtbetrags in Xentral ankommen. Weil beide Fälle automatisch mit korrektem Steuersatz sowie Netto- und Bruttobetrag als eigene Rabattposition angelegt werden, bleibt für jede Bestellung nachvollziehbar, woher eine Preisänderung stammt, unabhängig davon, ob sie über eine Gebühr oder einen Gutscheincode zustande kam.",
      pitchOneLiner: "Gebühren und Gutscheincodes aus WooCommerce landen automatisch als eigene, nachvollziehbare Rabattposition in Xentral.",
      pitchText: "Kennst du das? Dein WooCommerce-Shop kennt gleich zwei Wege, den Bestellwert zu verändern, zusätzliche Gebühren und Gutscheincodes, aber in Xentral kommt am Ende nur eine unklare Gesamtsumme an. Woher die Abweichung stammt, musst du im Shop nachschlagen. Mit diesem Ablauf ermittelt Xentral automatisch den passenden Steuersatz für das Lieferland und legt für jede Gebührenposition und jeden Gutscheincode eine eigene Rabattposition an, mit Bezeichnung, Netto- und Bruttobetrag. Bei Gutscheincodes steht der jeweilige Code direkt in der Bezeichnung. So bleibt jede Preisänderung nachvollziehbar, egal über welchen Weg sie entstanden ist.",
      objections: [
        { einwand: "Werden Gebühren und Gutscheincodes unterschiedlich behandelt?", antwort: "Beide werden als eigene Rabattposition angelegt, bei Gutscheincodes wird zusätzlich der Code in der Bezeichnung hinterlegt, damit die Herkunft erkennbar bleibt." },
        { einwand: "Was passiert bei Bestellungen ohne Gebühren oder Gutscheincodes?", antwort: "Diese bleiben unverändert, der Ablauf legt ausschließlich dann eine Rabattposition an, wenn tatsächlich eine Gebühr oder ein Gutscheincode vorhanden ist." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Doppelte oder stornierte Transaktionen bei Shopify-Gutscheinbestellungen entfernen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bei Bestellungen, die über Shopify per Gutschein bezahlt wurden, prüft dieser automatisierte Ablauf vor der Auftragsübernahme die Liste der Transaktionen auf das Zahlungsgateway „gift_card“. Wird eine solche Transaktion gefunden, bereinigt eine eigene Funktion die komplette Transaktionsliste um überflüssige, zusätzliche Gutschein-Transaktionen, bevor die bereinigte Liste die ursprünglichen Transaktionsdaten der Bestellung ersetzt. Bestellungen ohne Gutschein-Zahlung bleiben von diesem Ablauf unberührt.",
      mehrwert: "Ohne diesen Ablauf könnten bei Gutschein-Bestellungen zusätzliche, nicht mehr gültige Transaktionseinträge in die Bestellung gelangen und dort zu falschen oder doppelten Zahlungsangaben führen. Weil die Transaktionsliste bei erkannten Gutschein-Bestellungen automatisch bereinigt wird, kommen ausschließlich die tatsächlich relevanten Transaktionen in Xentral an, ohne dass jemand die Bestellung händisch nachträglich korrigieren muss.",
      pitchOneLiner: "Bei Shopify-Gutscheinbestellungen bereinigt Xentral überflüssige Transaktionseinträge automatisch, bevor die Bestellung angelegt wird.",
      pitchText: "Kennst du das? Bei einer per Gutschein bezahlten Bestellung aus Shopify hängen manchmal zusätzliche, längst nicht mehr gültige Transaktionseinträge an der Bestellung, die in Xentral zu falschen oder doppelten Zahlungsangaben führen können. Ohne Bereinigung müsste jemand das händisch erkennen und korrigieren. Mit diesem Ablauf prüft Xentral jede Bestellung automatisch auf Gutschein-Zahlungen. Wird eine gefunden, bereinigt Xentral die komplette Transaktionsliste um überflüssige Einträge, noch bevor die Bestellung angelegt wird. Bestellungen ohne Gutschein-Zahlung bleiben davon unberührt. Deine Bestellungen kommen dadurch mit korrekten, eindeutigen Transaktionsdaten in Xentral an.",
      objections: [
        { einwand: "Betrifft das auch Bestellungen ohne Gutschein-Zahlung?", antwort: "Nein, der Ablauf greift ausschließlich, wenn unter den Transaktionen tatsächlich eine Gutschein-Zahlung erkannt wird." },
        { einwand: "Wie werden die überflüssigen Transaktionen erkannt?", antwort: "Über eine eigens dafür hinterlegte Funktion, die die Transaktionsliste bei erkannten Gutschein-Bestellungen automatisch bereinigt." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Bestellbeträge auf Checkout-Währung statt Shop-Basiswährung umstellen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Verkauft ein Shop über Shopify in mehreren Währungen, liefert Shopify Beträge standardmäßig zusätzlich in der Basiswährung des Shops, unabhängig davon, in welcher Währung der Kunde tatsächlich bezahlt hat. Dieser automatisierte Ablauf ersetzt vor der Auftragsübernahme systematisch alle relevanten Beträge der Bestellung, unter anderem Positionspreise, Steuerbeträge, Versandkosten, Rabatte und Zahlungstransaktionen, durch den jeweiligen Betrag in der tatsächlichen Checkout-Währung. Zusätzlich wird die Bestellwährung selbst auf die Checkout-Währung gesetzt.",
      mehrwert: "Ohne diesen Ablauf würden internationale Bestellungen mit abweichender Checkout-Währung teilweise mit Beträgen in der Basiswährung des Shops in Xentral ankommen, was zu falschen Rechnungsbeträgen und Kursverzerrungen führen kann. Weil alle relevanten Beträge automatisch auf die tatsächliche Zahlwährung des Kunden umgestellt werden, stimmen Rechnung und tatsächlich gezahlter Betrag zuverlässig überein, ohne dass jemand die Beträge nachträglich umrechnen oder korrigieren muss.",
      pitchOneLiner: "Bestellungen in Fremdwährung kommen automatisch mit dem tatsächlich gezahlten Betrag statt der Shop-Basiswährung in Xentral an.",
      pitchText: "Kennst du das? Ein Kunde bezahlt in deinem internationalen Shopify-Shop in seiner eigenen Währung, aber in Xentral tauchen manche Beträge trotzdem in der Basiswährung deines Shops auf. Am Ende passt die Rechnung nicht zum tatsächlich gezahlten Betrag. Mit diesem Ablauf ersetzt Xentral vor der Auftragsübernahme automatisch alle relevanten Beträge, Positionspreise, Steuern, Versandkosten, Rabatte und Zahlungen, durch den Betrag in der tatsächlichen Checkout-Währung. Auch die Bestellwährung selbst wird entsprechend gesetzt. Deine Rechnungen stimmen dadurch zuverlässig mit dem tatsächlich gezahlten Betrag überein, ganz ohne manuelle Nachrechnung.",
      objections: [
        { einwand: "Betrifft das auch Bestellungen ohne abweichende Checkout-Währung?", antwort: "Nein, in diesem Fall stimmen Shop- und Checkout-Währung ohnehin überein, der Ablauf ändert dann effektiv nichts an den Beträgen." },
        { einwand: "Werden auch Rabatte und Versandkosten berücksichtigt?", antwort: "Ja, der Ablauf deckt Positionspreise, Steuern, Versandkosten, Rabatte und Zahlungstransaktionen gleichermaßen ab." }
      ]
    },
    {
      direction: "[Connect >> Shopware6]",
      title: "Deutsche Artikelbezeichnung und -beschreibung aus Xentral-Freifeldern an Shopware 6 übergeben",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bevor Artikelstammdaten an Shopware 6 übergeben werden, liest dieser automatisierte Ablauf zwei Xentral-Freifelder eines Artikels aus, in denen die deutsche Artikelbezeichnung und Artikelbeschreibung hinterlegt sind, und übernimmt beide Werte direkt in die an Shopware 6 übergebene Standard-Artikelbezeichnung und -beschreibung.",
      mehrwert: "Ohne diesen Ablauf müsste die deutsche Artikelbezeichnung und -beschreibung zusätzlich direkt in Shopware 6 gepflegt werden, auch wenn sie bereits in Xentral hinterlegt ist. Weil beide Angaben automatisch aus denselben Xentral-Freifeldern übernommen werden, genügt die Pflege an einer einzigen Stelle in Xentral.",
      pitchOneLiner: "Deutsche Artikelbezeichnung und -beschreibung pflegst du einmal in Xentral, Shopware 6 übernimmt sie automatisch.",
      pitchText: "Kennst du das? Deine Artikelbezeichnung und -beschreibung stehen längst in Xentral, trotzdem müsstest du sie für Shopware 6 zusätzlich im Shop pflegen. Mit diesem Ablauf entfällt das doppelte Pflegen. Xentral liest die beiden dafür vorgesehenen Freifelder aus und übergibt Bezeichnung und Beschreibung direkt als Standardtext an Shopware 6. Änderst du die Angaben in Xentral, übernimmt der Shop sie beim nächsten Export automatisch mit. Du sparst dir damit die doppelte Pflege für jeden einzelnen Artikel, ganz ohne zusätzlichen Aufwand im Shop-Backend.",
      objections: [
        { einwand: "Ist das dasselbe wie der Ablauf für die Sprachübersetzungen?", antwort: "Nein, dieser Ablauf deckt ausschließlich die deutsche Standardbezeichnung und -beschreibung ab. Für weitere Sprachen sowie die Lieferzeit gibt es einen eigenen Ablauf." },
        { einwand: "Können beide Abläufe gleichzeitig laufen?", antwort: "Ja, dabei sollte aber darauf geachtet werden, dass beide Abläufe unterschiedliche Freifeld-Nummern verwenden, damit es zu keiner Überschneidung kommt." }
      ]
    },
    {
      direction: "[Xentral]",
      title: "Auftrags-Label setzen bei Erstbestellung eines Kunden",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Wird ein Auftrag angelegt, prüft dieser automatisierte Ablauf, ob es sich um die erste Bestellung der jeweiligen Kundennummer handelt. Ist das der Fall, wird der Auftrag automatisch mit einem oder mehreren frei konfigurierbaren Labels versehen, standardmäßig mit „erstbestellung“. Hat die Kundennummer bereits zuvor bestellt, bleibt der Auftrag unverändert. Optional lässt sich zusätzlich eine Meldung an die Systemstatus-Seite senden, sobald eine Erstbestellung erkannt wurde.",
      mehrwert: "Ohne diesen Ablauf müsste jemand händisch prüfen oder sich merken, welche Aufträge von Neukunden stammen, um sie entsprechend zu kennzeichnen oder weiterzubearbeiten, etwa für eine persönliche Begrüßung oder eine gezielte Nachfassaktion. Weil die Erstbestellung automatisch anhand der Kundennummer erkannt und mit einem Label versehen wird, lassen sich Aufträge von Neukunden in Xentral jederzeit auf einen Blick filtern und gezielt weiterverarbeiten.",
      pitchOneLiner: "Die erste Bestellung eines Kunden erkennt Xentral automatisch und versieht den Auftrag mit einem eigenen Label.",
      pitchText: "Kennst du das? Ein neuer Kunde bestellt zum ersten Mal, aber im Auftrag sieht das genauso aus wie jede andere Bestellung. Ob es sich um eine Erstbestellung handelt, müsstest du selbst herausfinden. Mit diesem Ablauf prüft Xentral bei jedem neuen Auftrag automatisch, ob die Kundennummer zuvor schon einmal bestellt hat. Handelt es sich um die erste Bestellung, versieht Xentral den Auftrag automatisch mit einem Label, standardmäßig „erstbestellung“. So filterst du Neukunden-Aufträge jederzeit auf einen Blick, für eine persönliche Begrüßung, eine gezielte Nachfassaktion oder einfach zur Übersicht, ganz ohne selbst mitzuzählen.",
      objections: [
        { einwand: "Lässt sich das verwendete Label anpassen?", antwort: "Ja, über einen Parameter lässt sich eine kommagetrennte Liste beliebiger Labels hinterlegen, standardmäßig ist es 'erstbestellung'." },
        { einwand: "Wie erkennt der Ablauf, dass es die erste Bestellung ist?", antwort: "Über die Kundennummer im Auftrag: Xentral prüft, wie viele Aufträge zu dieser Nummer bereits existieren, und setzt das Label nur bei genau einem Treffer." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Steuersatz für Bestellungen nach Polen aus Xentral übernehmen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Geht eine Bestellung an eine Lieferadresse in Polen, ermittelt dieser automatisierte Ablauf vor der Auftragsübernahme den passenden Steuersatz aus den in Xentral hinterlegten Steuersätzen für dieses Land und überschreibt damit den von Shopify gelieferten Steuersatz an Positionen, Versandkosten und der allgemeinen Steuerzeile der Bestellung. Bestellungen mit anderer Lieferadresse bleiben von diesem Ablauf unberührt.",
      mehrwert: "Ohne diesen Ablauf könnte bei Bestellungen nach Polen ein von Shopify gelieferter, nicht passender Steuersatz in Xentral ankommen. Weil der Steuersatz für dieses Land automatisch direkt aus den in Xentral hinterlegten Steuersätzen übernommen wird, stimmt die Steuerangabe zuverlässig, ohne dass jemand die Bestellung nachträglich korrigieren muss.",
      pitchOneLiner: "Bei Bestellungen nach Polen übernimmt Xentral den korrekten Steuersatz automatisch aus den eigenen Steuereinstellungen.",
      pitchText: "Kennst du das? Eine Bestellung geht nach Polen, aber der von Shopify gelieferte Steuersatz stimmt nicht mit dem in Xentral hinterlegten Wert überein. Am Ende muss jemand die Bestellung händisch korrigieren, bevor sie weiterverarbeitet werden kann. Mit diesem Ablauf prüft Xentral bei jeder Bestellung automatisch, ob die Lieferadresse in Polen liegt. Ist das der Fall, ermittelt Xentral den passenden Steuersatz direkt aus den eigenen Steuereinstellungen und überschreibt damit den Wert an Positionen, Versandkosten und der allgemeinen Steuerzeile. Bestellungen in andere Länder bleiben unverändert. Deine Bestellungen nach Polen kommen dadurch immer mit dem richtigen Steuersatz an.",
      objections: [
        { einwand: "Lässt sich der Ablauf auch für andere Länder einrichten?", antwort: "Ja, das Grundprinzip, Steuersatz aus Xentral statt aus dem Shop übernehmen, lässt sich auf jedes Land übertragen, aktuell ist er auf Polen eingerichtet." },
        { einwand: "Werden auch Versandkosten korrigiert?", antwort: "Ja, neben den Artikelpositionen wird auch der Steuersatz der Versandkosten und der allgemeinen Steuerzeile der Bestellung angepasst." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Fehlerhafte Steuersätze bei 0€-Steuerbeträgen aus Shopify korrigieren",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Vor der Auftragsübernahme prüft dieser automatisierte Ablauf alle Steuerzeilen einer Bestellung, an Artikelpositionen, Versandkosten und der allgemeinen Steuerzeile, auf eine bestimmte Konstellation: einen Steuersatz über 0,01 bei gleichzeitig tatsächlich berechnetem Steuerbetrag von 0€. Tritt dieser Widerspruch auf, wird der Steuersatz der betroffenen Zeile auf 0% korrigiert und die Änderung intern zur Nachvollziehbarkeit gekennzeichnet.",
      mehrwert: "Ohne diesen Ablauf könnten Bestellungen mit einem widersprüchlichen Steuersatz, zum Beispiel 19% bei tatsächlich 0€ berechneter Steuer, unverändert in Xentral ankommen und dort zu falschen Steuerangaben führen. Weil dieser Widerspruch automatisch erkannt und der Steuersatz entsprechend korrigiert wird, stimmen Steuerangabe und tatsächlich berechneter Betrag zuverlässig überein, ohne dass jemand jede Bestellung einzeln prüfen muss.",
      pitchOneLiner: "Widersprüchliche Steuersätze aus Shopify, ein Prozentsatz ohne tatsächlichen Steuerbetrag, korrigiert Xentral automatisch.",
      pitchText: "Kennst du das? Eine Bestellung aus Shopify zeigt an einer Position einen Steuersatz von 19%, obwohl tatsächlich 0€ Steuer berechnet wurden. Diese Bestellungen brauchen eigentlich eine manuelle Prüfung, bevor sie weiterverarbeitet werden können. Mit diesem Ablauf prüft Xentral vor der Auftragsübernahme automatisch alle Steuerzeilen der Bestellung, an Positionen, Versandkosten und der allgemeinen Steuerzeile, auf genau diesen Widerspruch. Findet sich ein Steuersatz ohne passenden Steuerbetrag, korrigiert Xentral ihn automatisch auf 0%. Die Korrektur wird zur Nachvollziehbarkeit intern gekennzeichnet. Deine Bestellungen kommen dadurch mit stimmigen Steuerangaben in Xentral an, ganz ohne manuelle Prüfung jeder einzelnen Position.",
      objections: [
        { einwand: "Wie wird der Widerspruch erkannt?", antwort: "Der Ablauf prüft, ob eine Steuerzeile einen Satz über 0,01 ausweist, während der tatsächlich berechnete Steuerbetrag gleichzeitig 0€ beträgt. Nur in diesem Fall greift die Korrektur." },
        { einwand: "Bleibt die Korrektur nachvollziehbar?", antwort: "Ja, jede Anpassung wird intern mit einem eigenen Kennzeichen versehen, sodass sich korrigierte Steuersätze im Nachhinein erkennen lassen." }
      ]
    },
    {
      direction: "[Connect >> Xentral]",
      title: "Übersetzte Artikeltexte je Bestellsprache in der Bestellung anzeigen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Ist für eine Bestellung konfiguriert, dass Artikelbezeichnung und -beschreibung aus Xentral stammen sollen, ermittelt dieser automatisierte Ablauf während der Auftragsübernahme die Sprache der Bestellung. Ist die Sprache Deutsch oder nicht gesetzt, bleibt die Standardbezeichnung aus Xentral unverändert. Für Englisch werden die Artikeltexte aus einer externen Quelle geladen, für alle weiteren Sprachen aus den in Xentral hinterlegten Artikelübersetzungen. Wird für die jeweilige Bestellsprache ein passender Text gefunden, ersetzt er Artikelbezeichnung und -beschreibung an der jeweiligen Position.",
      mehrwert: "Ohne diesen Ablauf würde bei fremdsprachigen Bestellungen die deutsche Standardbezeichnung aus Xentral angezeigt, selbst wenn eine passende Übersetzung bereits vorliegt. Weil Artikelbezeichnung und -beschreibung automatisch anhand der erkannten Bestellsprache ausgetauscht werden, erscheinen Belege und interne Dokumente zu einer Bestellung in der jeweils passenden Sprache, ohne dass jemand die Position von Hand anpassen muss.",
      pitchOneLiner: "Für jede Bestellsprache zeigt Xentral automatisch die passend übersetzte Artikelbezeichnung an, statt immer nur die deutsche.",
      pitchText: "Kennst du das? Ein Kunde bestellt in einer anderen Sprache, aber an der Bestellposition in Xentral steht trotzdem nur die deutsche Artikelbezeichnung, obwohl längst eine passende Übersetzung hinterlegt ist. Mit diesem Ablauf prüft Xentral bei jeder Bestellung automatisch die erkannte Sprache. Liegt eine passende Übersetzung vor, tauscht Xentral Artikelbezeichnung und -beschreibung an der Position automatisch gegen die übersetzte Version. Ist die Bestellung deutsch oder die Sprache nicht gesetzt, bleibt alles wie gewohnt. Deine Belege und internen Dokumente zeigen dadurch für jede Bestellung die passende Sprache, ganz ohne manuelles Nachpflegen einzelner Positionen.",
      objections: [
        { einwand: "Woher kommt die erkannte Bestellsprache?", antwort: "Aus der Sprache, die der Bestellung zugeordnet ist, zum Beispiel über einen eigenen Ablauf anhand des Rechnungslands." },
        { einwand: "Was passiert, wenn keine Übersetzung für die Sprache vorliegt?", antwort: "Dann bleibt die ursprüngliche Artikelbezeichnung und -beschreibung unverändert, der Ablauf ersetzt nur bei einem tatsächlichen Treffer." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Bestellsprache anhand des Rechnungsland-Ländercodes festlegen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Anhand des Ländercodes der Rechnungsadresse legt dieser automatisierte Ablauf während der Auftragsübernahme die Sprache der Bestellung fest. Für Deutschland, die Schweiz und Österreich wird die Sprache auf Deutsch gesetzt, für alle anderen Länder auf Englisch.",
      mehrwert: "Ohne diesen Ablauf müsste die passende Sprache für Belege und interne Dokumente einer Bestellung anderweitig ermittelt oder von Hand festgelegt werden. Weil die Sprache automatisch aus dem Ländercode der Rechnungsadresse abgeleitet wird, liegt zu jeder Bestellung von Anfang an eine sinnvolle Standardsprache vor, auf die weitere Abläufe, etwa für übersetzte Artikeltexte, direkt aufbauen können.",
      pitchOneLiner: "Aus dem Rechnungsland leitet Xentral automatisch die passende Bestellsprache ab, Deutsch für DACH, Englisch für den Rest.",
      pitchText: "Kennst du das? Eine Bestellung braucht für Belege und Dokumente eine sinnvolle Sprache, aber woher die kommen soll, ist oft nicht eindeutig festgelegt. Mit diesem Ablauf legt Xentral die Bestellsprache automatisch anhand des Ländercodes der Rechnungsadresse fest. Kommt die Bestellung aus Deutschland, der Schweiz oder Österreich, setzt Xentral die Sprache auf Deutsch, bei allen anderen Ländern auf Englisch. Diese Sprache steht damit von Anfang an zur Verfügung und lässt sich von weiteren Abläufen direkt weiterverwenden, zum Beispiel um passend übersetzte Artikeltexte anzuzeigen. Manuelles Festlegen der Sprache entfällt damit vollständig.",
      objections: [
        { einwand: "Lassen sich weitere Länder oder Sprachen ergänzen?", antwort: "Ja, die Zuordnung von Ländercode zu Sprache lässt sich um beliebige weitere Länder erweitern." },
        { einwand: "Arbeitet das mit dem Ablauf für übersetzte Artikeltexte zusammen?", antwort: "Ja, die hier gesetzte Bestellsprache ist genau die Grundlage, die der Ablauf für übersetzte Artikeltexte je Bestellsprache auswertet." }
      ]
    },
    {
      direction: "[Connect >> Tradebyte]",
      title: "Sendungen mit falscher Trackingnummer-Anzahl von der Übergabe an Tradebyte ausschließen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bevor Trackingdaten an Tradebyte übergeben werden, zählt dieser automatisierte Ablauf, wie viele Trackingnummern eine Sendung tatsächlich enthält. Liegt die Anzahl nicht bei genau zwei, wird die Übergabe automatisch abgebrochen und mit dem Abbruchgrund „Wrong number of tracking numbers“ versehen. Nur Sendungen mit der erwarteten Anzahl an Trackingnummern werden regulär weiterverarbeitet.",
      mehrwert: "Ohne diesen Ablauf könnten Sendungen mit einer unvollständigen oder überzähligen Anzahl an Trackingnummern unbemerkt an Tradebyte übergeben werden, was dort zu falsch zugeordneten oder fehlenden Sendungsinformationen führen kann. Weil die Anzahl der Trackingnummern vor jeder Übergabe automatisch geprüft wird, kommen bei Tradebyte ausschließlich Sendungen mit vollständigen, korrekt zählbaren Trackingdaten an, ohne dass jemand jede Sendung einzeln kontrollieren muss.",
      pitchOneLiner: "Sendungen mit einer falschen Anzahl an Trackingnummern bricht Xentral automatisch ab, statt sie fehlerhaft an Tradebyte zu übergeben.",
      pitchText: "Kennst du das? Eine Sendung hat plötzlich nur eine statt zwei Trackingnummern, aber das fällt erst bei Tradebyte auf, wenn die Sendungsverfolgung schon nicht mehr richtig funktioniert. Mit diesem Ablauf prüft Xentral vor jeder Übergabe automatisch, wie viele Trackingnummern eine Sendung enthält. Stimmt die Anzahl nicht mit den erwarteten zwei Nummern überein, bricht Xentral die Übergabe an Tradebyte automatisch ab und vermerkt den Grund. Nur vollständige Sendungen werden regulär weitergegeben. Fehlerhafte Trackingdaten fallen dadurch schon in Xentral auf, statt erst bei Tradebyte oder beim Kunden.",
      objections: [
        { einwand: "Warum müssen es genau zwei Trackingnummern sein?", antwort: "Die Anbindung an Tradebyte ist für Sendungen mit genau zwei Trackingnummern ausgelegt, jede andere Anzahl deutet auf ein Problem bei der Sendungsdatenerzeugung hin." },
        { einwand: "Was passiert mit abgebrochenen Sendungen?", antwort: "Sie werden nicht an Tradebyte übergeben und lassen sich anhand des vermerkten Abbruchgrunds gezielt nachverfolgen." }
      ]
    },
    {
      direction: "[Connect >> Tradebyte]",
      title: "Rücksendenummern von echten Trackingnummern für Tradebyte trennen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Enthält das an Tradebyte übergebene Trackingfeld einer Sendung mehrere, durch Komma getrennte Nummern, prüft dieser automatisierte Ablauf jede einzelne Nummer anhand eines bekannten Nummernpräfixes, ob es sich um eine tatsächliche Trackingnummer oder um eine Rücksendenummer handelt. Echte Trackingnummern werden in einem eigenen Feld gesammelt, Rücksendenummern separat in einem zweiten Feld als Rücksende-Vorschlag. Beide Listen werden anschließend wieder zu kommagetrennten Werten zusammengeführt und ersetzen die ursprünglichen, gemischten Trackingdaten der Sendung.",
      mehrwert: "Ohne diesen Ablauf würden echte Trackingnummern und Rücksendenummern gemeinsam in einem Feld an Tradebyte übergeben, wodurch sich beide Nummernarten dort nicht mehr zuverlässig unterscheiden lassen. Weil beide Nummernarten automatisch anhand ihres Präfixes getrennt und in eigene Felder geschrieben werden, stehen bei Tradebyte Trackingnummer und Rücksendenummer sauber getrennt zur Verfügung, ohne dass jemand die Werte händisch auseinandersortieren muss.",
      pitchOneLiner: "Trackingnummer und Rücksendenummer trennt Xentral automatisch in eigene Felder, bevor die Sendung an Tradebyte geht.",
      pitchText: "Kennst du das? In einer Sendung stecken mehrere Nummern in einem Feld, echte Trackingnummern und Rücksendenummern gemischt, und bei Tradebyte lässt sich nicht mehr sauber erkennen, welche Nummer wofür gedacht ist. Mit diesem Ablauf prüft Xentral jede Nummer einer Sendung automatisch anhand eines bekannten Präfixes. Handelt es sich um eine echte Trackingnummer, landet sie in einem eigenen Feld, Rücksendenummern werden separat als Rücksende-Vorschlag gesammelt. Beide Listen werden anschließend wieder zusammengeführt und ersetzen die ursprünglichen, gemischten Daten der Sendung. Bei Tradebyte kommen Trackingnummer und Rücksendenummer dadurch immer klar getrennt an, ganz ohne manuelles Nachsortieren.",
      objections: [
        { einwand: "Wie erkennt der Ablauf, welche Nummer eine Rücksendenummer ist?", antwort: "Anhand eines festgelegten Nummernpräfixes, das echte Trackingnummern von Rücksendenummern unterscheidet." },
        { einwand: "Gehen dabei Nummern verloren?", antwort: "Nein, jede Nummer wird eindeutig einer der beiden Kategorien zugeordnet und in das jeweils passende Feld übernommen." }
      ]
    },
    {
      direction: "[Otto >> Connect]",
      title: "Autoshipping für Otto-Bestellungen automatisch deaktivieren",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Wird eine Bestellung aus dem Otto-Marktplatz an Xentral übergeben, prüft dieser automatisierte Ablauf während der Auftragsübernahme, aus welchem Vertriebskanal die Bestellung stammt. Handelt es sich um eine Otto-Bestellung, wird die automatische Versandauslösung für diesen Auftrag deaktiviert. Bestellungen aus anderen Kanälen bleiben von diesem Ablauf unberührt und behalten die automatische Versandauslösung.",
      mehrwert: "Bei Otto-Bestellungen ist häufig ein zusätzlicher, manueller Schritt vor dem Versand notwendig, etwa eine Freigabe oder Prüfung, bevor das Paket tatsächlich auf den Weg geht. Weil die automatische Versandauslösung für diese Bestellungen automatisch deaktiviert wird, verhindert der Ablauf einen vorzeitigen, ungeprüften Versand, ohne dass jemand den Vertriebskanal jeder einzelnen Bestellung von Hand kontrollieren muss.",
      pitchOneLiner: "Bei Bestellungen aus dem Otto-Marktplatz deaktiviert Xentral die automatische Versandauslösung, damit nichts vorzeitig verschickt wird.",
      pitchText: "Kennst du das? Eine Bestellung vom Otto-Marktplatz braucht vor dem Versand noch einen zusätzlichen Check, aber die automatische Versandauslösung schickt das Paket trotzdem sofort raus. Mit diesem Ablauf prüft Xentral bei jeder Bestellung automatisch den Vertriebskanal, direkt während der Auftragsübernahme. Kommt die Bestellung von Otto, deaktiviert Xentral die automatische Versandauslösung für genau diesen Auftrag. Bestellungen aus anderen Kanälen laufen unverändert weiter und behalten die automatische Auslösung. So verschwindet das Risiko, dass eine Otto-Bestellung ungeprüft verschickt wird, ganz ohne dass jemand jede Bestellung einzeln kontrollieren muss.",
      objections: [
        { einwand: "Betrifft das auch Bestellungen aus anderen Marktplätzen?", antwort: "Nein, der Ablauf greift ausschließlich bei Bestellungen, die als Otto-Marktplatz-Kanal erkannt werden, alle anderen Kanäle bleiben unverändert." },
        { einwand: "Muss der Versand dann komplett von Hand ausgelöst werden?", antwort: "Ja, für diese Bestellungen entscheidet ihr selbst, wann der Versand ausgelöst wird, der Ablauf verhindert lediglich die automatische Auslösung." }
      ]
    },
    {
      direction: "[Connect >> Shopify]",
      title: "Suffix aus Artikelnummer in Trackingrückmeldung an Shopify entfernen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bevor Trackingdaten an Shopify zurückgemeldet werden, entfernt dieser automatisierte Ablauf einen fest definierten Suffix von der Artikelnummer jeder Bestellposition in der Trackingrückmeldung. Der zu entfernende Suffix ist als Konfigurationswert hinterlegt und wird bei jeder Position der Sendung automatisch abgeschnitten, bevor die Rückmeldung an Shopify übergeben wird.",
      mehrwert: "Enthält die Artikelnummer in Xentral einen zusätzlichen Suffix, der in Shopify nicht bekannt ist, kann die Trackingrückmeldung dort nicht der richtigen Bestellposition zugeordnet werden. Weil der Suffix automatisch vor der Übergabe entfernt wird, erreicht die Trackinginformation in Shopify zuverlässig die richtige Position, ohne dass jemand die Artikelnummern händisch anpassen muss.",
      pitchOneLiner: "Einen zusätzlichen Suffix an der Artikelnummer entfernt Xentral automatisch, bevor die Trackingrückmeldung bei Shopify ankommt.",
      pitchText: "Kennst du das? Die Artikelnummer in Xentral trägt einen zusätzlichen Suffix, den Shopify so nicht kennt, und die Trackingrückmeldung landet deshalb nicht zuverlässig an der richtigen Position. Mit diesem Ablauf entfernt Xentral den hinterlegten Suffix automatisch von der Artikelnummer jeder einzelnen Bestellposition, bevor die Trackingdaten an Shopify zurückgemeldet werden. Der Suffix selbst lässt sich als eigener Konfigurationswert flexibel anpassen, ganz ohne Eingriff in den restlichen Ablauf. Deine Kund:innen sehen die Sendungsverfolgung dadurch zuverlässig an der richtigen Bestellposition, ganz ohne manuelles Nacharbeiten der Artikelnummern.",
      objections: [
        { einwand: "Lässt sich der Suffix anpassen?", antwort: "Ja, der zu entfernende Suffix ist als eigener Konfigurationswert hinterlegt und lässt sich jederzeit ändern." },
        { einwand: "Betrifft das auch Artikelnummern ohne diesen Suffix?", antwort: "Nein, das Entfernen wirkt sich nur aus, wenn die Artikelnummer tatsächlich mit dem hinterlegten Suffix endet, alle anderen bleiben unverändert." }
      ]
    },
    {
      direction: "[Xentral]",
      title: "Artikelbaum-Kategorie automatisch anhand der Artikelkategorie zuordnen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Wird ein neuer Artikel in Xentral angelegt, ermittelt dieser automatisierte Ablauf die hinterlegte Artikelkategorie des Artikels und gleicht sie mit den verfügbaren Kategorien im Artikelbaum ab. Findet sich eine Kategorie mit übereinstimmendem Namen, wird der Artikel automatisch dieser Artikelbaum-Kategorie zugeordnet.",
      mehrwert: "Ohne diesen Ablauf müsste die passende Artikelbaum-Kategorie bei jedem neuen Artikel manuell ausgewählt werden, auch wenn die Zuordnung anhand der bereits vorhandenen Artikelkategorie eindeutig ist. Weil die Zuordnung automatisch anhand des Kategorienamens erfolgt, stehen neue Artikel direkt nach dem Anlegen korrekt im Artikelbaum eingeordnet, ohne zusätzlichen Pflegeaufwand.",
      pitchOneLiner: "Die passende Artikelbaum-Kategorie ordnet Xentral neuen Artikeln automatisch anhand ihrer Artikelkategorie zu.",
      pitchText: "Kennst du das? Ein neuer Artikel wird angelegt, aber die Einordnung in den Artikelbaum bleibt zunächst offen, obwohl die Artikelkategorie längst feststeht. Jemand muss die passende Artikelbaum-Kategorie erst noch von Hand auswählen. Mit diesem Ablauf gleicht Xentral bei jedem neuen Artikel automatisch die Artikelkategorie mit den verfügbaren Kategorien im Artikelbaum ab. Stimmt der Name überein, ordnet Xentral den Artikel direkt der passenden Artikelbaum-Kategorie zu. Neue Artikel stehen dadurch von Anfang an korrekt eingeordnet im Artikelbaum, ganz ohne manuelle Zuordnung.",
      objections: [
        { einwand: "Was passiert, wenn keine passende Kategorie gefunden wird?", antwort: "Dann bleibt die Zuordnung offen, der Ablauf greift ausschließlich bei einer eindeutigen Namensübereinstimmung." },
        { einwand: "Funktioniert das auch bei nachträglichen Änderungen der Artikelkategorie?", antwort: "Der Ablauf reagiert auf das Anlegen neuer Artikel, bei nachträglichen Kategorieänderungen müsste die Zuordnung entsprechend erneut angestoßen werden." }
      ]
    },
    {
      direction: "[Connect >> Shopify]",
      title: "Xentral-Freifelder als Shopify-Metafelder übergeben inklusive automatischer Bereinigung",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Nach dem Export eines Artikels an Shopify übergibt dieser automatisierte Ablauf eine konfigurierbare Liste von Xentral-Freifeldern zusätzlich als Metafelder an das jeweilige Haupt- oder Variantenprodukt. Anschließend gleicht der Ablauf die tatsächlich in Shopify vorhandenen Metafelder mit den aktuellen Freifeldwerten in Xentral ab. Metafelder, für die in Xentral kein entsprechender Freifeldwert mehr vorliegt, werden automatisch in Shopify gelöscht.",
      mehrwert: "Ohne diesen Ablauf könnten in Shopify veraltete Metafelder stehen bleiben, deren Wert in Xentral längst geleert oder entfernt wurde, was zu widersprüchlichen Angaben im Shop führen kann. Weil neue und geänderte Freifeldwerte automatisch als Metafelder übertragen und nicht mehr benötigte Metafelder automatisch gelöscht werden, bleiben die Metafelder in Shopify dauerhaft synchron mit dem aktuellen Stand in Xentral, ohne dass jemand sie händisch nachpflegen oder aufräumen muss.",
      pitchOneLiner: "Freifelder übergibt Xentral automatisch als Metafelder an Shopify und räumt veraltete Metafelder gleich mit auf.",
      pitchText: "Kennst du das? Ein Freifeld wird in Xentral geändert oder geleert, aber das zugehörige Metafeld in Shopify bleibt einfach stehen, mit einem längst veralteten Wert. Mit diesem Ablauf übergibt Xentral nach jedem Artikelexport eine frei konfigurierbare Liste von Freifeldern automatisch als Metafelder an Shopify, für Haupt- und Variantenprodukte gleichermaßen. Zusätzlich prüft Xentral, welche Metafelder in Shopify keinen passenden Freifeldwert mehr haben, und löscht sie automatisch. Deine Metafelder in Shopify bleiben dadurch dauerhaft aktuell, ganz ohne manuelles Nachpflegen oder Aufräumen.",
      objections: [
        { einwand: "Welche Freifelder werden übertragen?", antwort: "Das ist über eine konfigurierbare Liste von Freifeld-Nummern frei einstellbar, standardmäßig ist eine Auswahl an gängigen Freifeldern hinterlegt." },
        { einwand: "Werden auch Metafelder gelöscht, die gar nicht aus Xentral stammen?", antwort: "Nein, die Bereinigung betrifft ausschließlich Metafelder, die zuvor über diesen Ablauf aus Freifeldern angelegt wurden." }
      ]
    },
    {
      direction: "[Shopware >> Connect]",
      title: "Bestellungen mit Mirakl-Zahlungsmethode einem eigenen Xentral-Projekt zuordnen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bei Bestellungen aus dem Shopware-Shop prüft dieser automatisierte Ablauf während der Auftragsübernahme jede Transaktion auf die hinterlegte Zahlungsmethode. Wird die Zahlungsmethode „Mirakl Payment Method“ erkannt, ordnet der Ablauf die Bestellung automatisch einem eigenen, fest hinterlegten Xentral-Projekt zu. Bestellungen mit anderen Zahlungsmethoden bleiben von diesem Ablauf unberührt.",
      mehrwert: "Bestellungen, die über einen angebundenen Marktplatz mit eigener Zahlungsabwicklung eingehen, lassen sich buchhalterisch und organisatorisch oft klarer trennen, wenn sie einem eigenen Projekt zugeordnet sind. Weil die Zuordnung automatisch anhand der erkannten Zahlungsmethode erfolgt, landen die passenden Bestellungen direkt im richtigen Projekt, ohne dass jemand jede Bestellung einzeln von Hand zuordnen muss.",
      pitchOneLiner: "Bestellungen mit einer bestimmten Zahlungsmethode ordnet Xentral automatisch dem passenden Projekt zu.",
      pitchText: "Kennst du das? Bestellungen über einen bestimmten Zahlungsweg sollen eigentlich in einem eigenen Projekt landen, aber die Zuordnung passiert bislang von Hand, Bestellung für Bestellung. Mit diesem Ablauf prüft Xentral bei jeder Bestellung automatisch die verwendete Zahlungsmethode, direkt während der Auftragsübernahme. Wird die hinterlegte Zahlungsmethode erkannt, ordnet Xentral die Bestellung direkt dem passenden Projekt zu. Bestellungen mit anderen Zahlungsmethoden bleiben unverändert und landen im regulären Projekt. Deine Projektzuordnung stimmt dadurch von Anfang an, ganz ohne manuelles Nachsortieren.",
      objections: [
        { einwand: "Lässt sich die Zahlungsmethode für die Zuordnung anpassen?", antwort: "Die Erkennung ist auf eine bestimmte Zahlungsmethode ausgelegt, für weitere Zahlungsmethoden lässt sich die Prüfung um zusätzliche Fälle erweitern." },
        { einwand: "Was passiert mit Bestellungen ohne diese Zahlungsmethode?", antwort: "Sie bleiben unverändert und landen im regulär vorgesehenen Projekt." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Versandart anhand konfigurierbarer Shopify-Tag-Zuordnung setzen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Über bis zu 30 frei konfigurierbare Zuordnungen im Format „Tag,Versandart-ID“ gleicht dieser automatisierte Ablauf während der Auftragsübernahme die Tags einer Shopify-Bestellung mit den hinterlegten Zuordnungen ab. Wird ein passender Tag gefunden, setzt der Ablauf die Versandart der Bestellung auf die zugeordnete Versandart-ID. Die Reihenfolge der Zuordnungen entscheidet dabei, welche Zuordnung bei mehreren passenden Tags gewinnt. Bestellungen ohne passenden Tag oder ohne Tags bleiben unverändert.",
      mehrwert: "Ohne diesen Ablauf müsste die passende Versandart bei taggesteuerten Sonderfällen von Hand nachgetragen oder über feste Einzellösungen für jeden Tag separat abgebildet werden. Weil sich beliebig viele Tag-zu-Versandart-Zuordnungen zentral konfigurieren lassen, passt sich der Ablauf flexibel an neue Anforderungen an, ohne dass für jeden neuen Tag ein eigener Ablauf gebaut werden muss.",
      pitchOneLiner: "Bis zu 30 frei konfigurierbare Tag-zu-Versandart-Zuordnungen setzt Xentral automatisch bei jeder passenden Bestellung.",
      pitchText: "Kennst du das? Ein bestimmter Shopify-Tag soll eigentlich eine bestimmte Versandart auslösen, aber jede neue Tag-Regel bedeutet bisher zusätzlichen Aufwand. Mit diesem Ablauf hinterlegst du bis zu 30 Zuordnungen im einfachen Format Tag,Versandart-ID. Xentral gleicht bei jeder Bestellung automatisch die vorhandenen Tags mit deinen Zuordnungen ab und setzt die passende Versandart, sobald ein Tag übereinstimmt. Bei mehreren passenden Tags entscheidet die Reihenfolge deiner Zuordnungen. Bestellungen ohne passenden Tag bleiben unverändert. Neue Tag-Regeln legst du dadurch selbst fest, ganz ohne zusätzliche Programmierung.",
      objections: [
        { einwand: "Was passiert, wenn mehrere Tags gleichzeitig passen?", antwort: "Die erste passende Zuordnung in der konfigurierten Reihenfolge gewinnt, nachfolgende Treffer werden ignoriert." },
        { einwand: "Wie viele Zuordnungen lassen sich hinterlegen?", antwort: "Bis zu 30 Tag-zu-Versandart-Zuordnungen lassen sich parallel konfigurieren." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Stripe-Transaktions-ID aus Shopify-Bestellattribut übernehmen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Bei Bestellungen, die über Stripe bezahlt wurden, prüft dieser automatisierte Ablauf während der Auftragsübernahme die benutzerdefinierten Attribute der Shopify-Bestellung auf ein Attribut mit dem Schlüssel „STRIPE_TRANSACTION_ID“. Wird dieses Attribut gefunden, übernimmt der Ablauf den hinterlegten Wert automatisch als Transaktions-ID der Bestellung.",
      mehrwert: "Ohne diesen Ablauf trägt eine über Stripe bezahlte Bestellung zunächst nur eine interne, von Shopify vergebene Transaktions-ID, die sich nicht direkt einem Eintrag in den Stripe-Auszahlungen zuordnen lässt. Weil die tatsächliche Stripe-Transaktions-ID automatisch aus dem Bestellattribut übernommen wird, lässt sich jede Zahlung direkt mit den Angaben von Stripe abgleichen, ohne die ID händisch nachzuschlagen.",
      pitchOneLiner: "Die echte Stripe-Transaktions-ID übernimmt Xentral automatisch aus dem Bestellattribut, kein Nachschlagen mehr nötig.",
      pitchText: "Kennst du das? Eine Bestellung wurde über Stripe bezahlt, aber in Xentral steht nur eine interne Transaktions-ID, die sich nicht direkt den Stripe-Auszahlungen zuordnen lässt. Für den Zahlungsabgleich musst du die echte ID jedes Mal von Hand nachschlagen. Mit diesem Ablauf prüft Xentral bei jeder Bestellung automatisch das dafür vorgesehene Bestellattribut. Ist die tatsächliche Stripe-Transaktions-ID hinterlegt, übernimmt Xentral sie direkt als Transaktions-ID der Bestellung. Deine Buchhaltung kann jede Zahlung dadurch direkt mit den Stripe-Auszahlungen abgleichen, ganz ohne Referenzen händisch zusammenzutragen.",
      objections: [
        { einwand: "Woher stammt das Bestellattribut mit der Stripe-ID?", antwort: "Es wird beim Checkout über die Stripe-Integration des Shops gesetzt und von Xentral lediglich ausgelesen." },
        { einwand: "Was passiert, wenn das Attribut fehlt?", antwort: "Dann bleibt die ursprüngliche Transaktions-ID unverändert, der Ablauf greift ausschließlich bei vorhandenem Attribut." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Automatischen Versand bei einer bestimmten SKU stoppen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Enthält eine Bestellung eine fest konfigurierte Artikelnummer, deaktiviert dieser automatisierte Ablauf während der Auftragsübernahme die automatische Versandauslösung für den gesamten Auftrag. Dafür prüft der Ablauf jede Bestellposition auf Übereinstimmung mit der hinterlegten Artikelnummer. Enthält die Bestellung diese Artikelnummer nicht, bleibt die automatische Versandauslösung unverändert erhalten.",
      mehrwert: "Bestimmte Artikel erfordern vor dem Versand oft eine zusätzliche Prüfung, etwa eine individuelle Anpassung oder eine manuelle Freigabe. Weil die automatische Versandauslösung bei Bestellungen mit dieser Artikelnummer automatisch deaktiviert wird, verhindert der Ablauf einen vorzeitigen Versand, ohne dass jemand jede Bestellung auf diesen Artikel hin von Hand kontrollieren muss.",
      pitchOneLiner: "Bestellungen mit einer bestimmten Artikelnummer stoppt Xentral automatisch beim automatischen Versand.",
      pitchText: "Kennst du das? Ein bestimmter Artikel braucht vor dem Versand noch eine zusätzliche Prüfung, aber die automatische Versandauslösung schickt die Bestellung trotzdem sofort raus. Mit diesem Ablauf prüft Xentral bei jeder Bestellung automatisch, ob die hinterlegte Artikelnummer enthalten ist. Ist das der Fall, deaktiviert Xentral die automatische Versandauslösung für den gesamten Auftrag. Bestellungen ohne diesen Artikel laufen unverändert weiter. So verschwindet das Risiko, dass ein prüfungsbedürftiger Artikel ungeprüft verschickt wird, ganz ohne dass jemand jede Bestellung einzeln kontrollieren muss.",
      objections: [
        { einwand: "Lässt sich die Artikelnummer anpassen?", antwort: "Ja, die zu prüfende Artikelnummer ist als Konfigurationswert hinterlegt und lässt sich jederzeit ändern." },
        { einwand: "Betrifft das die ganze Bestellung oder nur die einzelne Position?", antwort: "Die automatische Versandauslösung wird für den gesamten Auftrag deaktiviert, sobald die Artikelnummer in einer der Positionen enthalten ist." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Automatischen Versand bei bestimmten Zeichenketten im Bestell-Tag stoppen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Enthält einer der Tags einer Bestellung eine von mehreren fest hinterlegten Zeichenketten, deaktiviert dieser automatisierte Ablauf während der Auftragsübernahme die automatische Versandauslösung für den gesamten Auftrag. Dafür prüft der Ablauf jeden Tag der Bestellung auf Übereinstimmung mit einer der konfigurierten Zeichenketten. Enthält kein Tag eine der Zeichenketten, bleibt die automatische Versandauslösung unverändert erhalten.",
      mehrwert: "Manche Bestellungen erfordern anhand eines bestimmten Tag-Inhalts eine zusätzliche Prüfung vor dem Versand, etwa bei speziellen Hinweisen zur Adressvalidierung oder zu bestimmten Produktvarianten. Weil die automatische Versandauslösung bei erkannten Zeichenketten automatisch deaktiviert wird, verhindert der Ablauf einen vorzeitigen Versand, ohne dass jemand jede Bestellung auf diese Tags hin von Hand kontrollieren muss.",
      pitchOneLiner: "Bestellungen mit bestimmten Zeichenketten im Tag stoppt Xentral automatisch beim automatischen Versand.",
      pitchText: "Kennst du das? Ein bestimmter Hinweis steckt als Tag in der Bestellung, aber die automatische Versandauslösung schickt sie trotzdem sofort raus, ohne die nötige Prüfung. Mit diesem Ablauf prüft Xentral bei jeder Bestellung automatisch alle Tags auf eine Liste hinterlegter Zeichenketten. Findet sich eine Übereinstimmung, deaktiviert Xentral die automatische Versandauslösung für den gesamten Auftrag. Bestellungen ohne passenden Tag-Inhalt laufen unverändert weiter. So verschwindet das Risiko, dass eine prüfungsbedürftige Bestellung ungeprüft verschickt wird, ganz ohne dass jemand jeden Tag einzeln kontrollieren muss.",
      objections: [
        { einwand: "Lassen sich mehrere Zeichenketten gleichzeitig hinterlegen?", antwort: "Ja, es lässt sich eine Liste beliebiger Zeichenketten konfigurieren, ein Treffer bei irgendeiner davon reicht für den Stopp." },
        { einwand: "Muss die Zeichenkette den ganzen Tag ausmachen?", antwort: "Nein, es reicht, wenn der Tag die Zeichenkette enthält, eine exakte Übereinstimmung ist nicht nötig." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Versand- und Zahlungsart für Mirakl-Bestellungen automatisch anpassen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Enthält eine Bestellung ein bestimmtes, für Mirakl-Bestellungen typisches benutzerdefiniertes Attribut, erkennt dieser automatisierte Ablauf während der Auftragsübernahme, dass es sich um eine über den Mirakl-Marktplatz eingegangene Bestellung handelt. In diesem Fall werden die bisher hinterlegten Zahlungsarten der Bestellung entfernt und durch fest konfigurierte Versand- und Zahlungsart-IDs für Mirakl-Bestellungen ersetzt. Bestellungen ohne dieses Attribut bleiben unverändert.",
      mehrwert: "Bestellungen über einen angebundenen Marktplatz benötigen häufig eine eigene Versand- und Zahlungsart, die sich von den Standardeinstellungen des Shops unterscheidet. Weil Mirakl-Bestellungen automatisch anhand eines eindeutigen Merkmals erkannt und mit den passenden Versand- und Zahlungsart-IDs versehen werden, landen sie korrekt konfiguriert in Xentral, ohne dass jemand jede Bestellung einzeln nachbearbeiten muss.",
      pitchOneLiner: "Mirakl-Bestellungen erkennt Xentral automatisch und setzt direkt die passende Versand- und Zahlungsart.",
      pitchText: "Kennst du das? Eine Bestellung kommt über einen angebundenen Marktplatz, aber Versand- und Zahlungsart passen nicht zu den Standardeinstellungen deines Shops. Bisher müsste das von Hand korrigiert werden, Bestellung für Bestellung. Mit diesem Ablauf erkennt Xentral Mirakl-Bestellungen automatisch anhand eines eindeutigen Merkmals in der Bestellung. Erkannt, entfernt Xentral die bisherigen Zahlungsarten und setzt automatisch die passenden, fest konfigurierten Versand- und Zahlungsart-IDs für diese Bestellungen. Alle anderen Bestellungen bleiben unverändert. Deine Mirakl-Bestellungen landen dadurch von Anfang an korrekt konfiguriert in Xentral, ganz ohne manuelle Nachbearbeitung.",
      objections: [
        { einwand: "Woran erkennt der Ablauf eine Mirakl-Bestellung?", antwort: "Anhand eines eindeutigen, für Mirakl-Bestellungen typischen Attributs in der Bestellung." },
        { einwand: "Lassen sich die Versand- und Zahlungsart-IDs anpassen?", antwort: "Ja, beide IDs sind als eigene Konfigurationswerte hinterlegt und lassen sich jederzeit ändern." }
      ]
    },
    {
      direction: "[Shopify >> Connect]",
      title: "Echte Zahlungsmethode statt generischem Shopify-Payments-Gateway übernehmen",
      customer: "",
      productiveLink: "",
      zendeskLink: "",
      funktionsbeschreibung: "Weist eine Bestellung als Zahlungsgateway den generischen Wert „shopify_payments“ auf, ermittelt dieser automatisierte Ablauf vor der Auftragsübernahme über die Shopify Admin-API die tatsächlich verwendete Zahlungsmethode der zugehörigen, erfolgreich abgeschlossenen Transaktion, zum Beispiel eine bestimmte Kartenart oder ein lokales Zahlungsverfahren. Der Ablauf überschreibt anschließend Gateway und Anzeigename der Transaktion mit dieser tatsächlichen Zahlungsmethode. Bestellungen mit einem anderen Gateway bleiben unverändert.",
      mehrwert: "Der Wert „shopify_payments“ fasst in Shopify mehrere unterschiedliche Zahlungsmethoden unter einem gemeinsamen Gateway zusammen, wodurch sich die tatsächlich genutzte Zahlungsart in Xentral nicht direkt erkennen lässt. Weil die echte Zahlungsmethode automatisch über die Shopify-API nachgeladen und übernommen wird, steht in Xentral die tatsächlich genutzte Zahlungsart zur Verfügung, ohne dass jemand sie für jede Bestellung einzeln im Shop-Backend nachschlagen muss.",
      pitchOneLiner: "Statt des generischen „shopify_payments“-Gateways übernimmt Xentral automatisch die tatsächlich genutzte Zahlungsmethode.",
      pitchText: "Kennst du das? In Xentral steht bei einer Bestellung nur „shopify_payments“, aber welche Zahlungsmethode der Kunde tatsächlich genutzt hat, bleibt unklar. Für eine genaue Auswertung müsstest du jede Bestellung einzeln im Shop-Backend nachschlagen. Mit diesem Ablauf fragt Xentral bei erkanntem „shopify_payments“-Gateway automatisch über die Shopify-API die tatsächliche Zahlungsmethode der erfolgreichen Transaktion ab und übernimmt sie direkt als Gateway-Bezeichnung. Bestellungen mit einem anderen Gateway bleiben unverändert. Deine Auswertungen zeigen dadurch immer die tatsächlich genutzte Zahlungsart, ganz ohne manuelles Nachschlagen im Shop-Backend.",
      objections: [
        { einwand: "Betrifft das auch andere Zahlungsgateways?", antwort: "Nein, der Ablauf greift ausschließlich beim generischen shopify_payments-Gateway, alle anderen Gateways bleiben unverändert." },
        { einwand: "Was passiert, wenn die Transaktion nicht erfolgreich war?", antwort: "Dann wird die Zahlungsmethode nicht übernommen, der Ablauf berücksichtigt ausschließlich Transaktionen mit dem Status erfolgreich abgeschlossen." }
      ]
    }
  ];

  // Preis, Kostenpflichtig-Status sowie optionale Text-Overrides (Titel,
  // Autor, Funktionsbeschreibung, Mehrwert, Sales Pitch) kommen aus
  // flow-state.json, gepflegt wird die Datei ausschließlich über das
  // Admin-Backend unter /admin. Autor hat dabei gar keinen Standardwert im
  // flows-Array, sondern wird ausschließlich im Admin-Backend gepflegt.
  //
  // Schlüssel in flow-state.json ist die stabile, 1-basierte Position im
  // flows-Array oben (dieselbe Zahl wie in der ID-Spalte), nicht mehr der
  // Titel, weil der Titel jetzt selbst überschreibbar ist. Ältere Einträge,
  // die noch unter dem alten titel-basierten Schlüssel gespeichert sind,
  // werden beim Laden automatisch einmalig auf die ID umgemappt (nur im
  // Speicher, nicht rückwirkend in der Datei), damit kein Bearbeitungsstand
  // beim Umstieg verloren geht.
  const STATE_FILE = "flow-state.json";
  let serverState = {};

  function flowId(flow) {
    return flows.indexOf(flow) + 1;
  }

  function normalizeServerState(raw) {
    const normalized = {};
    flows.forEach((flow, i) => {
      const key = String(i + 1);
      if (raw[key]) {
        normalized[key] = raw[key];
      } else if (raw[flow.title]) {
        normalized[key] = raw[flow.title];
      }
    });
    return normalized;
  }

  function getPrice(flow) {
    const state = serverState[String(flowId(flow))];
    return (state && state.price) || "";
  }

  function isChargeable(flow) {
    const state = serverState[String(flowId(flow))];
    return !!(state && state.chargeable);
  }

  // Titel, Funktionsbeschreibung, Mehrwert und Sales Pitch lassen sich optional
  // im Admin-Backend überschreiben. Ist im jeweiligen Feld ein Override
  // hinterlegt, hat er Vorrang, sonst gilt weiterhin der feste Text aus dem
  // flows-Array oben.
  function overrideOrDefault(flow, field, fallback) {
    const state = serverState[String(flowId(flow))];
    if (state && typeof state[field] === "string" && state[field].trim() !== "") {
      return state[field];
    }
    return fallback;
  }

  function getTitle(flow) {
    return overrideOrDefault(flow, "title", flow.title);
  }

  // Autor hat keinen festen Standardwert im flows-Array, sondern wird
  // ausschließlich im Admin-Backend gepflegt (ersetzt die frühere
  // Kundennamen-Anzeige in der Spalte "Titel/Autor").
  function getAuthor(flow) {
    return overrideOrDefault(flow, "author", "");
  }

  function getFunktionsbeschreibung(flow) {
    return overrideOrDefault(flow, "funktionsbeschreibung", flow.funktionsbeschreibung);
  }

  function getMehrwert(flow) {
    return overrideOrDefault(flow, "mehrwert", flow.mehrwert);
  }

  function getPitchOneLiner(flow) {
    return overrideOrDefault(flow, "pitchOneLiner", flow.pitchOneLiner);
  }

  function getPitchText(flow) {
    return overrideOrDefault(flow, "pitchText", flow.pitchText);
  }

  // Kostenpflichtig und Preis werden im öffentlichen Frontend nur noch
  // angezeigt (read-only). Gepflegt werden beide Felder ausschließlich im
  // Admin-Backend unter /admin.
  function initState(callback) {
    fetch(STATE_FILE, { cache: "no-store" })
      .then(r => (r.ok ? r.json() : {}))
      .then(data => {
        const raw = (data && typeof data === "object") ? data : {};
        serverState = normalizeServerState(raw);
      })
      .catch(() => { serverState = {}; })
      .finally(callback);
  }

  function escapeAttr(text) {
    return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  }

  function escapeHtml(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function truncateWords(text, limit) {
    const words = text.trim().split(/\s+/);
    if (words.length <= limit) return text;
    return words.slice(0, limit).join(" ") + " …";
  }

  function padId(id) {
    return String(id).padStart(5, "0");
  }

  function linkBadge(url, label, cls) {
    if (!url) return "";
    return `<a class="link-badge ${cls}" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
  }

  function typeCell(flow) {
    const type = flow.type || "json";
    if (type === "sql") return `<span class="type-tag">SQL Bericht</span>`;
    if (type === "php") return `<span class="type-tag">Customizing</span>`;
    return `<span class="type-tag">Flow</span><br><span class="direction-tag">${flow.direction}</span>`;
  }

  function renderDetail(flow) {
    let objectionsHtml = "";
    if (flow.objections && flow.objections.length) {
      objectionsHtml = `<ul class="objections">${flow.objections.map(o => `<li><b>„${o.einwand}“</b><br>${o.antwort}</li>`).join("")}</ul>`;
    }
    return `
      <div class="detail-grid">
        <div>
          <p class="section-label">Mehrwert für den Kunden</p>
          <p class="section-text">${getMehrwert(flow)}</p>
        </div>
        <div>
          <p class="section-label">Sales Pitch</p>
          <p class="one-liner">${getPitchOneLiner(flow)}</p>
          <p class="section-text">${getPitchText(flow)}</p>
          ${objectionsHtml}
        </div>
      </div>
      ${(flow.productiveLink || flow.zendeskLink) ? `
      <div class="detail-links">
        ${linkBadge(flow.productiveLink, "Productive", "productive")}
        ${linkBadge(flow.zendeskLink, "Zendesk-Ticket", "zendesk")}
      </div>` : ""}`;
  }

  function renderRows(list) {
    const body = document.getElementById("flows-body");
    body.innerHTML = list.map((flow, i) => `
      <tr class="flow-row" data-index="${i}" onclick="toggleRow(${i})">
        <td class="expand-cell"><span class="chevron">▶</span></td>
        <td class="id-cell">${padId(flows.indexOf(flow) + 1)}</td>
        <td class="type-cell">${typeCell(flow)}</td>
        <td class="flow-title-cell">${getTitle(flow)}<div class="customer-sub">${getAuthor(flow) ? getAuthor(flow) : '<span class="missing-text">–</span>'}</div></td>
        <td class="preview-cell">${getFunktionsbeschreibung(flow)}</td>
        <td class="links-cell"><button type="button" class="link-badge bestellung" onclick="event.stopPropagation(); openBestellungModal();">${isChargeable(flow) ? "Bestellung" : "Flow Bibliothek"}</button>${linkBadge(flow.productiveLink, "Productive", "productive")}${linkBadge(flow.zendeskLink, "Zendesk", "zendesk")}</td>
        <td class="chargeable-cell" onclick="event.stopPropagation()">
          ${isChargeable(flow) ? '<span class="chargeable-check" title="Kostenpflichtig"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4.5 12.5 9.5 17.5 19.5 6.5"></polyline></svg></span>' : '<span class="missing-text">–</span>'}
        </td>
        <td class="price-cell" onclick="event.stopPropagation()">
          <span class="price-wrap" style="display:${isChargeable(flow) ? "flex" : "none"}">
            <span class="price-prefix">€</span>
            <input type="text" class="price-input" value="${escapeAttr(getPrice(flow))}" placeholder="–" readonly>
          </span>
        </td>
      </tr>
      <tr class="detail-row" id="detail-${i}">
        <td colspan="8">${renderDetail(flow)}</td>
      </tr>
    `).join("");
    const totalUnit = flows.length === 1 ? " Eintrag" : " Einträge";
    document.getElementById("count").textContent = list.length === flows.length
      ? list.length + totalUnit
      : list.length + " von " + flows.length + totalUnit;
  }

  function toggleRow(i) {
    const row = document.querySelector(`tr.flow-row[data-index="${i}"]`);
    const detail = document.getElementById("detail-" + i);
    const isOpen = detail.classList.contains("open");
    detail.classList.toggle("open", !isOpen);
    row.classList.toggle("open", !isOpen);
  }

  // "Bestellung"-Popup (Links-Spalte). Im ersten Schritt hat "Ticket erstellen"
  // bewusst noch keine Funktion.
  function openBestellungModal() {
    const overlay = document.getElementById("bestellungOverlay");
    const instanzInput = document.getElementById("bestellungKunde");
    const nameInput = document.getElementById("bestellungKundenname");
    const zendeskInput = document.getElementById("bestellungZendeskLink");
    if (instanzInput) { instanzInput.value = ""; instanzInput.classList.remove("invalid"); }
    if (nameInput) { nameInput.value = ""; nameInput.classList.remove("invalid"); }
    if (zendeskInput) zendeskInput.value = "";
    hideCompanySuggestions();
    if (overlay) overlay.classList.remove("hidden");
  }

  function closeBestellungModal() {
    const overlay = document.getElementById("bestellungOverlay");
    hideCompanySuggestions();
    if (overlay) overlay.classList.add("hidden");
  }

  function onBestellungSubmit() {
    // Pflichtfelder prüfen: Instanz und Kundenname. Zendesk Link ist optional.
    const instanzInput = document.getElementById("bestellungKunde");
    const nameInput = document.getElementById("bestellungKundenname");
    let valid = true;

    if (instanzInput && instanzInput.value.trim() === "") {
      instanzInput.classList.add("invalid");
      valid = false;
    }
    if (nameInput && nameInput.value.trim() === "") {
      nameInput.classList.add("invalid");
      valid = false;
    }

    if (!valid) return;

    // Ab hier noch ohne Funktion (erster Schritt).
  }

  // Autovervollständigung "Kundenname" über die Productive API (via PHP-Proxy
  // search-productive-companies.php, damit der API-Token nie im Browser landet).
  const COMPANY_SEARCH_ENDPOINT = "search-productive-companies.php";
  let companySearchTimer = null;
  let companySearchAbort = null;

  function renderCompanySuggestions(items) {
    const list = document.getElementById("bestellungSuggestions");
    if (!list) return;
    if (!items || !items.length) {
      list.innerHTML = '<div class="autocomplete-empty">Keine Treffer</div>';
      list.classList.remove("hidden");
      return;
    }
    list.innerHTML = items
      .map(item => `<div class="autocomplete-item" data-name="${escapeAttr(item.name)}">${escapeHtml(item.name)}</div>`)
      .join("");
    list.classList.remove("hidden");
  }

  function hideCompanySuggestions() {
    const list = document.getElementById("bestellungSuggestions");
    if (list) {
      list.classList.add("hidden");
      list.innerHTML = "";
    }
  }

  function onKundennameInput(inputEl) {
    const query = inputEl.value.trim();
    clearTimeout(companySearchTimer);
    if (query.length < 2) {
      hideCompanySuggestions();
      return;
    }
    companySearchTimer = setTimeout(() => {
      if (companySearchAbort) companySearchAbort.abort();
      companySearchAbort = new AbortController();
      fetch(COMPANY_SEARCH_ENDPOINT + "?q=" + encodeURIComponent(query), { signal: companySearchAbort.signal })
        .then(r => (r.ok ? r.json() : []))
        .then(items => renderCompanySuggestions(items))
        .catch(() => {});
    }, 250);
  }

  document.addEventListener("click", (e) => {
    const list = document.getElementById("bestellungSuggestions");
    if (!list) return;
    if (e.target.classList.contains("autocomplete-item")) {
      const input = document.getElementById("bestellungKundenname");
      if (input) input.value = e.target.getAttribute("data-name");
      hideCompanySuggestions();
      return;
    }
    if (e.target.id !== "bestellungKundenname") {
      hideCompanySuggestions();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeBestellungModal();
  });

  function searchableText(f) {
    return [
      getTitle(f),
      f.direction || "",
      getFunktionsbeschreibung(f).replace(/<[^>]+>/g, ""),
      getAuthor(f),
      typeCell(f).replace(/<[^>]+>/g, "")
    ].join(" ").toLowerCase();
  }

  // Zustand der Spalten-Filter (zusätzlich zur globalen Suche oben).
  const columnFilters = {
    typ: "",
    titel: "",
    funktion: "",
    links: "all",
    kostenpflichtig: "all",
    preis: "all"
  };

  function matchesColumnFilters(f) {
    if (columnFilters.typ) {
      const typText = typeCell(f).replace(/<[^>]+>/g, "").toLowerCase();
      if (!typText.includes(columnFilters.typ)) return false;
    }
    if (columnFilters.titel) {
      const titelText = (getTitle(f) + " " + getAuthor(f)).toLowerCase();
      if (!titelText.includes(columnFilters.titel)) return false;
    }
    if (columnFilters.funktion && !getFunktionsbeschreibung(f).replace(/<[^>]+>/g, "").toLowerCase().includes(columnFilters.funktion)) {
      return false;
    }
    if (columnFilters.links === "productive" && !f.productiveLink) return false;
    if (columnFilters.links === "zendesk" && !f.zendeskLink) return false;
    if (columnFilters.links === "none" && (f.productiveLink || f.zendeskLink)) return false;
    if (columnFilters.kostenpflichtig === "yes" && !isChargeable(f)) return false;
    if (columnFilters.kostenpflichtig === "no" && isChargeable(f)) return false;
    if (columnFilters.preis === "yes" && !getPrice(f)) return false;
    if (columnFilters.preis === "no" && getPrice(f)) return false;
    return true;
  }

  function applyFilter() {
    const q = document.getElementById("search").value.trim().toLowerCase();
    // Mehrere Suchbegriffe (getrennt durch Leerzeichen) werden als UND-Suche behandelt,
    // z. B. "Shopify JIT" findet nur Einträge, in denen beide Begriffe vorkommen.
    const terms = q.split(/\s+/).filter(Boolean);
    const filtered = flows.filter(f => {
      if (!matchesColumnFilters(f)) return false;
      if (!terms.length) return true;
      const haystack = searchableText(f);
      return terms.every(term => haystack.includes(term));
    });
    renderRows(filtered);
  }

  function onColumnFilterChange() {
    columnFilters.typ = document.getElementById("filterTyp").value.trim().toLowerCase();
    columnFilters.titel = document.getElementById("filterTitel").value.trim().toLowerCase();
    columnFilters.funktion = document.getElementById("filterFunktion").value.trim().toLowerCase();
    columnFilters.links = document.getElementById("filterLinks").value;
    columnFilters.kostenpflichtig = document.getElementById("filterKostenpflichtig").value;
    columnFilters.preis = document.getElementById("filterPreis").value;
    applyFilter();
  }

  document.getElementById("search").addEventListener("input", applyFilter);
  ["filterTyp", "filterTitel", "filterFunktion"].forEach(id => {
    document.getElementById(id).addEventListener("input", onColumnFilterChange);
  });
  ["filterLinks", "filterKostenpflichtig", "filterPreis"].forEach(id => {
    document.getElementById(id).addEventListener("change", onColumnFilterChange);
  });
  initState(() => renderRows(flows));
