<?php
/**
 * Nimmt Preis-, Kostenpflichtig- und Text-Aenderungen (Titel, Autor,
 * Funktionsbeschreibung, Mehrwert, Sales-Pitch-Einzeiler und -Text) aus der
 * Customizings-Dokumentation entgegen und speichert sie dauerhaft in
 * flow-state.json auf dem Server.
 *
 * Erwarteter Request: POST, JSON-Body {
 *   "id": 1, "chargeable": true|false, "price": "...",
 *   "title": "...", "author": "...", "funktionsbeschreibung": "...",
 *   "mehrwert": "...", "pitchOneLiner": "...", "pitchText": "..."
 * }
 *
 * Schluessel in flow-state.json ist "id" (die stabile, 1-basierte Position
 * des Eintrags im flows-Array in xentral.js, identisch mit der ID-Spalte),
 * nicht mehr der Titel, weil der Titel jetzt selbst ueberschreibbar ist.
 * Aeltere, noch titel-basierte Eintraege bleiben unangetastet in der Datei
 * stehen, werden aber von Frontend und Admin-Backend nicht mehr gelesen,
 * sobald fuer die betreffende ID einmal unter dem neuen Schluessel
 * gespeichert wurde (das Frontend mappt Altbestand beim Laden ohnehin
 * automatisch im Speicher auf die ID um, siehe normalizeServerState in
 * xentral.js).
 *
 * Die sechs Textfelder (title, author, funktionsbeschreibung, mehrwert,
 * pitchOneLiner, pitchText) sind optional und ueberschreiben (als HTML aus
 * dem WYSIWYG-Editor im Admin-Backend, title/author als reiner Text) den
 * festen Wert aus xentral.js, wenn sie nicht leer sind. "author" hat dabei
 * gar keinen festen Standardwert in xentral.js, sondern wird ausschliesslich
 * hier gepflegt. Ein leeres Feld loescht einen vorhandenen Override wieder
 * und die Anzeige faellt zurueck auf den Standardwert (bzw. bei "author" auf
 * eine leere Anzeige).
 *
 * Hinweis: bewusst in sehr kompatiblem PHP-Stil geschrieben (array() statt [],
 * substr() statt mb_substr()), um Probleme mit aelteren PHP-Versionen oder
 * fehlender mbstring-Extension auf dem Hosting auszuschliessen.
 */

header('Content-Type: application/json; charset=utf-8');
session_start();

// Nur POST erlauben.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(array('ok' => false, 'error' => 'method not allowed'));
    exit;
}

// Schreiben ist ab jetzt nur noch ueber das eingeloggte Admin-Backend
// (admin/index.php) erlaubt. Das oeffentliche Frontend liest die Werte nur
// noch (GET auf flow-state.json), schreibt aber nicht mehr selbst.
if (empty($_SESSION['admin_logged_in'])) {
    http_response_code(401);
    echo json_encode(array('ok' => false, 'error' => 'not authenticated'));
    exit;
}

$raw = file_get_contents('php://input');
$input = json_decode($raw, true);

if (!is_array($input) || !isset($input['id']) || (int) $input['id'] <= 0) {
    http_response_code(400);
    echo json_encode(array('ok' => false, 'error' => 'invalid payload'));
    exit;
}

// ID als eindeutiger, stabiler Schluessel je Flow.
$key = (string) (int) $input['id'];
$chargeable = !empty($input['chargeable']);
$price = isset($input['price']) ? substr((string) $input['price'], 0, 50) : '';

// Optionaler Titel-Override (reiner Text) sowie optionale Text-Overrides aus
// dem WYSIWYG-Editor (HTML), grosszuegig aber begrenzt, damit keine
// unbegrenzt grossen Payloads gespeichert werden.
$titleOverride = isset($input['title']) ? trim(substr((string) $input['title'], 0, 300)) : '';
$authorOverride = isset($input['author']) ? trim(substr((string) $input['author'], 0, 200)) : '';
$funktionsbeschreibung = isset($input['funktionsbeschreibung']) ? trim(substr((string) $input['funktionsbeschreibung'], 0, 20000)) : '';
$mehrwert = isset($input['mehrwert']) ? trim(substr((string) $input['mehrwert'], 0, 20000)) : '';
$pitchOneLiner = isset($input['pitchOneLiner']) ? trim(substr((string) $input['pitchOneLiner'], 0, 2000)) : '';
$pitchText = isset($input['pitchText']) ? trim(substr((string) $input['pitchText'], 0, 20000)) : '';
$hasTextOverride = ($titleOverride !== '') || ($authorOverride !== '') || ($funktionsbeschreibung !== '') || ($mehrwert !== '') || ($pitchOneLiner !== '') || ($pitchText !== '');

$stateFile = dirname(__FILE__) . '/flow-state.json';

// Datei anlegen, falls sie noch nicht existiert.
if (!file_exists($stateFile)) {
    file_put_contents($stateFile, '{}');
}

$fp = fopen($stateFile, 'c+');
if (!$fp) {
    http_response_code(500);
    echo json_encode(array('ok' => false, 'error' => 'state file not writable'));
    exit;
}

if (!flock($fp, LOCK_EX)) {
    fclose($fp);
    http_response_code(500);
    echo json_encode(array('ok' => false, 'error' => 'could not lock state file'));
    exit;
}

$contents = stream_get_contents($fp);
$data = json_decode($contents, true);
if (!is_array($data)) {
    $data = array();
}

// Ist der Flow weder kostenpflichtig noch hat er einen Preis noch einen
// Text-Override, wird der Eintrag entfernt statt leer gespeichert zu werden.
if (!$chargeable && $price === '' && !$hasTextOverride) {
    unset($data[$key]);
} else {
    $entry = array(
        'chargeable' => $chargeable,
        'price' => $price,
    );
    // Text-Felder nur speichern, wenn tatsaechlich ein Override gesetzt ist.
    // Ein leer gespeichertes Feld entfernt einen frueheren Override wieder,
    // dafuer wird der jeweilige Schluessel hier einfach weggelassen.
    if ($titleOverride !== '') $entry['title'] = $titleOverride;
    if ($authorOverride !== '') $entry['author'] = $authorOverride;
    if ($funktionsbeschreibung !== '') $entry['funktionsbeschreibung'] = $funktionsbeschreibung;
    if ($mehrwert !== '') $entry['mehrwert'] = $mehrwert;
    if ($pitchOneLiner !== '') $entry['pitchOneLiner'] = $pitchOneLiner;
    if ($pitchText !== '') $entry['pitchText'] = $pitchText;
    $data[$key] = $entry;
}

ftruncate($fp, 0);
rewind($fp);
fwrite($fp, json_encode($data));
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

echo json_encode(array('ok' => true));
