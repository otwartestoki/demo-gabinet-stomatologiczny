# Luminso — sprzątanie duplikatów treści
# Uruchom z głównego folderu projektu:
# powershell -ExecutionPolicy Bypass -File .\cleanup-luminso-content.ps1

Write-Host "Usuwam stare duplikaty..." -ForegroundColor Cyan
Remove-Item -Recurse -Force ".\src\components\sections\src" -ErrorAction SilentlyContinue
Remove-Item -Force ".\luminso.config.json" -ErrorAction SilentlyContinue
Remove-Item -Force ".\luminso.config.media-fixed.jsonc" -ErrorAction SilentlyContinue
Remove-Item -Force ".\src\config\luminso.config.json" -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force ".\.next" -ErrorAction SilentlyContinue

Write-Host "Synchronizuję luminso.config.jsonc -> src/config + src/data..." -ForegroundColor Cyan
npm run sync:config

Write-Host "Gotowe. Teraz uruchom: npm run build" -ForegroundColor Green
