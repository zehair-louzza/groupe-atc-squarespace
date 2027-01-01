<?php
/**
 * GROUPE ATC — serveur MCP public en lecture seule (Streamable HTTP, sans session), servi sur /mcp.
 * Données et définitions d'outils : mcp-data.json, généré par build.mjs (src/agents.mjs).
 * Aucun outil n'écrit, n'envoie de courriel ni ne conserve de donnée.
 */
declare(strict_types=1);
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26'];
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function send(int $code, ?array $body = null): never {
  http_response_code($code);
  if ($body !== null) { header('Content-Type: application/json; charset=utf-8'); echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); }
  exit;
}
function fail(int $http, mixed $id, int $code, string $message): never { send($http, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]]); }

// Exigence MCP : valider l'origine des requêtes de navigateur (les clients serveur n'en envoient pas)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && preg_replace('#^https?://#', '', $origin) !== ($_SERVER['HTTP_HOST'] ?? '')) fail(403, null, -32000, 'Origine refusée.');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Allow: POST'); fail(405, null, -32000, 'Méthode non autorisée : utilisez POST.'); }
$version = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? '';
$raw = file_get_contents('php://input', false, null, 0, 20001) ?: '';
if (strlen($raw) > 20000) fail(413, null, -32600, 'Requête trop longue.');
$in = json_decode($raw, true);
if ($in === null) fail(400, null, -32700, 'JSON invalide.');
if (!is_array($in) || ($in['jsonrpc'] ?? '') !== '2.0') fail(400, null, -32600, 'Requête JSON-RPC invalide.');
if (!is_string($in['method'] ?? null)) { if (array_key_exists('result', $in) || array_key_exists('error', $in)) send(202); fail(400, null, -32600, 'Méthode absente.'); }
if (!array_key_exists('id', $in)) send(202);                 // notification
$id = $in['id'];
if (!is_string($id) && !is_int($id)) fail(400, null, -32600, 'Identifiant invalide.');
if ($in['method'] !== 'initialize' && $version !== '' && !in_array($version, PROTOCOLS, true)) fail(400, $id, -32000, 'Version de protocole non prise en charge.');
$params = is_array($in['params'] ?? null) ? $in['params'] : [];
$data = json_decode((string)file_get_contents(__DIR__ . '/mcp-data.json'));   // objets : conserve {} et []
if (!$data) fail(500, $id, -32603, 'Données indisponibles.');
$ok = fn($result) => send(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]);

switch ($in['method']) {
  case 'initialize':
    $asked = $params['protocolVersion'] ?? '';
    $ok(['protocolVersion' => in_array($asked, PROTOCOLS, true) ? $asked : PROTOCOLS[0], 'capabilities' => ['tools' => new stdClass()], 'serverInfo' => $data->serverInfo, 'instructions' => $data->instructions]);
  case 'ping': $ok(new stdClass());
  case 'tools/list': $ok(['tools' => $data->tools]);
  case 'tools/call': break;
  default: fail(200, $id, -32601, 'Méthode inconnue.');
}

$tool = null;
foreach ($data->tools as $t) if ($t->name === ($params['name'] ?? null)) $tool = $t;
if (!$tool) fail(200, $id, -32602, 'Outil inconnu.');
$text = fn(string $t, bool $error) => $ok(['content' => [['type' => 'text', 'text' => $t]], 'isError' => $error]);
$args = $params['arguments'] ?? [];
if (!is_array($args)) $text('Arguments invalides.', true);

// Validation selon le schéma publié de l'outil
foreach ($tool->inputSchema->required ?? [] as $k) if (!array_key_exists($k, $args)) $text("Argument requis : $k.", true);
foreach ($args as $k => $v) {
  $p = $tool->inputSchema->properties->{(string)$k} ?? null;
  if (!$p) $text('Argument inconnu.', true);
  if ($p->type === 'boolean' ? !is_bool($v) : !is_string($v)) $text("Type invalide : $k.", true);
  if (isset($p->enum) && !in_array($v, $p->enum, true)) $text("Valeur invalide pour $k. Valeurs possibles : " . implode(', ', $p->enum) . '.', true);
  if (isset($p->pattern) && !preg_match('/' . $p->pattern . '/D', $v)) $text("Format invalide : $k.", true);
}

switch ($tool->name) {
  case 'get_company_info': $out = $data->company; break;
  case 'list_services': $out = $data->services; break;
  case 'check_service_area':
    $dept = null;
    foreach ($data->company->zone as $z) if ($z->code === substr($args['code_postal'], 0, 2)) $dept = $z;
    $out = ['code_postal' => $args['code_postal'], 'dans_la_zone' => $dept !== null, 'departement' => $dept];
    break;
  case 'prepare_quote_link':
    if (isset($args['formule']) && $args['besoin'] !== 'Maintenance') $text('Une formule ne s’applique qu’au besoin « Maintenance ».', true);
    $q = array_intersect_key($args, array_flip(['besoin', 'metier', 'profil', 'formule']));
    if (!empty($args['urgent'])) $q['urgence'] = 'oui';
    $out = ['url' => $data->contactUrl . '?' . http_build_query($q, '', '&', PHP_QUERY_RFC3986), 'envoye' => false, 'suite' => 'Ouvrir le lien, compléter les coordonnées puis envoyer la demande.'];
    if (!empty($args['urgent'])) $out['urgence'] = 'Appeler aussi le ' . $data->company->telephone . ' pour confirmer la disponibilité.';
    break;
}
$ok(['content' => [['type' => 'text', 'text' => json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT)]], 'structuredContent' => $out, 'isError' => false]);
