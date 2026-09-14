"use client";

import { useEffect, useState } from "react";

const videos = [
  {
    title: "From The Underground",
    subtitle: "The journey before the spotlight",
    src: "/videos/Firstupcomingvideo-underground.mp4",
  },
  {
    title: "King On Stage",
    subtitle: "Live performance",
    src: "/videos/show-performance.mp4",
  },
  {
    title: "The Come Up",
    subtitle: "Freestyle & early moments",
    src: "/videos/underground-video-freestyle.mp4",
  },
];

const awards = [
  {
    number: "01",
    title: "Artist of the Year",
    year: "2025",
  },
  {
    number: "02",
    title: "Male Artist of the Year",
    year: "2025",
  },
  {
    number: "03",
    title: "Hipco / Trapco Artist of the Year",
    year: "2025",
  },
];

const platforms = [
  {
    name: "Audiomack",
    detail: "13M+ Plays",
    href: "https://audiomack.com/troublecoming",
  },
  {
    name: "Spotify",
    detail: "Stream King Dennis",
    href: "https://open.spotify.com/artist/5W27nPQNNpOST4V55myTIV",
  },
  {
    name: "YouTube",
    detail: "Official Channel",
    href: "https://youtube.com/@kingdennis6201",
  },
];

const galleryImages = [
  {
    src: "/images/dennis.jpeg",
    alt: "King Dennis portrait",
    className: "galleryLarge",
  },
  {
    src: "/images/dennis-performance.jpeg",
    alt: "King Dennis performance",
    className: "",
  },
  {
    src: "/images/dennis2.jpeg",
    alt: "King Dennis",
    className: "",
  },
  {
    src: "/images/artist-of-the-year-award.jpeg",
    alt: "King Dennis Artist of the Year award",
    className: "",
  },
  {
    src: "/images/king-dennis-generation.jpeg",
    alt: "King Dennis — King of the Young Generation",
    className: "galleryWide",
  },
];

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openImage = (index: number) => {
    setSelectedImage(index);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const showPrevious = () => {
    setSelectedImage((current) => {
      if (current === null) return null;

      return current === 0 ? galleryImages.length - 1 : current - 1;
    });
  };

  const showNext = () => {
    setSelectedImage((current) => {
      if (current === null) return null;

      return current === galleryImages.length - 1 ? 0 : current + 1;
    });
  };

  useEffect(() => {
    if (selectedImage === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((current) => {
          if (current === null) return null;

          return current === 0 ? galleryImages.length - 1 : current - 1;
        });
      }

      if (event.key === "ArrowRight") {
        setSelectedImage((current) => {
          if (current === null) return null;

          return current === galleryImages.length - 1 ? 0 : current + 1;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <main className="site">
      {/* NAVIGATION */}
      <header className="nav">
        <a href="#home" className="brand" aria-label="King Dennis home">
          <span className="brandCrown">♛</span>

          <span>
            KING
            <strong>DENNIS</strong>
          </span>
        </a>

        <nav className="navLinks" aria-label="Main navigation">
          <a href="#story">Story</a>
          <a href="#music">Music</a>
          <a href="#awards">Awards</a>
          <a href="#videos">Videos</a>
          <a href="#brands">Brands</a>
        </nav>

        <a href="#booking" className="navBook">
          Book King Dennis
        </a>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <video
          className="heroVideo"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/videos/herovideo-1.mp4" type="video/mp4" />
        </video>

        <div className="heroShade" />
        <div className="heroGlow" />

        <div className="heroContent">
          <div className="heroEyebrow">
            <span className="pulseDot" />
            MONROVIA, LIBERIA
          </div>

          <h1>
            <span>KING</span>
            <span className="outlineText">DENNIS</span>
          </h1>

          <div className="heroBottom">
            <div>
              <p className="heroTitle">THE KING OF THE YOUNG GENERATION</p>

              <p className="heroDescription">
                Award-winning Liberian artist. Hipco voice. Cultural force.
                Built from the streets of Monrovia for a global stage.
              </p>
            </div>

            <div className="heroActions">
              <a href="#music" className="primaryButton">
                Listen Now
                <span>↗</span>
              </a>

              <a href="#story" className="textButton">
                Discover the story
                <span>↓</span>
              </a>
            </div>
          </div>
        </div>

        <div className="heroSide">
          <span>SCROLL TO DISCOVER</span>
          <div />
        </div>
      </section>

      {/* MOVING TICKER */}
      <section className="ticker" aria-label="King Dennis highlights">
        <div className="tickerTrack">
          <div className="tickerGroup">
            <span>KING DENNIS</span>
            <b>✦</b>
            <span>2025 ARTIST OF THE YEAR</span>
            <b>✦</b>
            <span>13M+ AUDIOMACK PLAYS</span>
            <b>✦</b>
            <span>MONROVIA, LIBERIA</span>
            <b>✦</b>
            <span>SOMETHING DIFFERENT</span>
            <b>✦</b>
            <span>KING OF THE YOUNG GENERATION</span>
            <b>✦</b>
          </div>

          <div className="tickerGroup" aria-hidden="true">
            <span>KING DENNIS</span>
            <b>✦</b>
            <span>2025 ARTIST OF THE YEAR</span>
            <b>✦</b>
            <span>13M+ AUDIOMACK PLAYS</span>
            <b>✦</b>
            <span>MONROVIA, LIBERIA</span>
            <b>✦</b>
            <span>SOMETHING DIFFERENT</span>
            <b>✦</b>
            <span>KING OF THE YOUNG GENERATION</span>
            <b>✦</b>
          </div>
        </div>
      </section>

      {/* INTRO / STORY */}
      <section className="story section" id="story">
        <div className="sectionTag">
          <span>01</span>
          THE STORY
        </div>

        <div className="storyGrid">
          <div className="storyHeading">
            <p className="miniTitle">FROM MONROVIA TO THE MAIN STAGE</p>

            <h2>
              BUILT FROM
              <br />
              <em>THE GROUND UP.</em>
            </h2>
          </div>

          <div className="storyCopy">
            <p className="largeCopy">
              Kelvin Justice Dennis, professionally known as{" "}
              <strong>King Dennis</strong>, is a Liberian Hipco artist whose
              journey represents hunger, resilience, culture, and the voice of
              a generation.
            </p>

            <p>
              From early underground performances and freestyles to becoming
              one of Liberia&apos;s recognized award-winning artists, the story
              has always been bigger than music.
            </p>

            <p>
              It is about representing where you come from — and proving how
              far you can go.
            </p>
          </div>
        </div>

        <div className="storyVisual">
          <img
            src="/images/Hero-photo.jpeg"
            alt="King Dennis"
            className="storyImage"
          />

          <div className="storyStamp">
            <span>LIBERIA</span>
            <strong>🇱🇷</strong>
            <span>WEST AFRICA</span>
          </div>

          <div className="storyQuote">
            <span>“</span>
            <p>
              THE VOICE.
              <br />
              THE JOURNEY.
              <br />
              THE GENERATION.
            </p>
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="numbers">
        <div className="numberItem">
          <strong>13M+</strong>
          <span>Audiomack Plays</span>
        </div>

        <div className="numberItem">
          <strong>300K+</strong>
          <span>Audiomack Followers</span>
        </div>

        <div className="numberItem">
          <strong>3×</strong>
          <span>Major 2025 LMA Wins</span>
        </div>

        <div className="numberItem">
          <strong>🇱🇷</strong>
          <span>Monrovia Born</span>
        </div>
      </section>

      {/* NEW RELEASE */}
      <section className="release section" id="music">
        <div className="sectionTag lightTag">
          <span>02</span>
          NEW MUSIC
        </div>

        <div className="releaseHeader">
          <div>
            <p className="miniTitle goldText">OUT NOW</p>

            <h2>
              SOMETHING
              <br />
              <em>DIFFERENT.</em>
            </h2>
          </div>

          <div className="releaseMeta">
            <span>NEW RELEASE</span>
            <span>FEAT. TEDDY K</span>
            <span>2026</span>
          </div>
        </div>

        <div className="releasePlayer">
          <div className="releaseNumber">01</div>

          <div className="audiomackWrap">
            <iframe
              src="https://audiomack.com/embed/troublecoming/song/something-different"
              scrolling="no"
              width="100%"
              height="252"
              frameBorder="0"
              title="King Dennis - Something Different"
            />
          </div>
        </div>

        <div className="streamingPlatforms">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.href}
              target="_blank"
              rel="noreferrer"
              className="platform"
            >
              <div>
                <span>STREAM ON</span>
                <strong>{platform.name}</strong>
              </div>

              <p>{platform.detail}</p>

              <span className="platformArrow">↗</span>
            </a>
          ))}
        </div>

        <div className="spotifyPlayer">
          <div className="spotifyIntro">
            <span>FULL CATALOG</span>
            <h3>LISTEN ON SPOTIFY</h3>
          </div>

          <iframe
            data-testid="embed-iframe"
            src="https://open.spotify.com/embed/artist/5W27nPQNNpOST4V55myTIV?utm_source=generator"
            width="100%"
            height="352"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="King Dennis on Spotify"
          />
        </div>
      </section>

      {/* AWARDS */}
      <section className="awards section" id="awards">
        <div className="sectionTag">
          <span>03</span>
          RECOGNITION
        </div>

        <div className="awardHero">
          <div className="awardImageWrap">
            <img
              src="/images/three-award-in-one-night.jpeg"
              alt="King Dennis awards"
              className="awardImage"
            />

            <div className="awardImageLabel">
              <span>2025</span>
              <strong>LIBERIA MUSIC AWARDS</strong>
            </div>
          </div>

          <div className="awardHeadline">
            <p className="miniTitle">A DEFINING NIGHT</p>

            <h2>
              THREE
              <br />
              <em>CROWNS.</em>
              <br />
              ONE NIGHT.
            </h2>

            <p>
              One year. Three major wins. A moment that cemented King Dennis
              among Liberia&apos;s standout voices.
            </p>
          </div>
        </div>

        <div className="awardList">
          {awards.map((award) => (
            <div className="awardRow" key={award.number}>
              <span>{award.number}</span>

              <h3>{award.title}</h3>

              <p>LIBERIA MUSIC AWARDS</p>

              <strong>{award.year}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* JOURNEY VIDEO */}
      <section className="journey">
        <video autoPlay muted loop playsInline className="journeyBackground">
          <source
            src="/videos/Firstupcomingvideo-underground.mp4"
            type="video/mp4"
          />
        </video>

        <div className="journeyOverlay" />

        <div className="journeyContent">
          <span>BEFORE THE AWARDS • BEFORE THE NUMBERS</span>

          <h2>
            EVERY KING
            <br />
            HAS AN
            <em>ORIGIN.</em>
          </h2>

          <p>
            The underground days. The freestyles. The hunger. The moments
            before everybody knew the name.
          </p>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="videoSection section" id="videos">
        <div className="sectionTag">
          <span>04</span>
          VISUALS
        </div>

        <div className="sectionHeadingRow">
          <h2>
            WATCH THE
            <br />
            <em>MOVEMENT.</em>
          </h2>

          <a
            href="https://youtube.com/@kingdennis6201"
            target="_blank"
            rel="noreferrer"
            className="outlineButton"
          >
            YouTube Channel ↗
          </a>
        </div>

        <div className="videoGrid">
          {videos.map((video, index) => (
            <article className="videoCard" key={video.title}>
              <div className="videoFrame">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  src={video.src}
                />

                <span className="videoIndex">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="videoInfo">
                <h3>{video.title}</h3>
                <p>{video.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BRAND PARTNERSHIPS */}
      <section className="brands section" id="brands">
        <div className="sectionTag lightTag">
          <span>05</span>
          PARTNERSHIPS
        </div>

        <div className="brandHeading">
          <p className="miniTitle goldText">BEYOND MUSIC</p>

          <h2>
            CULTURE
            <br />
            <em>MEETS BRAND.</em>
          </h2>
        </div>

        <div className="brandCards">
          <article className="brandCard orangeCard">
            <div className="brandCardTop">
              <span>BRAND AMBASSADOR</span>
              <strong>01</strong>
            </div>

            <div>
              <h3>ORANGE MONEY</h3>
              <p>
                Connecting music, youth culture and one of Liberia&apos;s
                recognizable digital financial brands.
              </p>
            </div>

            <video controls playsInline preload="metadata">
              <source
                src="/videos/orangeambassador-deal.mp4"
                type="video/mp4"
              />
            </video>
          </article>

          <article className="brandCard stoutCard">
            <div className="brandCardTop">
              <span>BRAND AMBASSADOR</span>
              <strong>02</strong>
            </div>

            <div>
              <h3>TRIO STOUT</h3>
              <p>
                A partnership built around entertainment, lifestyle and the
                energy of Liberia&apos;s new generation.
              </p>
            </div>

            <video controls playsInline preload="metadata">
              <source src="/videos/ambassador-triostout.mp4" type="video/mp4" />
            </video>
          </article>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery section">
        <div className="sectionTag">
          <span>06</span>
          GALLERY
        </div>

        <div className="galleryHeading">
          <h2>
            LIFE OF
            <br />
            <em>THE KING.</em>
          </h2>

          <p>Music. Awards. Stages. Culture. Moments.</p>
        </div>

        <div className="galleryGrid">
          {galleryImages.map((image, index) => (
            <figure
              key={image.src}
              className={image.className}
              onClick={() => openImage(index)}
              role="button"
              tabIndex={0}
              aria-label={`Open ${image.alt}`}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openImage(index);
                }
              }}
              style={{ cursor: "pointer" }}
            >
              <img src={image.src} alt={image.alt} />
            </figure>
          ))}
        </div>
      </section>

      {/* FULLSCREEN GALLERY LIGHTBOX */}
      {selectedImage !== null && (
        <div
          className="galleryLightbox"
          role="dialog"
          aria-modal="true"
          aria-label="King Dennis photo gallery"
          onClick={closeImage}
        >
          <button
            className="lightboxClose"
            type="button"
            onClick={closeImage}
            aria-label="Close gallery"
          >
            ×
          </button>

          <button
            className="lightboxArrow lightboxPrevious"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>

          <div
            className="lightboxContent"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
            />

            <div className="lightboxCaption">
              <span>
                {String(selectedImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>

              <strong>{galleryImages[selectedImage].alt}</strong>
            </div>
          </div>

          <button
            className="lightboxArrow lightboxNext"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
          >
            ›
          </button>
        </div>
      )}

      {/* UPCOMING */}
      <section className="upcoming">
        <div className="upcomingImage">
          <img src="/images/upcoming-event.jpeg" alt="King Dennis event" />
        </div>

        <div className="upcomingContent">
          <span className="miniTitle">LIVE / EVENTS</span>

          <h2>
            SEE THE KING
            <br />
            <em>LIVE.</em>
          </h2>

          <p>
            Follow King Dennis across official platforms for new performance
            announcements, appearances and upcoming events.
          </p>

          <a
            href="https://youtube.com/@kingdennis6201"
            target="_blank"
            rel="noreferrer"
            className="primaryButton darkButton"
          >
            Follow The Movement
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* BOOKING */}
      <section className="booking section" id="booking">
        <div className="bookingTop">
          <span>BOOKINGS • APPEARANCES • PARTNERSHIPS</span>
          <span>MONROVIA, LIBERIA 🇱🇷</span>
        </div>

        <h2>
          BRING
          <br />
          <em>KING DENNIS</em>
          <br />
          TO YOUR CITY.
        </h2>

        <div className="bookingBottom">
          <p>
            For performances, appearances, collaborations and brand
            partnerships, contact King Dennis management.
          </p>

          <div className="bookingLinks">
            <a href="mailto:denniskelvini200@gmail.com">
              <span>EMAIL</span>
              denniskelvini200@gmail.com
              <strong>↗</strong>
            </a>

            <a
              href="https://wa.me/233554768804"
              target="_blank"
              rel="noreferrer"
            >
              <span>MANAGEMENT WHATSAPP</span>
              +233 55 476 8804
              <strong>↗</strong>
            </a>

            <a href="tel:+231776557749">
              <span>CONTACT</span>
              +231 77 655 7749
              <strong>↗</strong>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footerTop">
          <div className="footerLogo">
            <span>♛</span>
            KING DENNIS
          </div>

          <div className="footerSocials">
            <a
              href="https://audiomack.com/troublecoming"
              target="_blank"
              rel="noreferrer"
            >
              Audiomack ↗
            </a>

            <a
              href="https://open.spotify.com/artist/5W27nPQNNpOST4V55myTIV"
              target="_blank"
              rel="noreferrer"
            >
              Spotify ↗
            </a>

            <a
              href="https://youtube.com/@kingdennis6201"
              target="_blank"
              rel="noreferrer"
            >
              YouTube ↗
            </a>
          </div>
        </div>

        <div className="footerKing">
          <span>KING</span>
          <strong>DENNIS</strong>
        </div>

        <div className="footerBottom">
          <span>© 2026 KING DENNIS</span>
          <span>MONROVIA • LIBERIA 🇱🇷</span>
          <span>OFFICIAL ARTIST WEBSITE</span>
        </div>
      </footer>
    </main>
  );
}