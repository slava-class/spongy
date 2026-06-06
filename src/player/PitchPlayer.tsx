import { Player, type PlayerRef } from "@remotion/player";
import {
  ChevronLeft,
  ChevronRight,
  FileVideo,
  Home,
  Maximize2,
  Pause,
  Play,
  Sprout,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DECK_FPS,
  DECK_HEIGHT,
  DECK_WIDTH,
  deckAspectRatio,
} from "../deck/constants";
import { Deck } from "../deck/Deck";
import {
  findSlideIndexAtFrame,
  getSlideTimings,
  getTotalFrames,
} from "../deck/timeline";
import { pitchSlides } from "../data/slides";

const clampFrame = (frame: number, maxFrame: number): number =>
  Math.max(0, Math.min(frame, maxFrame));

const PITCH_SLIDE_OFFSET_FRAMES = 72;

export const PitchPlayer = () => {
  const playerRef = useRef<PlayerRef>(null);
  const timings = useMemo(() => getSlideTimings(pitchSlides), []);
  const totalFrames = useMemo(() => getTotalFrames(pitchSlides), []);
  const lastFrame = totalFrames - 1;
  const [currentFrame, setCurrentFrame] = useState(PITCH_SLIDE_OFFSET_FRAMES);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeSlideIndex = findSlideIndexAtFrame(timings, currentFrame);
  const activeTiming = timings[activeSlideIndex] ?? timings[0];
  const nextSlide = pitchSlides[activeSlideIndex + 1];
  const slideProgress =
    activeTiming === undefined
      ? 0
      : Math.max(
          0,
          Math.min(
            1,
            (currentFrame - activeTiming.startFrame) /
              activeTiming.durationFrames,
          ),
        );

  const seekToFrame = useCallback(
    (frame: number) => {
      const nextFrame = clampFrame(frame, lastFrame);
      playerRef.current?.seekTo(nextFrame);
      setCurrentFrame(nextFrame);
    },
    [lastFrame],
  );

  const seekToSlide = useCallback(
    (slideIndex: number) => {
      const timing = timings[slideIndex];

      if (timing) {
        seekToFrame(
          Math.min(
            timing.startFrame + PITCH_SLIDE_OFFSET_FRAMES,
            timing.endFrame - 1,
          ),
        );
      }
    },
    [seekToFrame, timings],
  );

  const stepSlide = useCallback(
    (direction: 1 | -1) => {
      seekToSlide(clampFrame(activeSlideIndex + direction, timings.length - 1));
    },
    [activeSlideIndex, seekToSlide, timings.length],
  );

  const togglePlayback = useCallback(() => {
    const player = playerRef.current;

    if (!player) {
      return;
    }

    if (isPlaying) {
      player.pause();
      setIsPlaying(false);
      return;
    }

    player.play();
    setIsPlaying(true);
  }, [isPlaying]);

  const requestFullscreen = useCallback(() => {
    void playerRef.current?.requestFullscreen();
  }, []);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      const player = playerRef.current;

      if (!player) {
        return;
      }

      setCurrentFrame(player.getCurrentFrame());
      setIsPlaying(player.isPlaying());
    }, 120);

    return () => window.clearInterval(timerId);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;

      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return;
      }

      switch (event.key) {
        case "ArrowRight":
        case "PageDown":
        case " ":
          event.preventDefault();
          stepSlide(1);
          break;
        case "ArrowLeft":
        case "PageUp":
          event.preventDefault();
          stepSlide(-1);
          break;
        case "Home":
          event.preventDefault();
          seekToSlide(0);
          break;
        case "End":
          event.preventDefault();
          seekToSlide(timings.length - 1);
          break;
        case "k":
        case "p":
          event.preventDefault();
          togglePlayback();
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [seekToSlide, stepSlide, timings.length, togglePlayback]);

  if (!activeTiming) {
    throw new Error("Pitch player needs at least one slide.");
  }

  return (
    <main className="pitch-shell">
      <section className="stage">
        <Player
          ref={playerRef}
          component={Deck}
          inputProps={{
            slides: pitchSlides,
          }}
          durationInFrames={totalFrames}
          compositionWidth={DECK_WIDTH}
          compositionHeight={DECK_HEIGHT}
          fps={DECK_FPS}
          controls={false}
          autoPlay={false}
          loop={false}
          initialFrame={PITCH_SLIDE_OFFSET_FRAMES}
          style={{
            aspectRatio: deckAspectRatio,
            width: "100%",
            maxHeight: "100%",
          }}
        />
      </section>

      <aside className="presenter-panel" aria-label="Presenter notes">
        <div className="panel-label">
          <Sprout size={18} aria-hidden="true" />
          <span>pitch mode</span>
        </div>
        <h1>{activeTiming.slide.title}</h1>
        <p>{activeTiming.slide.kicker}</p>
        <div className="notes-list">
          {activeTiming.slide.notes.map((note) => (
            <div className="note-row" key={note}>
              {note}
            </div>
          ))}
        </div>
        <div className="next-slide">
          <span>next</span>
          <strong>{nextSlide?.title ?? "render close"}</strong>
        </div>
      </aside>

      <nav className="control-bar" aria-label="Deck controls">
        <button
          className="icon-button"
          type="button"
          onClick={() => seekToSlide(0)}
          aria-label="Go to first slide"
          title="First slide"
        >
          <Home size={22} aria-hidden="true" />
        </button>
        <button
          className="icon-button"
          type="button"
          onClick={() => stepSlide(-1)}
          aria-label="Previous slide"
          title="Previous slide"
        >
          <ChevronLeft size={26} aria-hidden="true" />
        </button>
        <button
          className="play-button"
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause deck" : "Play deck"}
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause size={24} aria-hidden="true" />
          ) : (
            <Play size={24} aria-hidden="true" />
          )}
        </button>
        <button
          className="icon-button"
          type="button"
          onClick={() => stepSlide(1)}
          aria-label="Next slide"
          title="Next slide"
        >
          <ChevronRight size={26} aria-hidden="true" />
        </button>
        <button
          className="icon-button"
          type="button"
          onClick={requestFullscreen}
          aria-label="Fullscreen"
          title="Fullscreen"
        >
          <Maximize2 size={22} aria-hidden="true" />
        </button>
        <div className="frame-meter">
          <FileVideo size={18} aria-hidden="true" />
          <span>
            {activeSlideIndex + 1}/{pitchSlides.length}
          </span>
          <div className="meter-track" aria-hidden="true">
            <div
              className="meter-fill"
              style={{
                width: `${Math.max(2, slideProgress * 100)}%`,
              }}
            />
          </div>
        </div>
      </nav>
    </main>
  );
};
