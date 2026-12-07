import { useState } from 'react'
import catImage from './assets/cat.jpg'
import './App.css'

const galleryPhotos = Object.entries(
  import.meta.glob('./assets/*.{jpg,jpeg,png,webp,avif}', {
    eager: true,
    import: 'default',
    query: '?url',
  }),
)
  .filter(([path]) => !path.endsWith('/cat.jpg'))
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, url]) => ({ id: path, url }))

const memoryCaptions = [
  'Rorrrrrrrr.',
  'Hindi em kita🥹🥹.',
  'Cutieee ahh.',
  'Kisssss.',
  'Parang hindi nag aaway eeeee.',
  'Babait ahhh.',
  'Hindi na naman em kita😑😑.',
  'Haba pa hair kooooooo.',
  'Time na ito e may inom ka ata😑😑.',
  'U naman hindi kita HAHAHAH.',
  'Sweet sweeettttt.',
  'Shs momentsssssss.',
  'Kiss againnnn.',
  'Eyyyyyyy.',
  'Smileeeeeeeeee.',
  'Film making momentssssssss.',
  'Eyyyyyyyy againn.',
  'Hindi na naman em kita😑😑.',
  'Lips bite si gwapo.',
  'blurrrr pic😑😑.',
  'Rooorrrrrrrrrrrrrr.',
  'Activity timeeee.',
  '"Inom na naman??????".',
  'Both hindi kita😑😑.',
  'Happy naman niyannnnnnnn.',
  'Mwaaaaaaa.',
  'Mwaaaa again kasi na doble lagay hehe.',
  'Side eye ka sakinnnn.',
  '"Baby punta ako inu----".',
  'Baitan again HAHAHAHAH.',
  'So sweet naman ng mga batang itoooo.',
  'Like ka sakinnnn.',
  'Film making moments againnn.',
  'So many pics natin together here ahh.',
  'Double likeee.',
  'Iloveyousomuchyyyyy.',
  'Rorrrr againn😑😑.',
  'And againnnn😑😑.',
  'Ang lamig nung time na itooo HAHAHAH.',
  'Alam ko may inom talaga tayo here😑😑.',
  'So happy po ahhhhh.',
  'Same lang lahat pose ni bro😑😑.',
  'Waiting sa orderrr.',
  'Otw sa tanauannnn hehe.',
  'Time na always galaaaa hehe.',
  'Latest pic kaso hindi ko alam why sa baba napunta😑😑(IT pa program).',
]

const rejectPositions = [
  { left: '22%', top: '2%' },
  { left: '50%', top: '2%' },
  { left: '78%', top: '2%' },
  { left: '82%', top: '28%' },
  { left: '82%', top: '72%' },
  { left: '78%', top: '98%' },
  { left: '50%', top: '98%' },
  { left: '22%', top: '98%' },
  { left: '18%', top: '72%' },
  { left: '18%', top: '28%' },
]

function App() {
  const [letterOpen, setLetterOpen] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [flowersOpen, setFlowersOpen] = useState(false)
  const [rejectMoveCount, setRejectMoveCount] = useState(0)

  const closeLetter = () => {
    setLetterOpen(false)
    setGalleryOpen(false)
  }

  if (rejectOpen) {
    return (
      <main className="reject-page">
        <button
          className="back-button"
          onClick={() => {
            setRejectMoveCount(0)
            setRejectOpen(false)
          }}
        >
          ← Back
        </button>
        <section className="reject-card">
          <span className="heart" aria-hidden="true">💔</span>
          <span className="sad-emoji" role="img" aria-label="Pleading face">🥺</span>
          <h1>Hindi na mahall??</h1>
        </section>
      </main>
    )
  }

  if (flowersOpen) {
    return (
      <main className="flowers-page">
        <button className="back-button" onClick={() => setFlowersOpen(false)}>
          ← Back
        </button>
        <section className="flowers-card">
          <img className="flower-photo" src={catImage} alt="A kitten holding a bouquet of flowers" />
        </section>
      </main>
    )
  }

  if (letterOpen) {
    return (
      <main className="letter-page">
        <button
          className="back-button"
          onClick={() => {
            if (galleryOpen) setGalleryOpen(false)
            else closeLetter()
          }}
        >
          ← Back
        </button>
        {galleryOpen ? (
          <div className="gallery-content">
            <section className="gallery-card" aria-labelledby="gallery-title">
              <div className="gallery-heading">
                <span className="gallery-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <circle cx="8.5" cy="9" r="1.5" />
                    <path d="m21 15-5-5L5 20" />
                  </svg>
                </span>
                <div>
                  <h2 id="gallery-title">Memories Togetherrr</h2>
                  <p>Little moments ng mga bataaaaaaa</p>
                </div>
              </div>

              <div className="photo-list">
                {galleryPhotos.map((photo, index) => (
                  <article className="memory-row" key={photo.id}>
                    <img src={photo.url} alt={`Memory ${index + 1}`} />
                    <div className="memory-copy">
                      <p>{memoryCaptions[index] || 'A little moment worth remembering.'}</p>
                    </div>
                  </article>
                ))}
              </div>
              <p className="memory-ending">
                Yun lang babyy Iloveyousomuchyyyyy!!!♥
              </p>
            </section>
          </div>
        ) : (
          <div className="letter-content">
            <p className="eyebrow gallery-eyebrow">FOR YOU</p>
            <button className="gallery-next" onClick={() => setGalleryOpen(true)} aria-label="Open gallery">
              <span className="gallery-next-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <circle cx="8.5" cy="9" r="1.5" />
                  <path d="m21 15-5-5L5 20" />
                </svg>
              </span>
              <span>Memories</span>
              <span aria-hidden="true">→</span>
            </button>
            <button className="gallery-next flowers-next" onClick={() => setFlowersOpen(true)} aria-label="Open flowers page">
              <span className="gallery-next-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="6" r="2.1" />
                  <circle cx="17.2" cy="10" r="2.1" />
                  <circle cx="15.2" cy="16" r="2.1" />
                  <circle cx="8.8" cy="16" r="2.1" />
                  <circle cx="6.8" cy="10" r="2.1" />
                  <circle cx="12" cy="11" r="1.8" />
                  <path d="M12 13v8m0-4c-1.4-2-3.2-1.8-4.2-1.2m4.2 1.2c1.4-2 3.2-1.8 4.2-1.2" />
                </svg>
              </span>
              <span>Flowers for you</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </main>
    )
  }

  return (
    <main className="anniversary-page">
      <section className="anniversary-card">
        <span className="heart" aria-hidden="true">♥</span>
        <p className="eyebrow">GIFT KO SAYO LOVE♥</p>
        <h1>Happy Anniversary Loveee</h1>
        <p className="message">More years to come babyyyyy.</p>

        <div className="actions">
          <button className="open-button" onClick={() => { setGalleryOpen(false); setRejectMoveCount(0); setLetterOpen(true) }}>
            Accept
          </button>
          <button
            className={`reject-button${rejectMoveCount > 0 ? ' reject-button-moving' : ''}`}
            style={rejectMoveCount > 0 ? rejectPositions[rejectMoveCount - 1] : undefined}
            onClick={() => {
              if (rejectMoveCount < rejectPositions.length) {
                setRejectMoveCount(rejectMoveCount + 1)
              } else {
                setRejectOpen(true)
              }
            }}
          >
            Reject
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
