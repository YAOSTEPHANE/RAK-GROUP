import type { Metadata } from 'next';
import { AuthFormClient } from '@/components/AuthFormClient';

export const metadata: Metadata = {
  title: 'Connexion — Rak Group',
  description:
    'Connectez-vous à votre compte unique Rak Group pour suivre vos commandes, vos favoris et vos points fidélité.',
};

export default function ConnexionPage() {
  return <AuthFormClient mode="login" />;
}
