# SISKYL GoldHEN host - serveur HTTP local Windows (port 8080)
# Ouvre le dossier courant. Sur PS4, taper uniquement l'URL http:// affichee.

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8080

if (-not (Test-Path (Join-Path $root 'jb.html'))) {
  Write-Error "jb.html introuvable dans $root"
  exit 1
}

$ip = $null
try {
  $ip = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction Stop |
    Where-Object {
      $_.IPAddress -notlike '127.*' -and
      $_.IPAddress -notlike '169.254.*' -and
      $_.PrefixOrigin -ne 'WellKnown'
    } |
    Select-Object -First 1 -ExpandProperty IPAddress)
} catch {}
if (-not $ip) {
  try {
    $ip = (ipconfig | Select-String -Pattern 'IPv4.*:\s*([0-9.]+)' |
      ForEach-Object { $_.Matches[0].Groups[1].Value } |
      Where-Object { $_ -notlike '127.*' -and $_ -notlike '169.254.*' } |
      Select-Object -First 1)
  } catch {}
}
if (-not $ip) { $ip = '127.0.0.1' }

Write-Host "SISKYL GoldHEN host"
Write-Host "Dossier : $root"
Write-Host ""
Write-Host "Navigateur PS4 :"
Write-Host "  http://${ip}:${port}/"
Write-Host "  http://${ip}:${port}/jb.html      (host, a ouvrir sur la PS4)"
Write-Host "  http://${ip}:${port}/jb.html"
Write-Host ""
Write-Host "Ctrl+C pour arreter."
python (Join-Path $root 'serve.py') $port
