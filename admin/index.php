<?php
/**
 * Admin-Backend: Login-geschuetzte Pflege von "Kostenpflichtig", "Preis"
 * sowie optional "Titel", "Autor", "Funktionsbeschreibung", "Mehrwert fuer
 * den Kunden" und "Sales Pitch" je Eintrag. Die Basis-Inhalte (ID/Titel/
 * Typ/Richtung und die festen Standardtexte) kommen aus ../flows-meta.json
 * (wird bei jeder Aenderung der Bibliothek neu erzeugt), der
 * Bearbeitungsstatus inkl. Overrides aus ../flow-state.json. Gespeichert
 * wird ueber den bereits bestehenden Endpunkt ../save-flow-state.php.
 */

session_start();
require __DIR__ . '/config.php';

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['username']) && isset($_POST['password'])) {
    $inputUser = trim((string) $_POST['username']);
    $inputPasswordMd5 = md5((string) $_POST['password']);

    if ($inputUser === ADMIN_USERNAME && $inputPasswordMd5 === ADMIN_PASSWORD_MD5) {
        $_SESSION['admin_logged_in'] = true;
    } else {
        $error = 'Benutzername oder Passwort ist falsch.';
    }
}

if (isset($_GET['logout'])) {
    $_SESSION = array();
    session_destroy();
    header('Location: index.php');
    exit;
}

$isLoggedIn = !empty($_SESSION['admin_logged_in']);
?>
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Admin – Xentral Customizings</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="icon" href="https://xentral.com/favicon.ico">
<link rel="stylesheet" href="../xentral.css">
<link rel="stylesheet" href="admin.css">
</head>
<body>

<?php if (!$isLoggedIn): ?>

  <div class="admin-login-wrap">
    <div class="admin-login-card">
      <img class="logo-mark" src="../xentral-logo.png" alt="Xentral" height="32">
      <h1>Admin-Login</h1>
      <?php if ($error !== ''): ?>
        <p class="admin-login-error"><?php echo htmlspecialchars($error, ENT_QUOTES, 'UTF-8'); ?></p>
      <?php endif; ?>
      <form method="post" class="admin-login-form">
        <div class="modal-field">
          <label for="username">Benutzername</label>
          <input type="text" id="username" name="username" autocomplete="username" required>
        </div>
        <div class="modal-field">
          <label for="password">Passwort</label>
          <input type="password" id="password" name="password" autocomplete="current-password" required>
        </div>
        <button type="submit" class="modal-submit">Anmelden</button>
      </form>
    </div>
  </div>

<?php else: ?>

  <header>
    <div class="inner admin-header-row">
      <div class="admin-header-text">
        <div class="logo-row">
          <img class="logo-mark" src="../xentral-logo.png" alt="Xentral" height="32">
        </div>
        <h1>Admin Bereich für Customizings Dokumentation</h1>
        <p>Interner Bereich zur Pflege von Kostenpflichtig-Status, Preis sowie Titel, Autor, Funktionsbeschreibung, Mehrwert und Sales Pitch je Eintrag. Zeile anklicken für die Textfelder.</p>
      </div>
      <a href="index.php?logout=1" class="link-badge productive admin-logout-btn">Abmelden</a>
    </div>
  </header>

  <main>
    <div class="toolbar">
      <input type="text" id="search" placeholder="Suchen nach Titel, Autor, Funktionsbeschreibung, Typ oder Richtung …">
      <span class="save-status" id="saveStatus"></span>
      <span class="count" id="count"></span>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:32px"></th>
            <th style="width:50px">ID</th>
            <th style="width:140px">Typ/Richtung</th>
            <th style="width:200px">Titel/Autor</th>
            <th>Funktionsbeschreibung</th>
            <th style="width:140px">Kostenpflichtig</th>
            <th style="width:130px">Preis</th>
          </tr>
          <tr class="filter-row">
            <th></th>
            <th></th>
            <th><input type="text" class="col-filter" id="filterTyp" placeholder="Filtern …"></th>
            <th><input type="text" class="col-filter" id="filterTitel" placeholder="Filtern …"></th>
            <th><input type="text" class="col-filter" id="filterFunktion" placeholder="Filtern …"></th>
            <th>
              <select class="col-filter" id="filterKostenpflichtig">
                <option value="all">Alle</option>
                <option value="yes">Ja</option>
                <option value="no">Nein</option>
              </select>
            </th>
            <th>
              <select class="col-filter" id="filterPreis">
                <option value="all">Alle</option>
                <option value="yes">Mit Preis</option>
                <option value="no">Ohne Preis</option>
              </select>
            </th>
          </tr>
        </thead>
        <tbody id="adminBody"></tbody>
      </table>
    </div>
  </main>

  <footer>Interner Admin-Bereich · Xentral ERP Software GmbH</footer>

  <script src="admin.js"></script>

<?php endif; ?>

</body>
</html>
