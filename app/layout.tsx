import type { Metadata } from 'next';
import '../styles/globals.css';
import ClientLayout from './client-layout';
import { VunoraSiteCode } from './vunora-site-code';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.URL ?? 'https://conference.asyncapi.com',
  ),
  title: 'AsyncAPI Conference',
  description: 'AsyncAPI Conference - The conference for the AsyncAPI community',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <VunoraSiteCode slot="head" />
        <ClientLayout>{children}</ClientLayout>
        <VunoraSiteCode slot="body-end" />
      </body>
    </html>
  );
}
