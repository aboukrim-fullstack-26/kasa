/**
 * @module __tests__/Carousel.test
 * @description Tests unitaires du composant Carousel (diaporama).
 * Vérifie le rendu initial, la navigation (suivant/précédent),
 * la boucle circulaire et le masquage des contrôles pour une seule image.
 *
 * Chaque test contient au moins un expect() conformément à la fiche
 * d'autoévaluation du projet.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Carousel from '@/components/Carousel';

// Mock de next/image pour les tests
jest.mock('next/image', () => {
  return function MockImage({ src, alt, className, ...props }) {
    return <img src={src} alt={alt} className={className} data-testid={props['data-testid']} />;
  };
});

const MOCK_IMAGES = [
  'https://example.com/photo-1.jpg',
  'https://example.com/photo-2.jpg',
  'https://example.com/photo-3.jpg',
];

describe('Carousel', () => {
  it('affiche la première image comme active au chargement', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    const firstImage = screen.getByTestId('carousel-image-0');
    expect(firstImage).toHaveClass('active');
  });

  it('affiche le compteur initial "1 / 3"', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    const current = screen.getByTestId('carousel-current');
    expect(current).toHaveTextContent('1');
  });

  it('passe à l\'image suivante quand on clique sur le bouton suivant', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    const nextBtn = screen.getByTestId('carousel-next');

    fireEvent.click(nextBtn);

    const current = screen.getByTestId('carousel-current');
    expect(current).toHaveTextContent('2');
    const secondImage = screen.getByTestId('carousel-image-1');
    expect(secondImage).toHaveClass('active');
  });

  it('passe à l\'image précédente quand on clique sur le bouton précédent', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    const nextBtn = screen.getByTestId('carousel-next');
    const prevBtn = screen.getByTestId('carousel-prev');

    fireEvent.click(nextBtn); // image 2
    fireEvent.click(prevBtn); // retour image 1

    const current = screen.getByTestId('carousel-current');
    expect(current).toHaveTextContent('1');
  });

  it('boucle de la dernière image vers la première (navigation circulaire)', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    const nextBtn = screen.getByTestId('carousel-next');

    fireEvent.click(nextBtn); // 2
    fireEvent.click(nextBtn); // 3
    fireEvent.click(nextBtn); // retour à 1 (boucle)

    const current = screen.getByTestId('carousel-current');
    expect(current).toHaveTextContent('1');
    expect(screen.getByTestId('carousel-image-0')).toHaveClass('active');
  });

  it('boucle de la première image vers la dernière en arrière', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    const prevBtn = screen.getByTestId('carousel-prev');

    fireEvent.click(prevBtn); // image 3 (boucle arrière)

    const current = screen.getByTestId('carousel-current');
    expect(current).toHaveTextContent('3');
    expect(screen.getByTestId('carousel-image-2')).toHaveClass('active');
  });

  it('masque les boutons de navigation quand il n\'y a qu\'une seule image', () => {
    render(<Carousel images={['https://example.com/solo.jpg']} alt="Solo" />);
    expect(screen.queryByTestId('carousel-prev')).not.toBeInTheDocument();
    expect(screen.queryByTestId('carousel-next')).not.toBeInTheDocument();
    expect(screen.queryByTestId('carousel-count')).not.toBeInTheDocument();
  });

  it('rend toutes les images dans le DOM', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    MOCK_IMAGES.forEach((_, i) => {
      expect(screen.getByTestId(`carousel-image-${i}`)).toBeInTheDocument();
    });
  });

  it('applique le bon alt text à chaque image', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Appart" />);
    expect(screen.getByAltText('Appart - photo 1')).toBeInTheDocument();
    expect(screen.getByAltText('Appart - photo 2')).toBeInTheDocument();
    expect(screen.getByAltText('Appart - photo 3')).toBeInTheDocument();
  });

  it('ne rend qu\'une seule image active à la fois', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    const nextBtn = screen.getByTestId('carousel-next');

    fireEvent.click(nextBtn);

    const active = MOCK_IMAGES.filter((_, i) =>
      screen.getByTestId(`carousel-image-${i}`).classList.contains('active')
    );
    expect(active).toHaveLength(1);
  });
});
