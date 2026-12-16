import { permanentRedirect } from 'next/navigation';

/** Legacy URL — canonical blog index is /blog */
export default function GuidesRedirectPage() {
  permanentRedirect('/blog');
}
