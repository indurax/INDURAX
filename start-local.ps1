param([int]$Port = 8000)
$ErrorActionPreference = 'Stop'
$siteRoot = Join-Path $PSScriptRoot 'public'
$bundledPython = Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe'
Write-Host "INDURAX: http://localhost:$Port"
Write-Host 'Stop: Ctrl+C'
if (Test-Path -LiteralPath $bundledPython) {
    & $bundledPython -m http.server $Port --bind 127.0.0.1 --directory $siteRoot
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    & py -m http.server $Port --bind 127.0.0.1 --directory $siteRoot
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    & python -m http.server $Port --bind 127.0.0.1 --directory $siteRoot
} else {
    throw 'Python was not found. Install Python or open public/index.html directly.'
}
