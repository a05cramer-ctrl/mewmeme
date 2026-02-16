import image1 from '../images-1.jpg'
import image2 from '../seargent-cassius-thundercock-chad-thundercock.png'
import image3 from '../8f8wxu.webp'
import image4 from '../mewing__by_eldiegobingo_dh5tgli-fullview.jpg'

function ImageGallery() {
  const images = [
    { src: image1, alt: 'MewCoin' },
    { src: image2, alt: 'MewCoin' },
    { src: image3, alt: 'MewCoin' },
    { src: image4, alt: 'MewCoin' },
  ]

  return (
    <section className="section image-gallery">
      <div className="gallery-grid">
        {images.map((img, i) => (
          <div key={i} className="gallery-item">
            <img src={img.src} alt={img.alt} className="gallery-image" />
          </div>
        ))}
      </div>
    </section>
  )
}

export default ImageGallery
