import React from 'react';
import ImageCard from './components/ImageCard';
import { imagesData } from './data/images';
import './App.css';

function App() {
  return (
    <>
      <header className="gallery-header">
        <h1>Dynamic Visuals</h1>
        <p>A beautifully curated collection of stunning moments.</p>
      </header>
      
      <main className="gallery-container">
        <div className="gallery-grid">
          {imagesData.map((img) => (
            <ImageCard key={img.id} image={img} />
          ))}
        </div>
      </main>

      <footer className="gallery-footer">
        <p>&copy; {new Date().getFullYear()} Dynamic Gallery Collection</p>
      </footer>
    </>
  );
}

export default App;
