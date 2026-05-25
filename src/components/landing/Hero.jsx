import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChefHat, Building2, GraduationCap, Volume2, VolumeX, X } from "lucide-react";
import Brand from "@/components/Brand";
import saharaAtrium from "@/assets/sahara-star-atrium.jpg.jpeg";
import heroKitchen from "@/assets/hero-kitchen.jpg";

// Import your new mp4 asset directly into the component
import mobileCampusVideo from "@/assets/ASA Rissa.mp4";

const BROCHURE_URL =
  "https://drive.google.com/file/d/1RpZC_BRUyOWT8Oo-A9NZccY-lIxJtNck/view?usp=sharing";

const DESKTOP_VIDEO_ID = "bizkZf6Pc4E";

const Hero = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [isVideoDismissed, setIsVideoDismissed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  const desktopPlayerRef = useRef(null);
  const mobileVideoRef = useRef(null);
  const iframeContainerId = "youtube-bg-player";

  // Handle dynamic viewport tracking
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Initialize YouTube Iframe API exclusively for desktop screens
  useEffect(() => {
    if (isMobile) return;

    const initYT = () => {
      if (window.YT && window.YT.Player) {
        desktopPlayerRef.current = new window.YT.Player(iframeContainerId, {
          videoId: DESKTOP_VIDEO_ID,
          playerVars: {
            autoplay: 1,
            mute: 1,
            loop: 1,
            playlist: DESKTOP_VIDEO_ID, 
            controls: 0,
            showinfo: 0,
            rel: 0,
            modestbranding: 1,
            start: 6,
            playsinline: 1,
            origin: typeof window !== "undefined" ? window.location.origin : "",
          },
          events: {
            onReady: (event) => {
              setIsPlayerReady(true);
              event.target.mute(); 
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
      }
    };

    if (!window.YT) {
      const existingScript = document.querySelector(`script[src="https://www.youtube.com/iframe_api"]`);
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName("script")[0];
        if (firstScriptTag && firstScriptTag.parentNode) {
          firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
        }
      }

      window.onYouTubeIframeAPIReady = () => {
        initYT();
      };
    } else {
      initYT();
    }

    return () => {
      if (desktopPlayerRef.current && typeof desktopPlayerRef.current.destroy === "function") {
        desktopPlayerRef.current.destroy();
      }
    };
  }, [isMobile]);

  // Audio configuration toggling controller
  const toggleMute = () => {
    if (isMobile) {
      if (mobileVideoRef.current) {
        mobileVideoRef.current.muted = !mobileVideoRef.current.muted;
        setIsMuted(mobileVideoRef.current.muted);
      }
    } else {
      if (desktopPlayerRef.current && isPlayerReady) {
        if (isMuted) {
          desktopPlayerRef.current.unMute();
          setIsMuted(false);
        } else {
          desktopPlayerRef.current.mute();
          setIsMuted(true);
        }
      }
    }
  };

  const skipVideo = () => {
    setIsVideoDismissed(true);
    if (isMobile && mobileVideoRef.current) {
      mobileVideoRef.current.pause();
    } else if (desktopPlayerRef.current && isPlayerReady) {
      desktopPlayerRef.current.pauseVideo();
    }
  };

  return (
    <section className="relative bg-hero-gradient text-ivory overflow-hidden min-h-screen flex flex-col justify-between">
      
      {/* =========================================================================
          1. RESPONSIVE CAMPUS EXPERIENCE MEDIA MODAL OVERLAY
          ========================================================================= */}
      {!isVideoDismissed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-8 bg-navy-deep/80 backdrop-blur-md animate-fade-in">
          
          <div className={`relative w-full bg-navy-deep rounded-2xl border border-gold/40 shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${
            isMobile ? "max-w-[340px] xs:max-w-xs ring-4 ring-gold/10" : "max-w-5xl"
          }`}>
            
            {/* Header row with Title and Mute Toggle Action */}
            <div className="flex items-center justify-between p-4 bg-navy-deep/95 border-b border-ivory/10 z-10">
              <div>
                <h3 className="font-display font-bold text-xs md:text-sm tracking-wide text-gradient-gold uppercase">
                  A✦STAR Campus Experience
                </h3>
                <p className="text-[10px] text-ivory/60">Take a virtual look inside</p>
              </div>
              
              <button
                onClick={toggleMute}
                className="p-1.5 rounded-lg border border-gold/40 bg-navy-deep/40 text-gold text-[10px] md:text-xs font-semibold uppercase tracking-wider px-2.5 flex items-center gap-1.5 hover:bg-gold hover:text-navy-deep transition-all duration-300"
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{isMuted ? "Unmute" : "Mute"}</span>
              </button>
            </div>

            {/* Video Presentation Layer */}
            <div className={`relative w-full bg-black overflow-hidden select-none ${
              isMobile ? "aspect-[9/16]" : "aspect-video"
            }`}>
              {isMobile ? (
                /* Native HTML5 video player implementation for fluid mobile playback */
                <video
                  ref={mobileVideoRef}
                  src={mobileCampusVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div id={iframeContainerId} className="w-full h-full scale-102" />
              )}
            </div>

            {/* Action Bottom Layout Strip */}
            <div className="p-3 bg-navy-deep/95 border-t border-ivory/10 flex items-center justify-between gap-2">
              {!isMobile && (
                <span className="text-xs text-ivory/70 tracking-wide font-light">
                  Live & Train Inside <span className="text-gold font-medium">Hotel Sahara Star</span>
                </span>
              )}
              
              <Button 
                onClick={skipVideo}
                variant="gold" 
                size="sm"
                className="font-semibold shadow-gold w-full md:w-auto ml-auto group text-xs px-4 py-2"
              >
                <span>Explore Website</span>
                <X className="h-3.5 w-3.5 ml-2 group-hover:rotate-90 transition-transform duration-300" />
              </Button>
            </div>

          </div>
        </div>
      )}

      {/* =========================================================================
          2. CORE WEBSITE MAIN COMPONENT LAYER
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-100">
          <img
            src={heroKitchen}
            alt="A-Star Academy student chefs training"
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
            decoding="async"
            draggable={false}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-transparent to-navy-deep/80" />
      </div>

      <div className="absolute inset-0 bg-radial-gold opacity-40 pointer-events-none mix-blend-overlay z-10" />

      <div className="relative z-20 flex flex-col justify-between h-full flex-grow">
        
        <div className="container pt-6 flex items-center justify-between">
          <Brand to="/" priority />
          <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:flex items-center gap-8 text-sm text-ivory/80">
              <a href="#why" className="hover:text-gold transition-smooth">Why A-Star</a>
              <a href="#exam" className="hover:text-gold transition-smooth">Entrance Test</a>
              <a href="#faq" className="hover:text-gold transition-smooth">FAQ</a>
            </div>
          </div>
        </div>

        <div className="container py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-navy-deep/40 backdrop-blur text-xs uppercase tracking-[0.2em] text-gold mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse-gold" />
              100% Job Guarantee · INDIA’S NEXT 100 HOTELIERS
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] mb-6">
              Not everyone gets in.{" "}
              <em className="not-italic text-gradient-gold font-semibold">Only the exceptional</em> do.
            </h1>

            <p className="text-lg sm:text-xl text-ivory/85 max-w-xl mb-4 font-light leading-relaxed">
              Selected through a highly competitive All-India Entrance Examination, <span className="text-gold">A-Star Academy</span> shapes future leaders of hospitality inside <span className="text-gold">Hotel Sahara Star, Mumbai</span>.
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
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              <div className="absolute inset-0 rounded-2xl bg-dark-card border border-gold/20 shadow-luxury overflow-hidden">
                <img
                  src={saharaAtrium}
                  alt="Sahara Star luxury hotel atrium"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/20" />
                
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
                  <p className="font-display text-2xl text-ivory mb-1 leading-tight">From Student<br />to Professional</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/15 bg-navy-deep/60 backdrop-blur">
          <div className="container py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs sm:text-sm text-ivory/75 uppercase tracking-[0.2em]">
            {["Degree Programmes", "Diploma Programmes", "Certificate Programmes", "Culinary Workshops"].map((text, i) => (
              <span key={text} className="flex items-center gap-3">
                <span>{text}</span>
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
