/**
 * @module __tests__/FavoriteButton.test
 * @description Tests unitaires du composant FavoriteButton (favoris).
 * Vérifie le rendu initial, le toggle d'état, la persistance dans le
 * localStorage et la gestion de plusieurs instances indépendantes.
 *
 * Chaque test contient au moins un expect().
 */
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import FavoriteButton, { readFavorites, writeFavorites } from '@/components/FavoriteButton';

// Mock du contexte d'authentification
jest.mock('@/lib/AuthContext', () => ({
  useAuth: () => ({
    isAuthenticated: false,
    token: null,
    user: null,
  }),
}));

// Mock des appels API favoris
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
beforeAll(() => {
  window.dispatchEvent = jest.fn();
});
afterAll(() => {
  window.dispatchEvent = originalDispatchEvent;
});

beforeEach(() => {
  localStorageMock.clear();
  jest.clearAllMocks();
});

describe('FavoriteButton', () => {
  it('s\'affiche avec le cœur vide par défaut', () => {
    render(<FavoriteButton id="test-1" />);
    const btn = screen.getByTestId('favorite-button');
    expect(btn).toHaveTextContent('♡');
    expect(btn).toHaveAttribute('aria-pressed', 'false');
  });

  it('bascule vers le cœur plein après un clic', () => {
    render(<FavoriteButton id="test-1" />);
    const btn = screen.getByTestId('favorite-button');

    act(() => { fireEvent.click(btn); });

    expect(btn).toHaveTextContent('♥');
    expect(btn).toHaveAttribute('aria-pressed', 'true');
  });

  it('revient au cœur vide après un deuxième clic (toggle)', () => {
    render(<FavoriteButton id="test-1" />);
    const btn = screen.getByTestId('favorite-button');

    act(() => { fireEvent.click(btn); });
    act(() => { fireEvent.click(btn); });

    expect(btn).toHaveTextContent('♡');
    expect(btn).toHaveAttribute('aria-pressed', 'false');
  });

  it('persiste les favoris dans le localStorage', () => {
    render(<FavoriteButton id="test-persist" />);
    const btn = screen.getByTestId('favorite-button');

    act(() => { fireEvent.click(btn); });

    expect(localStorageMock.setItem).toHaveBeenCalled();
    const stored = JSON.parse(localStorageMock.setItem.mock.calls.at(-1)[1]);
    expect(stored).toContain('test-persist');
  });

  it('retire l\'id du localStorage quand on désactive le favori', () => {
    localStorageMock.setItem('kasa:favorites', JSON.stringify(['test-remove']));

    render(<FavoriteButton id="test-remove" />);
    const btn = screen.getByTestId('favorite-button');

    act(() => { fireEvent.click(btn); });

    const lastCall = localStorageMock.setItem.mock.calls.at(-1);
    const stored = JSON.parse(lastCall[1]);
    expect(stored).not.toContain('test-remove');
  });

  it('affiche la variante large avec le texte "Favori"', () => {
    render(<FavoriteButton id="test-lg" variant="large" />);
    const btn = screen.getByTestId('favorite-button');
    expect(btn).toHaveTextContent('♡ Favori');
  });

  it('affiche "♥ Favori" en variante large après activation', () => {
    render(<FavoriteButton id="test-lg2" variant="large" />);
    const btn = screen.getByTestId('favorite-button');

    act(() => { fireEvent.click(btn); });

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

  it('empêche la propagation de l\'événement click (ne navigue pas)', () => {
    const handleClick = jest.fn();
    render(
      <div onClick={handleClick}>
        <FavoriteButton id="test-stop" />
      </div>
    );
    const btn = screen.getByTestId('favorite-button');

    act(() => { fireEvent.click(btn); });

    expect(handleClick).not.toHaveBeenCalled();
  });
});
