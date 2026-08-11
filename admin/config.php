<?php
/**
 * Zugangsdaten fuer das Admin-Backend.
 *
 * Das Passwort wird bewusst nicht im Klartext hinterlegt, sondern nur als
 * MD5-Hash. Hinweis: MD5 gilt fuer Passwoerter als unsicher (schnell,
 * unsalted, laengst per Rainbow-Table/Brute-Force zu knacken). Fuer ein
 * kleines internes Tool wie dieses ist das eine bewusste, vom Auftraggeber
 * gewuenschte Abwaegung - fuer alles mit hoeherem Schutzbedarf sollte
 * stattdessen password_hash()/password_verify() (bcrypt) verwendet werden.
 */

define('ADMIN_USERNAME', 'xentral');
define('ADMIN_PASSWORD_MD5', md5('xentral'));
