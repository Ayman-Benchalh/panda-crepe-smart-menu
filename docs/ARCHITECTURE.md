# Architecture

```mermaid
flowchart LR
  C[Catalogue typé] --> UI[Interface React]
  C --> P[Validation des prix]
  UI --> P
  P --> R[Récapitulatif en magasin]
  UI --> L[Stockage local]
  V[Build Vite] --> W[Cache versionné du service worker]
  W --> UI
```

Le catalogue et les traductions sont embarqués dans le build. Le panier stocke les identifiants et quantités. Les prix sont recalculés à partir du catalogue courant. Le service worker précache les ressources de sa version et propose de recharger quand un nouveau build est disponible.
