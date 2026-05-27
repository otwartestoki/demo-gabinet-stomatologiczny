# Luminso cleanup — uruchom w głównym katalogu projektu.
# Usuwa stare/duplikowane pliki, które mieszały konfiguracje i typy.

$pathsToRemove = @(
  "luminso.config.json",
  "luminso.config.media-fixed.jsonc",
  "src\config\luminso.config.json",
  "src\components\sections\src",
  "src\components\layout",
  "src\components\ui\Header.tsx",
  "src\lib\service-images.ts",
  "tsconfig.tsbuildinfo"
)

foreach ($path in $pathsToRemove) {
  if (Test-Path $path) {
    Remove-Item -Recurse -Force $path
    Write-Host "Usunięto: $path"
  } else {
    Write-Host "Pominięto, brak: $path"
  }
}

Write-Host "Gotowe. Zostawiony główny config: luminso.config.jsonc"
Write-Host "Teraz uruchom: Remove-Item -Recurse -Force .next; npm run build"
