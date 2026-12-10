import { settings } from '../lib/site';

// AdSense reads /ads.txt at the domain root; it is filled from the publisher ID in settings.
export function GET() {
  const pub = settings.ads.client.replace(/^ca-/, '');
  const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : '# Add your AdSense publisher ID in settings to fill this file.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
