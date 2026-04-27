/**
 * @module components/ImageUpload
 * @description Composant d'upload d'images réutilisable.
 * Supporte le drag & drop, la sélection de fichiers, l'aperçu,
 * la validation (taille, type), et l'upload vers l'API.
 *
 * Deux modes :
 * - `single` : un seul fichier (ex: photo de couverture, photo profil)
 * - `multiple` : plusieurs fichiers (ex: galerie de photos)
 *
 * Client Component (accès aux APIs navigateur File, FormData, drag events).
 *
 * @example
 * <ImageUpload
 *   onUpload={(url) => setCover(url)}
 *   purpose="property-cover"
 *   label="Image de couverture"
 * />
 */
'use client';

import { useState, useRef, useCallback } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { uploadImage } from '@/lib/api';
import Image from 'next/image';

/** Taille max : 10 Mo */
const MAX_SIZE = 10 * 1024 * 1024;
/** Types MIME acceptés */
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];

/**
 * Composant d'upload d'images avec drag & drop.
 * @param {{
 *   onUpload: (url: string) => void,
 *   onRemove?: (url: string) => void,
 *   purpose?: string,
 *   propertyId?: string,
 *   label?: string,
 *   multiple?: boolean,
 *   currentImages?: string[],
 *   currentImage?: string,
 *   compact?: boolean
 * }} props
 */
export default function ImageUpload({
  onUpload,
  onRemove,
  purpose = 'property-picture',
  propertyId,
  label = 'Ajouter une image',
  multiple = false,
  currentImages = [],
  currentImage = '',
  compact = false,
}) {
  const { token } = useAuth();
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(null);
  const inputRef = useRef(null);

  /**
   * Valide et uploade un fichier.
   * @param {File} file
   */
  const processFile = useCallback(async (file) => {
    setError(null);

    // Validation type
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError(`Format non supporté (${file.type}). Acceptés : JPG, PNG, WebP, GIF.`);
      return;
    }
    // Validation taille
    if (file.size > MAX_SIZE) {
      setError(`Fichier trop lourd (${(file.size / 1024 / 1024).toFixed(1)} Mo). Maximum : 10 Mo.`);
      return;
    }

    if (!token) {
      setError('Vous devez être connecté pour uploader des images.');
      return;
    }

    setUploading(true);
    setProgress(`Upload de ${file.name}...`);

    try {
      const result = await uploadImage(file, token, { purpose, property_id: propertyId });
      onUpload(result.url);
      setProgress(null);
    } catch (err) {
      setError(err.message);
      setProgress(null);
    } finally {
      setUploading(false);
    }
  }, [token, purpose, propertyId, onUpload]);

  /**
   * Gère la sélection de fichiers via l'input.
   * @param {React.ChangeEvent<HTMLInputElement>} e
   */
  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach(processFile);
    // Reset l'input pour permettre de re-sélectionner le même fichier
    if (inputRef.current) inputRef.current.value = '';
  };

  /** Gère le drop de fichiers */
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files || []);
    files.forEach(processFile);
  };

  const handleDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const handleDragLeave = () => setDragOver(false);

  // ── Mode compact (photo profil / couverture unique) ──
  if (compact) {
    return (
      <div className="upload-compact">
        <div
          className={`upload-dropzone compact ${dragOver ? 'drag-over' : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          aria-label={label}
          onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        >
          {currentImage ? (
            <div className="upload-preview-single">
              <Image src={currentImage} alt="Aperçu" width={120} height={120}
                style={{ objectFit: 'cover', borderRadius: 12 }} />
              <span className="upload-overlay">Changer</span>
            </div>
          ) : (
            <div className="upload-placeholder">
              <span className="upload-icon">📷</span>
              <span>{uploading ? 'Upload...' : label}</span>
            </div>
          )}
        </div>
        <input ref={inputRef} type="file" accept="image/*" onChange={handleFileSelect}
          style={{ display: 'none' }} aria-hidden="true" />
        {error && <p className="upload-error">{error}</p>}
        {progress && <p className="upload-progress">{progress}</p>}
      </div>
    );
  }

  // ── Mode standard (galerie multiple ou couverture) ──
  return (
    <div className="upload-wrapper">
      <div
        className={`upload-dropzone ${dragOver ? 'drag-over' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <span className="upload-icon">📁</span>
        <p className="upload-text">
          Glissez-déposez vos images ici ou{' '}
          <button type="button" className="upload-browse" onClick={() => inputRef.current?.click()}>
            parcourir
          </button>
        </p>
        <p className="upload-hint">JPG, PNG, WebP, GIF · Max 10 Mo</p>
        {uploading && <p className="upload-progress">{progress}</p>}
      </div>

      <input ref={inputRef} type="file" accept="image/*" multiple={multiple}
        onChange={handleFileSelect} style={{ display: 'none' }} aria-hidden="true" />

      {error && <p className="upload-error">{error}</p>}

      {/* Aperçu des images uploadées */}
      {currentImages.length > 0 && (
        <div className="upload-gallery">
          {currentImages.map((url, i) => (
            <div key={url + i} className="upload-thumb">
              <Image src={url} alt={`Image ${i + 1}`} width={100} height={100}
                style={{ objectFit: 'cover', borderRadius: 8 }} />
              {onRemove && (
                <button type="button" className="upload-remove" onClick={() => onRemove(url)}
                  aria-label={`Supprimer l'image ${i + 1}`}>×</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
