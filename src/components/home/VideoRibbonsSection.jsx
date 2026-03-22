import { Play } from "lucide-react";
import { useScroll, useTransform, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { HeroRibbonsEffect } from "../ui/hero-ribbons-effect";
import { useNavigate } from "react-router-dom";

const VideoRibbonsSection = () => {
  const ref = useRef(null);

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 50%", "end 50%"],
  });

  const pathLengthFirst = useTransform(scrollYProgress, [0, 0.65], [0.2, 1.2]);
  const pathLengthSecond = useTransform(
    scrollYProgress,
    [0, 0.65],
    [0.15, 1.2]
  );
  const pathLengthThird = useTransform(scrollYProgress, [0, 0.65], [0.1, 1.2]);
  const pathLengthFourth = useTransform(
    scrollYProgress,
    [0, 0.65],
    [0.05, 1.2]
  );
  const pathLengthFifth = useTransform(scrollYProgress, [0, 0.65], [0, 1.2]);

  // Video event handlers
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handlePlay = () => setIsVideoPlaying(true);
    const handlePause = () => setIsVideoPlaying(false);
    const handleEnded = () => setIsVideoPlaying(false);
    const handleError = () => {
      setVideoError(true);
      setIsVideoPlaying(false);
    };
    const handleCanPlay = () => {
      setVideoLoaded(true);
      setVideoError(false);
    };
    const handleLoadedData = () => {
      setVideoLoaded(true);
    };

    videoElement.addEventListener("play", handlePlay);
    videoElement.addEventListener("pause", handlePause);
    videoElement.addEventListener("ended", handleEnded);
    videoElement.addEventListener("error", handleError);
    videoElement.addEventListener("canplay", handleCanPlay);
    videoElement.addEventListener("loadeddata", handleLoadedData);

    return () => {
      videoElement.removeEventListener("play", handlePlay);
      videoElement.removeEventListener("pause", handlePause);
      videoElement.removeEventListener("ended", handleEnded);
      videoElement.removeEventListener("error", handleError);
      videoElement.removeEventListener("canplay", handleCanPlay);
      videoElement.removeEventListener("loadeddata", handleLoadedData);
    };
  }, []);

  const handlePlayClick = () => {
    if (videoRef.current && !videoError) {
      videoRef.current.play().catch((error) => {
        console.log("Manual play failed:", error);
      });
    }
  };

  const navigate = useNavigate();

  const videoSectionRef = useRef(null);

  const handleScrollToVideo = () => {
    if (videoSectionRef.current) {
      videoSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    handlePlayClick();
  };

  return (
    <div ref={ref} className="relative min-h-screen bg-primary overflow-hidden">
      <div className="w-full h-8 bg-gray-50 rounded-b-full"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-full container mx-auto px-6 pt-14 min-h-screen">
        <div className="max-w-full md:max-w-7xl mx-auto space-y-10 text-center">
          <motion.h1
            className="text-3xl md:text-4xl font-medium text-white leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Hospital lose millions to preventable readmissions and missed
            follow-ups <br className="hidden md:block" />
            EHRs track data - but they don't guarantee execution. Loops get
            dropped.
          </motion.h1>

          <motion.div
            className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Button
              variant="headerPrimary"
              size="lg"
              className="px-8 py-6 font-semibold text-base relative z-50"
              onClick={() => navigate("/auth/login")}
            >
              Start your free trial
            </Button>

            <Button
              size="lg"
              className="border relative z-50 border-white bg-neutral-900 text-white hover:bg-neutral-900/60 rounded-md w-44 py-6 font-semibold text-base flex items-center"
              onClick={handleScrollToVideo}
            >
              <Play className="mr-2 h-5 w-5" fill="#ffffff" />
              Watch video
            </Button>
          </motion.div>

          {/* Ribbon effect container with fixed height */}
          <div className="absolute inset-x-0  md:top-0 bottom-0 h-screen overflow-hidden">
            <HeroRibbonsEffect
              pathLengths={[
                pathLengthFirst,
                pathLengthSecond,
                pathLengthThird,
                pathLengthFourth,
                pathLengthFifth,
              ]}
              title=""
              description=""
              className="absolute inset-y-16 md:-inset-y-12 w-full h-full z-0 scale-125"
            />
          </div>

          {/* Video player with Watch Video button overlay */}
          <motion.div
            className="relative mt-40 md:mt-64 rounded-3xl overflow-hidden max-w-6xl mx-auto backdrop-blur-sm"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            ref={videoSectionRef}
          >
            {/* Show fallback image if video has error */}
            {videoError ? (
              <div className="relative w-full">
                <img
                  src="/images/video-banner.svg"
                  alt="Video unavailable"
                  className="w-full rounded-3xl"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="/images/play-video.svg"
                    alt="Play"
                    className="h-22 w-48 lg:w-80 opacity-50 cursor-not-allowed"
                  />
                </div>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  className="w-full rounded-3xl"
                  src="/videos/forrof.mp4"
                  controls
                  preload="auto" // Preload the entire video
                  muted // Required for autoplay in most browsers
                  playsInline // Better mobile support
                  autoPlay
                  poster="/images/video-banner.svg" // Fallback image until video loads
                >
                  Your browser does not support the video tag.
                </video>

                <div className="absolute inset-0 flex items-center justify-center">
                  {!isVideoPlaying && videoLoaded && (
                    <img
                      onClick={handlePlayClick}
                      src="/images/play-video.svg"
                      alt="Play"
                      className="h-22 w-48 lg:w-80 cursor-pointer"
                    />
                  )}
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* White bottom curve section */}
      <div className="absolute bottom-0 left-0 right-0 h-14 bg-white rounded-t-4xl z-1"></div>
    </div>
  );
};

export default VideoRibbonsSection;
