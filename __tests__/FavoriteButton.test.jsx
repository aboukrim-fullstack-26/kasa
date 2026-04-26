/**
 * @module __tests__/FavoriteButton.test
 * @description Tests unitaires du composant FavoriteButton.
 * Vérifie le rendu, le toggle via le FavoritesContext,
 * la persistance localStorage et les variantes visuelles.
 * Chaque test contient au moins un expect().
 */
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import FavoriteButton, { readFavorites, writeFavorites } from '@/components/FavoriteButton';

// Mock du FavoritesContext
let mockIsFavorite = false;
const mockToggleFavorite = jest.fn();

jest.mock('@/lib/FavoritesContext', () => ({
  useFavorites: () => ({
    isFavorite: () => mockIsFavorite,
    toggleFavorite: mockToggleFavorite,
    favoriteIds: mockIsFavorite ? ['test-1'] : [],
  }),
}));

jest.mock('@/lib/AuthContext', () => ({
  useAuth: () => ({ isAuthenticated: false, token: null, user: null }),
}));

jest.mock('@/lib/api', () => ({
  addFavoriteApi: jest.fn(),
  removeFavoriteApi: jest.fn(),
}));

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: jest.fn((key) => store[key] || null),
    setItem: jest.fn((key, value) => { store[key] = value; }),
    removeItem: jest.fn((key) => { delete store[key]; }),
    clear: jest.fn(() => { store = {}; }),
  };
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

const originalDispatchEvent = window.dispatchEvent;
beforeAll(() => { window.dispatchEvent = jest.fn(); });
afterAll(() => { window.dispatchEvent = originalDispatchEvent; });

beforeEach(() => {
  localStorageMock.clear();
  jest.clearAllMocks();
  mockIsFavorite = false;
});

describe('FavoriteButton', () => {
  it('affiche le cœur vide par défaut (via Context)', () => {
    render(<FavoriteButton id="test-1" />);
    const btn = screen.getByTestId('favorite-button');
    expect(btn).toHaveTextContent('♡');
    expect(btn).toHaveAttribute('aria-pressed', 'false');
  });

  it('appelle toggleFavorite du Context au clic', () => {
    render(<FavoriteButton id="test-1" />);
    const btn = screen.getByTestId('favorite-button');
    act(() => { fireEvent.click(btn); });
    expect(mockToggleFavorite).toHaveBeenCalledWith('test-1');
  });

  it('affiche le cœur plein quand isFavorite retourne true', () => {
    mockIsFavorite = true;
    render(<FavoriteButton id="test-1" />);
    const btn = screen.getByTestId('favorite-button');
    expect(btn).toHaveTextContent('♥');
    expect(btn).toHaveAttribute('aria-pressed', 'true');
  });

  it('empêche la propagation du click (ne navigue pas)', () => {
    const handleClick = jest.fn();
    render(<div onClick={handleClick}><FavoriteButton id="test-stop" /></div>);
    const btn = screen.getByTestId('favorite-button');
    act(() => { fireEvent.click(btn); });
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('affiche la variante large avec le texte "Favori"', () => {
    render(<FavoriteButton id="test-lg" variant="large" />);
    const btn = screen.getByTestId('favorite-button');
    expect(btn).toHaveTextContent('♡ Favori');
  });

  it('affiche "♥ Favori" en variante large quand actif', () => {
    mockIsFavorite = true;
    render(<FavoriteButton id="test-lg2" variant="large" />);
    const btn = screen.getByTestId('favorite-button');
    expect(btn).toHaveTextContent('♥ Favori');
  });

  it('readFavorites retourne un tableau vide si localStorage est vide', () => {
    const result = readFavorites();
    expect(result).toEqual([]);
  });

  it('readFavorites retourne les ids stockés', () => {
    writeFavorites(['a', 'b', 'c']);
    const result = readFavorites();
    expect(result).toEqual(['a', 'b', 'c']);
  });

  it('writeFavorites persiste dans le localStorage', () => {
    writeFavorites(['x', 'y']);
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'kasa:favorites',
      JSON.stringify(['x', 'y'])
    );
  });

  it('a le bon aria-label selon l\'état', () => {
    const { rerender } = render(<FavoriteButton id="test-aria" />);
    expect(screen.getByTestId('favorite-button')).toHaveAttribute('aria-label', 'Ajouter aux favoris');

    mockIsFavorite = true;
    rerender(<FavoriteButton id="test-aria" />);
    expect(screen.getByTestId('favorite-button')).toHaveAttribute('aria-label', 'Retirer des favoris');
  });
});
