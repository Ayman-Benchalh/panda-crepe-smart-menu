# Sécurité et vie privée

L’application est statique. Elle conserve localement la langue et le panier, sans compte ni coordonnées. L’interface React rend les traductions sous forme de texte. Le panier restaure uniquement les références compatibles avec le catalogue et recalcule les prix.

Les configurations Cloudflare et Nginx appliquent une CSP de même origine ainsi que des restrictions de capacités. Le service worker utilise un cache versionné, nettoie ses anciennes versions et traite seulement les URL locales prévues. Le prix affiché est une aide à la commande en magasin. Le personnel confirme les tarifs effectifs.
