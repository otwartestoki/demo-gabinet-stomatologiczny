# Dodaj do `src/app/globals.css`

Jeżeli karuzela partnerów się nie rusza, dodaj na końcu pliku:

```css
@keyframes partnersMarquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
```
