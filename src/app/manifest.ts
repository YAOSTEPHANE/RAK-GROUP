import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rak'ne — Belle Allure",
    short_name: "Rak'ne",
    description:
      "Marketplace multi-marques réunissant Rak'Essence, Rak'hair, Mô Sandales et Vos Épices 100% BIO : un compte unique, un seul panier et un seul paiement.",
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF6F1',
    theme_color: '#FAF6F1',
    lang: 'fr',
  };
}
