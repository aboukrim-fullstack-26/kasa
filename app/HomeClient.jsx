'use client';
import { useState } from 'react';
import PropertyCard from '@/components/PropertyCard';
import SearchFilter from '@/components/SearchFilter';
import Pagination from '@/components/Pagination';
import { getPropertyPrice } from '@/lib/api';

const PER_PAGE = 9;

export default function HomeClient({ properties }) {
  const [filtered, setFiltered] = useState(properties);
  const [page, setPage] = useState(1);

  const getPrice = (p) => p.price_per_night || getPropertyPrice(p.id);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <SearchFilter properties={properties} onFilter={(f) => { setFiltered(f); setPage(1); }} getPrice={getPrice} />
      <section className="property-grid" aria-label="Logements disponibles">
        {paginated.map(p => <PropertyCard key={p.id} property={p} />)}
      </section>
      {filtered.length === 0 && <p className="empty-state">Aucun logement ne correspond à votre recherche.</p>}
      <Pagination total={filtered.length} page={page} perPage={PER_PAGE} onChange={setPage} />
    </>
  );
}
