'use client';
import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';

export default function ContactOwnerBtn({ hostId, hostName, propertyId }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Link className="primary-btn" href="/connexion">
        Connectez-vous pour contacter {hostName}
      </Link>
    );
  }

  if (!hostId) {
    return <span className="primary-btn" style={{opacity:.5,cursor:'default'}}>Contact indisponible</span>;
  }

  return (
    <Link className="primary-btn" href={`/messagerie?to=${hostId}&property=${propertyId}`}>
      Contacter {hostName}
    </Link>
  );
}
