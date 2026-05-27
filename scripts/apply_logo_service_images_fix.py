from pathlib import Path
import re

ROOT = Path.cwd()

FILES = [
    "src/lib/serviceImages.ts",
    "src/components/sections/Services.tsx",
    "src/app/uslugi/[slug]/page.tsx",
    "src/app/services/[slug]/page.tsx",
    "src/components/Logo.tsx",
]

print("Ten skrypt tylko pomaga po skopiowaniu paczki. Najważniejsze pliki są już w strukturze src/.")
print("Po podmianie uruchom: npm run dev")
print("\nUwaga: plik trzeciej usługi musi nazywać się dokładnie: public/media/services-3.webp")
