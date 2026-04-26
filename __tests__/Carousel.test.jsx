/**
 * @module __tests__/Carousel.test
 * @description Tests unitaires du composant Carousel.
 * Vérifie le rendu, la navigation boutons ET clavier,
 * la boucle circulaire et le masquage des contrôles pour une seule image.
 * Chaque test contient au moins un expect().
 */
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Carousel from '@/components/Carousel';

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

  it('passe à l\'image suivante au clic sur le bouton suivant', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    fireEvent.click(screen.getByTestId('carousel-next'));
    expect(screen.getByTestId('carousel-current')).toHaveTextContent('2');
    expect(screen.getByTestId('carousel-image-1')).toHaveClass('active');
  });

  it('passe à l\'image précédente au clic sur le bouton précédent', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    fireEvent.click(screen.getByTestId('carousel-next'));
    fireEvent.click(screen.getByTestId('carousel-prev'));
    expect(screen.getByTestId('carousel-current')).toHaveTextContent('1');
  });

  it('boucle de la dernière image vers la première', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    fireEvent.click(screen.getByTestId('carousel-next'));
    fireEvent.click(screen.getByTestId('carousel-next'));
    fireEvent.click(screen.getByTestId('carousel-next'));
    expect(screen.getByTestId('carousel-current')).toHaveTextContent('1');
    expect(screen.getByTestId('carousel-image-0')).toHaveClass('active');
  });

  it('boucle de la première image vers la dernière en arrière', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    fireEvent.click(screen.getByTestId('carousel-prev'));
    expect(screen.getByTestId('carousel-current')).toHaveTextContent('3');
  });

  it('masque les boutons quand il n\'y a qu\'une seule image', () => {
    render(<Carousel images={['https://example.com/solo.jpg']} alt="Solo" />);
    expect(screen.queryByTestId('carousel-prev')).not.toBeInTheDocument();
    expect(screen.queryByTestId('carousel-next')).not.toBeInTheDocument();
    expect(screen.queryByTestId('carousel-count')).not.toBeInTheDocument();
  });

  it('ne rend qu\'une seule image active à la fois', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    fireEvent.click(screen.getByTestId('carousel-next'));
    const active = MOCK_IMAGES.filter((_, i) =>
      screen.getByTestId(`carousel-image-${i}`).classList.contains('active')
    );
    expect(active).toHaveLength(1);
  });

  it('navigue vers la droite avec la touche ArrowRight (accessibilité clavier)', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    const carousel = screen.getByTestId('carousel');
    fireEvent.keyDown(carousel, { key: 'ArrowRight' });
    expect(screen.getByTestId('carousel-current')).toHaveTextContent('2');
    expect(screen.getByTestId('carousel-image-1')).toHaveClass('active');
  });

  it('navigue vers la gauche avec la touche ArrowLeft (accessibilité clavier)', () => {
    render(<Carousel images={MOCK_IMAGES} alt="Test" />);
    const carousel = screen.getByTestId('carousel');
    fireEvent.keyDown(carousel, { key: 'ArrowRight' });
    fireEvent.keyDown(carousel, { key: 'ArrowRight' });
    fireEvent.keyDown(carousel, { key: 'ArrowLeft' });
    expect(screen.getByTestId('carousel-current')).toHaveTextContent('2');
  });
});
