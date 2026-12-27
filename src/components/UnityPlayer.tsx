"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";
import { StopIcon } from "@heroicons/react/24/solid";
import { assetUrl } from "@/config/asset-manifest";
import CameraButtons from "./CameraButtons";
import { attachUnityCamera, type CameraDriver } from "./unityCamera";

// The Unity WebGL loader attaches `createUnityInstance` to the global scope
// after `WebGL_build.loader.js` executes. We declare it here so TypeScript
// doesn't complain at the call site.
declare global {
  var createUnityInstance: (
    canvas: HTMLCanvasElement,
    config: {
      dataUrl: string;
      frameworkUrl: string;
      codeUrl: string;
      streamingAssetsUrl?: string;
      companyName?: string;
      productName?: string;
      productVersion?: string;
    },
    onProgress?: (progress: number) => void
  ) => Promise<{ Quit?: () => Promise<void> }>;
}

interface UnityPlayerProps {
  /** Absolute URL path to the folder with the WebGL build (no trailing slash). */
  gamePath: string;
  /** Human-readable game name, used for aria labels and the loading indicator. */
  gameName: string;
  /** If true, asset filenames carry the `.unityweb` suffix (gzipped). */
  useUnityWebExtension?: boolean;
  /** Adds mouse, keyboard and on-screen control of the build's camera. */
  cameraControls?: boolean;
  /** If provided, a Stop button is shown next to the fullscreen toggle. */
  onStop?: () => void;
  /**
   * Inline (non-fullscreen) maximums applied to the container. The canvas
   * itself fills its 16:9 container via `aspect-video w-full`, so on a
   * narrow viewport the canvas displays correspondingly small — Unity's
   * drawing buffer stays at 1280×720 (see comment in the `useEffect` that
   * sets `dimensions`) and CSS scales it. There is intentionally NO
   * `minWidth` — at 320px viewport widths the canvas degrades to ~320×180
   * rather than forcing the page to scroll horizontally.
   */
  maxWidth?: number;
  maxHeight?: number;
}

export default function UnityPlayer({
  gamePath,
  gameName,
  useUnityWebExtension = true,
  cameraControls = false,
  onStop,
  maxWidth = 1280,
  maxHeight = 720,
}: UnityPlayerProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<CameraDriver | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [unityReady, setUnityReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dimensions, setDimensions] = useState({
    width: maxWidth,
    height: maxHeight,
  });

  // The Unity build was authored against a fixed reference resolution
  // (1280x720) — its in-game UI Canvas scaler is calibrated for that. If
  // we let the WebGL drawing buffer grow beyond it (e.g. to 2560 on a
  // wide monitor), Unity's own UI layout falls off the visible area —
  // buttons like the trash basket get clipped, because Unity's UI Canvas
  // anchors them to the corners of *its* 1280x720 logical space, not the
  // CSS-stretched canvas. So we pin the drawing buffer at 1280x720 and
  // let CSS scale the displayed canvas up to fit the viewport.
  useEffect(() => {
    setDimensions({ width: 1280, height: 720 });
  }, [isFullscreen]);

  // Declared before the loader effect, so its listeners come before Unity's.
  useEffect(() => {
    if (!cameraControls || !canvasRef.current || !areaRef.current) return;
    const { driver, detach } = attachUnityCamera(
      canvasRef.current,
      areaRef.current
    );
    cameraRef.current = driver;
    return () => {
      cameraRef.current = null;
      detach();
    };
  }, [cameraControls]);

  useEffect(() => {
    if (!canvasRef.current) return;

    let cancelled = false;
    let instance: { Quit?: () => Promise<void> } | null = null;

    const script = document.createElement("script");
    script.src = assetUrl(`${gamePath}/WebGL_build.loader.js`);
    script.async = true;

    const ext = useUnityWebExtension ? ".unityweb" : "";

    // Keep our "loading…" overlay visible for at least a short, perceptible
    // window so the user sees immediate feedback after clicking Play even
    // when the loader script is served from cache/same-origin in milliseconds.
    // Unity's own progress UI takes over the canvas as soon as our overlay
    // steps aside.
    const startedAt = Date.now();
    const MIN_OVERLAY_MS = 600;

    const revealUnityUI = () => {
      if (cancelled) return;
      const elapsed = Date.now() - startedAt;
      const wait = Math.max(0, MIN_OVERLAY_MS - elapsed);
      window.setTimeout(() => {
        if (!cancelled) setUnityReady(true);
      }, wait);
    };

    script.onload = async () => {
      if (cancelled || !canvasRef.current) return;
      revealUnityUI();
      try {
        const created = await createUnityInstance(canvasRef.current, {
          dataUrl: assetUrl(`${gamePath}/WebGL_build.data${ext}`),
          frameworkUrl: assetUrl(`${gamePath}/WebGL_build.framework.js${ext}`),
          codeUrl: assetUrl(`${gamePath}/WebGL_build.wasm${ext}`),
          streamingAssetsUrl: "StreamingAssets",
          companyName: "sci5th",
          productName: gameName,
          productVersion: "1.0",
        });
        // Stopped while still loading: shut this build down right away.
        if (cancelled) created.Quit?.().catch(() => undefined);
        else instance = created;
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load game");
        }
      }
    };

    script.onerror = () => {
      if (!cancelled) {
        setError("Failed to load Unity loader");
      }
    };

    document.body.appendChild(script);

    return () => {
      cancelled = true;
      if (instance?.Quit) {
        // Best-effort shutdown; ignore rejections.
        instance.Quit().catch(() => undefined);
      }
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [gamePath, gameName, useUnityWebExtension]);

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  return (
    <div ref={areaRef} className="flex w-full flex-col items-center">
      <div
        ref={containerRef}
        className={
          isFullscreen
            ? "fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black"
            : "relative aspect-video w-full overflow-hidden rounded-lg border border-line-700 bg-black"
        }
        style={
          isFullscreen
            ? undefined
            : {
                /* Cap by maxWidth so on very wide desktops the player
                   doesn't grow beyond what Unity was authored for, but
                   never wider than the parent column itself. The aspect
                   ratio is enforced by `aspect-video` (16:9). */
                maxWidth: maxWidth,
                maxHeight: maxHeight,
              }
        }
      >
        {!unityReady && !error && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black">
            <p className="font-mono text-xs uppercase tracking-wide text-text-300 md:text-sm">
              loading…
            </p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-ink-900/90 px-4 text-center">
            <p className="text-sm text-feedback-error md:text-base">{error}</p>
          </div>
        )}

        <canvas
          ref={canvasRef}
          id="unity-canvas"
          /* width/height attributes set Unity's drawing-buffer resolution
             (in device pixels). CSS sizing is decoupled:
             - Inline (non-fullscreen): canvas fills its 16:9 container
               (which is already `aspect-video w-full`).
             - Fullscreen: canvas grows to whichever viewport dimension
                is the binding constraint, preserving 16:9. No artificial
                pixel cap — capping the canvas at e.g. 1920px on a wider
                monitor would actually cause Unity to render less of the
                game world (zoomed in) and crop off edge content like
                buttons/icons. Letting the canvas fill the viewport keeps
                the camera's field-of-view correct. The black `flex
                items-center` container provides letterboxing on the
                axis the 16:9 ratio doesn't fill (e.g. left/right on
                21:9 ultrawides). */
          width={dimensions.width}
          height={dimensions.height}
          className={
            isFullscreen
              ? "block aspect-video max-h-full max-w-full"
              : "block h-full w-full"
          }
          style={{ backgroundColor: "#000" }}
        />

        {isFullscreen && (
          <div className="absolute right-4 top-4 flex flex-wrap items-center justify-end gap-1.5">
            {cameraControls && (
              <CameraButtons getDriver={() => cameraRef.current} />
            )}
            <button
              type="button"
              onClick={toggleFullscreen}
              title="Exit full screen"
              aria-label="Exit full screen"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line-700 bg-ink-800 text-text-300 transition-colors hover:border-brand-pink hover:text-text-100 focus-visible:text-text-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <ArrowsPointingInIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {cameraControls && (
        <div className="mt-3">
          <CameraButtons getDriver={() => cameraRef.current} />
        </div>
      )}

      <div className="mt-2 flex w-full items-center justify-between gap-3">
        {onStop ? (
          <button
            type="button"
            onClick={onStop}
            className="inline-flex items-center gap-1.5 rounded-md border border-line-700 bg-ink-800 px-3 py-1.5 text-sm text-text-300 transition-colors hover:border-brand-pink hover:text-text-100 focus-visible:border-brand-pink focus-visible:text-text-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            aria-label={`Stop ${gameName}`}
            title="Stop"
          >
            <StopIcon className="h-4 w-4" aria-hidden="true" />
            <span>Stop</span>
          </button>
        ) : (
          <span aria-hidden="true" />
        )}
        <button
          type="button"
          onClick={toggleFullscreen}
          className="text-text-300 transition-colors hover:text-text-100 focus-visible:text-text-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? (
            <ArrowsPointingInIcon className="h-5 w-5 md:h-6 md:w-6" />
          ) : (
            <ArrowsPointingOutIcon className="h-5 w-5 md:h-6 md:w-6" />
          )}
        </button>
      </div>
    </div>
  );
}
