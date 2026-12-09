import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

export interface CrowdCanvasProps {
  src?: string;
  rows?: number;
  cols?: number;
  className?: string;
}

export interface Skiper39Props {
  onNavigateToLogin?: () => void;
  onExploreFeatures?: () => void;
}

interface PeepInstance {
  image: HTMLImageElement;
  rect: [number, number, number, number];
  width: number;
  height: number;
  x: number;
  y: number;
  anchorY: number;
  scaleX: 1 | -1;
  walk: gsap.core.Timeline | null;
}

const DEFAULT_SPRITE_SRC = '/images/peeps/all-peeps.png';
const DEFAULT_ROWS = 15;
const DEFAULT_COLS = 7;

function removeRandomFromArray<T>(array: T[]): T {
  const index = Math.floor(Math.random() * array.length);
  return array.splice(index, 1)[0];
}

export const CrowdCanvas: React.FC<CrowdCanvasProps> = ({
  src = DEFAULT_SPRITE_SRC,
  rows = DEFAULT_ROWS,
  cols = DEFAULT_COLS,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isDisposed = false;
    let isTickerActive = false;
    let isInViewport = true;
    let isDocumentVisible =
      typeof document !== 'undefined'
        ? document.visibilityState !== 'hidden'
        : true;
    let resizeRafId: number | null = null;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const stage = {
      width: 0,
      height: 0,
    };

    const allPeeps: PeepInstance[] = [];
    let availablePeeps: PeepInstance[] = [];
    let activeCrowd: PeepInstance[] = [];

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    let prefersReducedMotion = reducedMotionQuery.matches;

    const getRenderMetrics = (peepWidth: number, peepHeight: number) => {
      // Scale characters prominently along the lower zone while keeping the centered heading & CTAs completely unobstructed
      const targetHeight = Math.min(365, Math.max(220, stage.height * 0.5));
      const scale = Math.min(1.13, Math.max(0.68, targetHeight / peepHeight));
      const drawWidth = peepWidth * scale;
      const drawHeight = peepHeight * scale;
      const bobAmplitude = Math.max(5, Math.min(11, drawHeight * 0.032));
      return { scale, drawWidth, drawHeight, bobAmplitude };
    };

    const renderFrame = () => {
      if (isDisposed || stage.width <= 0 || stage.height <= 0) return;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (let i = 0; i < activeCrowd.length; i += 1) {
        const peep = activeCrowd[i];
        const { drawWidth, drawHeight } = getRenderMetrics(
          peep.width,
          peep.height
        );

        ctx.save();
        ctx.translate(peep.x, peep.y);
        ctx.scale(peep.scaleX, 1);
        ctx.drawImage(
          peep.image,
          peep.rect[0],
          peep.rect[1],
          peep.rect[2],
          peep.rect[3],
          peep.scaleX === -1 ? -drawWidth : 0,
          0,
          drawWidth,
          drawHeight
        );
        ctx.restore();
      }

      ctx.restore();
    };

    const syncPlaybackState = () => {
      const shouldAnimate =
        !isDisposed &&
        !prefersReducedMotion &&
        isInViewport &&
        isDocumentVisible &&
        allPeeps.length > 0;

      if (shouldAnimate) {
        if (!isTickerActive) {
          gsap.ticker.add(renderFrame);
          isTickerActive = true;
        }
        for (let i = 0; i < activeCrowd.length; i += 1) {
          activeCrowd[i].walk?.resume();
        }
      } else {
        if (isTickerActive) {
          gsap.ticker.remove(renderFrame);
          isTickerActive = false;
        }
        for (let i = 0; i < activeCrowd.length; i += 1) {
          activeCrowd[i].walk?.pause();
        }
        renderFrame();
      }
    };

    const pickBalancedDirection = (forcedDirection?: 1 | -1): 1 | -1 => {
      if (forcedDirection) return forcedDirection;

      let rightwardCount = 0;
      let leftwardCount = 0;
      for (let i = 0; i < activeCrowd.length; i += 1) {
        if (activeCrowd[i].scaleX === 1) {
          rightwardCount += 1;
        } else {
          leftwardCount += 1;
        }
      }

      // Gently bias toward balanced bidirectional flow while keeping entry organic
      const diff = rightwardCount - leftwardCount;
      if (diff >= 3) return -1;
      if (diff <= -3) return 1;
      return Math.random() > 0.5 ? 1 : -1;
    };

    const resetPeep = (
      peep: PeepInstance,
      forcedDirection?: 1 | -1
    ) => {
      const { drawWidth, drawHeight, bobAmplitude } = getRenderMetrics(
        peep.width,
        peep.height
      );

      const direction = pickBalancedDirection(forcedDirection);
      const depthSpan = Math.max(24, Math.min(62, stage.height * 0.13));
      const depthOffset = gsap.utils.random(0, depthSpan);

      // Anchor waist below bottom edge even at the highest point of vertical bobbing
      const baseTopY =
        stage.height - drawHeight + bobAmplitude + 3 + depthOffset * 0.36;

      let startX: number;
      let endX: number;

      if (direction === 1) {
        // Direction B: Enter completely off the LEFT edge, exit completely past the RIGHT edge
        startX = -drawWidth - gsap.utils.random(24, 110);
        endX = stage.width + gsap.utils.random(24, 110);
        peep.scaleX = 1;
      } else {
        // Direction A: Enter completely off the RIGHT edge, exit completely past the LEFT edge
        // Note: with ctx.scale(-1, 1) and drawX = -drawWidth, visual span is [peep.x, peep.x + drawWidth]
        startX = stage.width + gsap.utils.random(24, 110);
        endX = -drawWidth - gsap.utils.random(24, 110);
        peep.scaleX = -1;
      }

      peep.x = startX;
      peep.y = baseTopY;
      peep.anchorY = baseTopY + depthOffset;

      return {
        startX,
        startY: baseTopY,
        endX,
        bobAmplitude,
      };
    };

    const normalWalk = (
      peep: PeepInstance,
      props: { startX: number; startY: number; endX: number; bobAmplitude: number }
    ) => {
      // Calm walking speed (~50% slower than typical demo speed), consistent across screen widths
      const travelDistance = Math.abs(props.endX - props.startX);
      const pixelsPerSecond = gsap.utils.random(44, 82);
      const xDuration = Math.max(11, travelDistance / pixelsPerSecond);
      const yDuration = gsap.utils.random(0.34, 0.48);

      const tl = gsap.timeline();

      tl.to(
        peep,
        {
          duration: xDuration,
          x: props.endX,
          ease: 'none',
        },
        0
      );

      tl.to(
        peep,
        {
          duration: yDuration,
          repeat: Math.ceil(xDuration / yDuration),
          yoyo: true,
          y: props.startY - props.bobAmplitude,
          ease: 'sine.inOut',
        },
        0
      );

      return tl;
    };

    const killAllWalks = () => {
      for (let i = 0; i < allPeeps.length; i += 1) {
        const peep = allPeeps[i];
        if (peep.walk) {
          peep.walk.kill();
          peep.walk = null;
        }
      }
      activeCrowd = [];
      availablePeeps = [...allPeeps];
    };

    const addPeepToCrowd = (forcedDirection?: 1 | -1): PeepInstance | null => {
      if (availablePeeps.length === 0 || isDisposed) return null;

      const peep = removeRandomFromArray(availablePeeps);
      const props = resetPeep(peep, forcedDirection);
      const walk = normalWalk(peep, props);

      walk.eventCallback('onComplete', () => {
        if (isDisposed) return;
        const idx = activeCrowd.indexOf(peep);
        if (idx !== -1) {
          activeCrowd.splice(idx, 1);
        }
        peep.walk = null;
        availablePeeps.push(peep);
        // Recycle cleanly from an edge with balanced bidirectional assignment
        addPeepToCrowd();
      });

      peep.walk = walk;
      activeCrowd.push(peep);
      activeCrowd.sort((a, b) => a.anchorY - b.anchorY);

      return peep;
    };

    const populateCrowd = () => {
      if (isDisposed || allPeeps.length === 0 || stage.width <= 0) return;

      killAllWalks();

      // Natural density tuned for larger character scale without overcrowding
      const targetCount = Math.min(
        allPeeps.length,
        Math.max(12, Math.round(stage.width / 36))
      );

      for (let i = 0; i < targetCount; i += 1) {
        const initialDirection: 1 | -1 = i % 2 === 0 ? 1 : -1;
        const peep = addPeepToCrowd(initialDirection);
        if (peep?.walk) {
          // Spread initial characters organically across the full width so there are no gaps or clumps
          const jitteredProgress = Math.min(
            0.97,
            Math.max(0.02, (i + Math.random() * 0.85) / targetCount)
          );
          peep.walk.progress(jitteredProgress);
        }
      }

      syncPlaybackState();
    };

    const updateCanvasSize = (forceRepopulate = false) => {
      if (isDisposed) return;

      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(0, Math.round(rect.width));
      const nextHeight = Math.max(0, Math.round(rect.height));

      if (nextWidth === 0 || nextHeight === 0) return;

      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const widthDelta = Math.abs(nextWidth - stage.width);
      const heightDelta = Math.abs(nextHeight - stage.height);
      const dprChanged = nextDpr !== dpr;

      if (!forceRepopulate && widthDelta < 4 && heightDelta < 4 && !dprChanged) {
        return;
      }

      stage.width = nextWidth;
      stage.height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.floor(stage.width * dpr);
      canvas.height = Math.floor(stage.height * dpr);

      if (allPeeps.length > 0) {
        populateCrowd();
      }
    };

    const scheduleResize = () => {
      if (resizeRafId !== null) {
        window.cancelAnimationFrame(resizeRafId);
      }
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = null;
        updateCanvasSize(false);
      });
    };

    const img = new Image();
    img.decoding = 'async';

    img.onload = () => {
      if (isDisposed) return;

      const safeRows = Math.max(1, Math.floor(rows));
      const safeCols = Math.max(1, Math.floor(cols));
      const horizontalCount =
        img.naturalWidth >= img.naturalHeight
          ? Math.max(safeRows, safeCols)
          : Math.min(safeRows, safeCols);
      const verticalCount =
        img.naturalWidth >= img.naturalHeight
          ? Math.min(safeRows, safeCols)
          : Math.max(safeRows, safeCols);

      const total = horizontalCount * verticalCount;
      const rectWidth = img.naturalWidth / horizontalCount;
      const rectHeight = img.naturalHeight / verticalCount;

      allPeeps.length = 0;
      for (let i = 0; i < total; i += 1) {
        const offsetX = (i % horizontalCount) * rectWidth;
        const offsetY = Math.floor(i / horizontalCount) * rectHeight;
        allPeeps.push({
          image: img,
          rect: [offsetX, offsetY, rectWidth, rectHeight],
          width: rectWidth,
          height: rectHeight,
          x: 0,
          y: 0,
          anchorY: 0,
          scaleX: 1,
          walk: null,
        });
      }

      updateCanvasSize(true);
    };

    img.onerror = () => {
      if (isDisposed) return;
      killAllWalks();
      renderFrame();
    };

    img.src = src;

    const resizeObserver = new ResizeObserver(scheduleResize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInViewport = entry.isIntersecting;
        syncPlaybackState();
      },
      { rootMargin: '120px 0px' }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isDocumentVisible = document.visibilityState !== 'hidden';
      syncPlaybackState();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      syncPlaybackState();
    };
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    return () => {
      isDisposed = true;
      img.onload = null;
      img.onerror = null;

      if (resizeRafId !== null) {
        window.cancelAnimationFrame(resizeRafId);
        resizeRafId = null;
      }

      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener(
        'change',
        handleReducedMotionChange
      );

      if (isTickerActive) {
        gsap.ticker.remove(renderFrame);
        isTickerActive = false;
      }

      killAllWalks();
    };
  }, [src, rows, cols]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="mavly-crowd-canvas pointer-events-none block h-full w-full select-none"
      />
    </div>
  );
};

export const Skiper39: React.FC<Skiper39Props> = ({
  onNavigateToLogin,
  onExploreFeatures,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="relative flex min-h-[480px] w-full flex-col overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-background)] sm:min-h-[620px] lg:min-h-[750px]"
    >
      {/* Unified Animated Crowd Canvas Background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bottom-6 z-0 border-b border-[var(--color-divider)] sm:bottom-8 lg:bottom-10">
        <CrowdCanvas
          src={DEFAULT_SPRITE_SRC}
          rows={DEFAULT_ROWS}
          cols={DEFAULT_COLS}
        />
      </div>

      {/* Subtle top veil guaranteeing crisp legibility behind heading & CTAs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[280px] sm:h-[340px]"
        style={{
          background:
            'linear-gradient(to bottom, var(--color-background) 0%, var(--color-background) 38%, transparent 100%)',
        }}
      />

      {/* Centered Hero Heading & Existing CTA Buttons */}
      <div className="relative z-20 mx-auto w-full max-w-[840px] px-4 pt-16 pb-10 text-center sm:px-10 sm:pt-24 sm:pb-12 lg:pt-28">
        <motion.h2
          id="final-cta-heading"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: easeMinimal }}
          className="mx-auto max-w-[18ch] text-[clamp(1.85rem,4.8vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.032em] text-[var(--color-text-primary)]"
        >
          Build What People Actually Want.
        </motion.h2>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.48, delay: 0.12, ease: easeMinimal }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MavlyButton
            variant="primary"
            size="lg"
            onClick={onNavigateToLogin}
          >
            <span>Start Building</span>
            <ArrowRight className="h-4 w-4" />
          </MavlyButton>

          <MavlyButton
            variant="secondary"
            size="lg"
            onClick={onExploreFeatures}
          >
            <span>Explore Features</span>
          </MavlyButton>
        </motion.div>
      </div>
    </section>
  );
};
