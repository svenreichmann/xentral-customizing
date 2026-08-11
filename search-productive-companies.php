<?php
/**
 * Sucht Firmen (Companies) in Productive per API-Token und liefert eine
 * kurze Vorschlagsliste fuer die Kundenname-Autovervollstaendigung im
 * "Bestellung"-Popup zurueck.
 *
 * Erwarteter Request: GET ?q=Suchbegriff
 * Antwort: JSON-Array [{ "id": "...", "name": "..." }, ...]
 *
 * Wichtig: Der API-Token steht nur in dieser Datei auf dem Server und wird
 * niemals an den Browser gesendet. Diese Datei darf nur auf einem Server
 * liegen, der PHP-Dateien zuverlaessig ausfuehrt - andernfalls koennte der
 * Quellcode inklusive Token im Klartext abrufbar sein.
 *
 * Bewusst in kompatiblem PHP-Stil geschrieben (array() statt [], kein
 * mbstring noetig), aus denselben Gruenden wie bei save-flow-state.php.
 */

header('Content-Type: application/json; charset=utf-8');

// --- Konfiguration ---
define('PRODUCTIVE_API_TOKEN', 'c358622e-5088-4955-a346-3cf38c1f70d4');
define('PRODUCTIVE_ORG_ID', '45369');
define('PRODUCTIVE_API_BASE', 'https://api.productive.io/api/v2');

$query = isset($_GET['q']) ? trim((string) $_GET['q']) : '';

// Zu kurze Suchbegriffe gar nicht erst an die API schicken.
if (strlen($query) < 2) {
    echo json_encode(array());
    exit;
}

// filter[status]=1 laesst nur aktive Firmen zu, damit im Bestellung-Popup
// nicht mehrere (u. a. archivierte) Treffer pro Kundenname auftauchen.
$url = PRODUCTIVE_API_BASE . '/companies?filter[query]=' . rawurlencode($query) . '&filter[status]=1&page[size]=20';

$headers = array(
    'Content-Type: application/vnd.api+json',
    'X-Auth-Token: ' . PRODUCTIVE_API_TOKEN,
    'X-Organization-Id: ' . PRODUCTIVE_ORG_ID,
);

$body = false;

if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 8);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
    $body = curl_exec($ch);
    curl_close($ch);
} else {
    // Fallback falls die curl-Extension auf dem Server nicht verfuegbar ist.
    $context = stream_context_create(array(
        'http' => array(
            'method' => 'GET',
            'header' => implode("\r\n", $headers),
            'timeout' => 8,
            'ignore_errors' => true,
        ),
    ));
    $body = @file_get_contents($url, false, $context);
}

if ($body === false || $body === null || $body === '') {
    http_response_code(502);
    echo json_encode(array());
    exit;
}

$data = json_decode($body, true);

if (!is_array($data) || !isset($data['data']) || !is_array($data['data'])) {
    echo json_encode(array());
    exit;
}

$needle = strtolower($query);
$results = array();
$fallback = array();

foreach ($data['data'] as $item) {
    if (!isset($item['attributes']['name'])) {
        continue;
    }
    $name = (string) $item['attributes']['name'];
    $companyId = isset($item['id']) ? $item['id'] : null;

    $fallback[] = array('id' => $companyId, 'name' => $name);

    // Sicherheitsnetz: unabhaengig davon, wie die Productive-API selbst
    // filtert, wird hier zusaetzlich lokal auf Teilstring geprueft.
    if (strpos(strtolower($name), $needle) !== false) {
        $results[] = array('id' => $companyId, 'name' => $name);
    }
}

// Falls die lokale Nachfilterung nichts findet (z. B. wegen Umlauten oder
// abweichender Gross-/Kleinschreibung), lieber die von Productive
// gelieferten Treffer zeigen als eine leere Liste zurueckzugeben.
if (empty($results)) {
    $results = $fallback;
}

$results = array_slice($results, 0, 10);

echo json_encode($results);
