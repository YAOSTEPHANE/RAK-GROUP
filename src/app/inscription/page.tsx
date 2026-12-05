import type { Metadata } from 'next';
import { AuthFormClient } from '@/components/AuthFormClient';

export const metadata: Metadata = {
  title: 'Inscription — Rak Group',
  description:
    'Créez votre compte unique Rak Group en quelques secondes pour profiter du look complet −10 % et du cumul fidélité.',
};

export default function InscriptionPage() {
  return <AuthFormClient mode="register" />;
}
