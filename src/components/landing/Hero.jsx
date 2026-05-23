import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChefHat, Building2, GraduationCap, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import Brand from "@/components/Brand";
import saharaAtrium from "@/assets/sahara-star-atrium.jpg.jpeg";
import heroKitchen from "@/assets/hero-kitchen.jpg";

const BROCHURE_URL =
  "https://drive.google.com/file/d/1RpZC_BRUyOWT8Oo-A9NZccY-lIxJtNck/view?usp=sharing";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  
  const playerRef = useRef(null);
  const iframeContainerId = "youtube-bg-player";
  const totalSlides = 2;

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  // --- AUTO SLIDER TIMER LOOP ---
  useEffect(() => {
    if (!isMuted) return;

    const slideTimer = setInterval(() => {
      nextSlide();
    }, 7000);

    return () => clearInterval(slideTimer);
  }, [currentSlide, isMuted]);

  // Load YouTube IFrame API Script dynamically
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      }

      window.onYouTubeIframeAPIReady = () => {
        initializePlayer();
      };
    } else {
      initializePlayer();
    }

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
    };
  }, []);

  const initializePlayer = () => {
    playerRef.current = new window.YT.Player(iframeContainerId, {
      videoId: "U3CLkKqT24c",
      playerVars: {
        autoplay: 1,
        mute: 1,
        loop: 1,
        playlist: "U3CLkKqT24c",
        controls: 0,
        showinfo: 0,
        rel: 0,
        modestbranding: 1,
        start: 6,
      },
      events: {
        onReady: (event) => {
          setIsPlayerReady(true);
          event.target.playVideo();
        },
        onStateChange: (event) => {
          if (event.data === window.YT.PlayerState.ENDED) {
            event.target.seekTo(6);
            event.target.playVideo();
          }
        }
      },
    });
  };

  // Sync mute/unmute action clicks with YouTube instance API
  const toggleMute = () => {
    if (playerRef.current && isPlayerReady) {
      if (isMuted) {
        playerRef.current.unMute();
        setIsMuted(false);
      } else {
        playerRef.current.mute();
        setIsMuted(true);
      }
    }
  };

  // Handle playing and pausing video instance based on slider visibility context
  useEffect(() => {
    if (playerRef.current && isPlayerReady) {
      if (currentSlide === 1) {
        playerRef.current.playVideo();
        playerRef.current.seekTo(6);
      } else {
        playerRef.current.pauseVideo();
      }
    }
  }, [currentSlide, isPlayerReady]);

  return (
    <section className="relative bg-hero-gradient text-ivory overflow-hidden min-h-screen flex flex-col justify-between">
      {/* Dynamic Background Wrapper */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Slide 1: Kitchen Image Background */}
        <div className={`absolute inset-0 transition-opacity duration-700 ${currentSlide === 0 ? "opacity-100" : "opacity-0"}`}>
          <img
            src={heroKitchen}
            alt="A-Star Academy student chefs training in a professional kitchen at Sahara Star"
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
            decoding="async"
            draggable={false}
          />
        </div>

        {/* Slide 2: Embedded YouTube Video Background Controlled via instance */}
        <div className={`absolute inset-0 h-full w-full overflow-hidden transition-opacity duration-700 ${currentSlide === 1 ? "opacity-100" : "opacity-0"}`}>
          <div className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div id={iframeContainerId} className="w-full h-full" />
          </div>
        </div>
        
        {/* Dark Overlays */}
        <div className={`absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40 transition-opacity duration-500 ${currentSlide === 0 ? "opacity-100" : "opacity-0"}`} />
        <div className={`absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-transparent to-navy-deep/80 transition-opacity duration-500 ${currentSlide === 0 ? "opacity-100" : "opacity-0"}`} />
      </div>

      {/* Decorative gold ambient lights - Only on Slide 0 */}
      {currentSlide === 0 && (
        <>
          <div className="absolute inset-0 bg-radial-gold opacity-40 pointer-events-none mix-blend-overlay z-10 animate-fade-in" />
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl pointer-events-none z-10 animate-fade-in" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-gold/5 blur-3xl pointer-events-none z-10 animate-fade-in" />
        </>
      )}

      {/* ✅ NEW FEATURE: DYNAMIC TOP-RIGHT BRANDING LOGO (Shows on Video Slide) */}
      <div 
        className={`absolute top-6 right-6 md:right-12 z-30 transition-opacity duration-700 flex items-center bg-navy-deep/40 backdrop-blur-md px-5 py-2.5 rounded-xl border border-ivory/10 ${
          currentSlide === 1 ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-4 text-ivory">
          {/* Left Wing Logo text markup mimicking your attachment */}
          <div className="text-right leading-none">
            <span className="font-display font-bold text-lg tracking-tight block">
              A<span className="text-gold font-serif">✦</span>STAR
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] font-light text-ivory/80 block mt-0.5">
              Academy
            </span>
          </div>
          
          {/* Minimal vertical separator line */}
          <div className="h-7 w-[1px] bg-ivory/30" />
          
          {/* Right Wing Partner brand logo markup */}
          <div className="leading-none">
            <span className="font-sans font-black tracking-wider text-sm block uppercase">
              Sahara<span className="text-gold">✦</span>Star
            </span>
            <span className="text-[8px] italic tracking-wide text-ivory/60 block mt-0.5">
              A Step Ahead
            </span>
          </div>
        </div>
      </div>

      {/* Content wrapper */}
      <div className="relative z-20 flex flex-col justify-between h-full flex-grow">
        
        {/* Logo and Navigation Row - Hidden on pure video view */}
        <div className={`container pt-6 flex items-center justify-between transition-opacity duration-500 ${currentSlide === 0 ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
          <Brand to="/" priority />
          <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:flex items-center gap-8 text-sm text-ivory/80">
              <a href="#why" className="hover:text-gold transition-smooth">
                Why A-Star
              </a>
              <a href="#exam" className="hover:text-gold transition-smooth">
                Entrance Test
              </a>
              <a href="#faq" className="hover:text-gold transition-smooth">
                FAQ
              </a>
            </div>
            <Button asChild variant="gold" size="sm" className="h-9">
              {/* <a href="/login" aria-label="Login to your student dashboard">
                Login
              </a> */}
            </Button>
          </div>
        </div>

        {/* Main content layout grid - Hidden completely on slide 1 */}
        {currentSlide === 0 ? (
          <div className="container py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center animate-fade-in">
            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-navy-deep/40 backdrop-blur text-xs uppercase tracking-[0.2em] text-gold mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse-gold" />
                100% Job Guarantee · INDIA’S NEXT 100 HOTELIERS
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] mb-6">
                Not everyone gets in.{" "}
                <em className="not-italic text-gradient-gold font-semibold">
                  Only the exceptional
                </em>{" "}
                do.
              </h1>

              <p className="text-lg sm:text-xl text-ivory/85 max-w-xl mb-4 font-light leading-relaxed">
                Selected through a highly competitive All-India Entrance
                Examination, <span className="text-gold">A-Star Academy</span>{" "}
                shapes future leaders of hospitality inside{" "}
                <span className="text-gold">Hotel Sahara Star, Mumbai</span>.
              </p>

              <p className="text-base text-ivory/65 max-w-xl mb-8 leading-relaxed">
                This is not just admission. This is selection.
                <br />
                We don’t simply look for students — we identify confidence,
                communication, discipline, leadership, personality, and presence.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Button asChild variant="gold" size="xl" className="text-base">
                  <a href="#register">Register for Entrance Test →</a>
                </Button>
                <Button asChild variant="outline-ivory" size="xl">
                  <a href={BROCHURE_URL} target="_blank" rel="noopener noreferrer">
                    Download Brochure
                  </a>
                </Button>
              </div>

              {/* Trust points */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-ivory/80">
                {[
                  "Learn Inside Hotel Sahara Star",
                  "Industry-Led Hospitality Education",
                  "Personality & Confidence Development",
                  "Career-Focused Training Environment",
                ].map((t) => (
                  <div key={t} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: visual stack card */}
            <div className="relative">
              <div className="relative aspect-[4/5] max-w-md mx-auto">
                <div className="absolute inset-0 rounded-2xl bg-dark-card border border-gold/20 shadow-luxury overflow-hidden">
                  <img
                    src={saharaAtrium}
                    alt="Sahara Star luxury hotel atrium — A-Star Academy campus"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/20" />
                  <div className="absolute inset-0 bg-radial-gold opacity-30 mix-blend-overlay" />

                  <div className="relative h-full flex flex-col items-center justify-end p-8 text-center">
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      <div className="h-16 w-16 rounded-xl bg-navy-deep/70 backdrop-blur border border-gold/30 flex items-center justify-center">
                        <ChefHat className="h-8 w-8 text-gold" />
                      </div>
                      <div className="h-16 w-16 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold">
                        <GraduationCap className="h-8 w-8 text-navy-deep" />
                      </div>
                      <div className="h-16 w-16 rounded-xl bg-navy-deep/70 backdrop-blur border border-gold/30 flex items-center justify-center">
                        <Building2 className="h-8 w-8 text-gold" />
                      </div>
                    </div>

                    <div className="gold-divider-thick mx-auto mb-4" />

                    <p className="font-display text-2xl text-ivory mb-1 leading-tight drop-shadow-lg">
                      From Student
                      <br />
                      to Professional
                    </p>
                    <p className="text-sm text-ivory/80 mb-4">
                      Learn where hospitality lives
                    </p>

                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-gold">
                      <span>Hotel</span>
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      <span>Retail</span>
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      <span>Events</span>
                    </div>
                  </div>
                </div>

                <div className="absolute -left-4 top-10 bg-ivory text-navy-deep rounded-lg shadow-elegant px-4 py-3 text-xs hidden sm:block">
                  <div className="text-elegant-grey uppercase tracking-wider text-[10px]">
                    Powered by
                  </div>
                  <div className="font-display font-semibold">Sahara Star</div>
                </div>

                <div className="absolute -right-4 bottom-12 bg-gold-gradient text-navy-deep rounded-lg shadow-gold px-4 py-3 text-xs hidden sm:block">
                  <div className="font-bold text-base">Day Campus</div>
                  <div className="uppercase tracking-wider text-[8.6px]">
                    Hotel Sahara Star
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Empty structural block filler for slide 1 to push controls down */
          <div className="flex-grow flex items-center justify-center" />
        )}

        {/* Floating Controls Block */}
        <div className="container pb-4 flex flex-col sm:flex-row items-center justify-center gap-4 relative">
          
          {/* Mute toggle button */}
          {currentSlide === 1 && isPlayerReady && (
            <div className="sm:absolute left-6 animate-fade-in">
              <button
                onClick={toggleMute}
                className="p-2.5 rounded-full border border-gold bg-navy-deep/90 text-gold shadow-gold hover:bg-gold hover:text-navy-deep transition-all duration-300 flex items-center justify-center cursor-pointer gap-2 text-xs font-semibold uppercase tracking-wider px-4 pointer-events-auto"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-4 w-4" />
                    <span>Unmute Video</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" />
                    <span>Mute Video</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Slider Arrow Controls Navigation */}
          <div className="flex items-center gap-4 bg-navy-deep/40 backdrop-blur-sm p-1.5 rounded-full border border-ivory/10 pointer-events-auto">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full border border-gold/30 bg-navy-deep/60 hover:bg-gold hover:text-navy-deep text-gold transition-all duration-300 cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            {/* Indicator Dots */}
            <div className="flex gap-2">
              {[0, 1].map((index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === index ? "w-6 bg-gold" : "w-2 bg-ivory/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-2 rounded-full border border-gold/30 bg-navy-deep/60 hover:bg-gold hover:text-navy-deep text-gold transition-all duration-300 cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Trust badge strip - Hidden on pure video view */}
        <div className={`border-t border-gold/15 bg-navy-deep/60 backdrop-blur transition-opacity duration-500 ${currentSlide === 0 ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
          <div className="container py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs sm:text-sm text-ivory/75 uppercase tracking-[0.2em]">
            {[
              "Degree Programmes",
              "Diploma Programmes",
              "Certificate Programmes",
              "Culinary Workshops",
            ].map((t, i) => (
              <span key={t} className="flex items-center gap-3">
                <span>{t}</span>
                {i < 3 && <span className="h-1 w-1 rounded-full bg-gold/60" />}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
