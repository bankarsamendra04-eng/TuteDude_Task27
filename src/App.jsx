import { useState } from 'react';
import useFetch from './hooks/useFetch';
import './App.css';

const PHOTOS_API_URL = 'https://picsum.photos/v2/list?page=1&limit=20';

function createFallbackImage(photoNumber) {
  const colors = ['#4f46e5', '#0284c7', '#0d9488', '#059669', '#d97706', '#dc2626'];
  const bg = colors[(photoNumber - 1) % colors.length];
  const label = `Photo #${photoNumber}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
    <rect width="600" height="450" fill="${bg}"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="28" font-weight="600">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function PhotoCard({ photo, index }) {
  const photoNumber = index + 1;
  const primaryImageUrl = `https://picsum.photos/id/${photo.id}/600/450`;
  const [imgSrc, setImgSrc] = useState(primaryImageUrl);
  const [fallbackStep, setFallbackStep] = useState(0);

  const handleImageError = () => {
    if (fallbackStep === 0 && photo.download_url) {
      setFallbackStep(1);
      setImgSrc(photo.download_url);
      return;
    }
    setImgSrc(createFallbackImage(photoNumber));
  };

  return (
    <article className="photo-card">
      <figure className="photo-figure">
        <div className="photo-image-wrapper">
          <img
            src={imgSrc}
            alt={`Photo ${photoNumber} by ${photo.author}`}
            className="photo-image"
            loading="lazy"
            onError={handleImageError}
          />
        </div>
        <figcaption className="photo-caption">
          <div className="photo-meta">
            <span className="photo-number">Photo #{photoNumber}</span>
            <span className="photo-id">ID: {photo.id}</span>
          </div>
          <p className="photo-author">{photo.author}</p>
        </figcaption>
      </figure>
    </article>
  );
}

function App() {
  const { data: photos, loading, error } = useFetch(PHOTOS_API_URL);

  return (
    <div className="app-container">
      <header className="gallery-header">
        <h1>Photos</h1>
      </header>

      <main className="gallery-main">
        {loading && (
          <div className="status-box" role="status" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <p>Loading photos...</p>
          </div>
        )}

        {!loading && error && (
          <div className="status-box error-box" role="alert">
            <p className="status-title">Unable to load photos</p>
            <p className="status-detail">{error}</p>
          </div>
        )}

        {!loading && !error && Array.isArray(photos) && photos.length === 0 && (
          <div className="status-box" role="status">
            <p>No photos found.</p>
          </div>
        )}

        {!loading && !error && Array.isArray(photos) && photos.length > 0 && (
          <section className="photo-grid" aria-label="Photo gallery">
            {photos.map((photo, index) => (
              <PhotoCard key={photo.id} photo={photo} index={index} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
