import React, { useEffect, useRef, useState } from 'react';

/**
 * Silent looping clip. Muted autoplay with playsInline, paused while
 * off-screen, and only the poster image under reduced motion.
 */
export default function LoopVideo({ src, poster, label, width = 1280, height = 720, videoRef, explainer = false }) {
    const own = useRef(null);
    const ref = videoRef || own;
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReduced(mq.matches);
        update();
        mq.addEventListener?.('change', update);
        return () => mq.removeEventListener?.('change', update);
    }, []);

    useEffect(() => {
        const v = ref.current;
        if (!v || reduced) return undefined;
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                const p = v.play();
                if (p && p.catch) p.catch(() => {});
            } else {
                v.pause();
            }
        }, { threshold: 0.25 });
        io.observe(v);
        return () => io.disconnect();
    }, [reduced]);

    return (
        <div className="loop-video" style={{ aspectRatio: `${width} / ${height}` }}>
            {reduced && !explainer ? (
                <img src={poster} alt={label} width={width} height={height} loading="lazy" />
            ) : (
                <video
                    ref={ref}
                    src={src}
                    poster={poster}
                    muted
                    loop={!explainer}
                    controls={explainer}
                    playsInline
                    preload="metadata"
                    aria-label={label}
                    width={width}
                    height={height}
                />
            )}
        </div>
    );
}
