import React from "react";
import { useEffect, useMemo, useRef, useState} from "react";
import { Stage, Layer, Line, Image as KonvaImage } from "react-konva";
import { Text } from "react-konva/lib/ReactKonvaCore";
import useImage from "use-image";
import Konva from "konva";

const IMG_URL = "/images/hero-image2.png";

// Use NATURAL PIXEL COORDINATES (from the source image)
const HOTSPOTS = [
    {id: "about", points: [[702, 1826], [1057, 1680], [1057, 2089], [702, 2116]]},
    {id: "education", points: [[1358, 1829], [1689, 1748], [1689, 2045], [1354, 2068]]},
    {id: "contact-me", points: [[2370, 1686], [2552, 1759], [2554, 1879], [2370, 1825]]},
    {id: "tools", points: [[1768, 915], [1968, 1051], [1968, 1300], [1768, 1196]]},
    {id: "experience", points: [[1355, 1635], [1689, 1510], [1688, 1642], [1355, 1740]]},
    {id: "project-frontend", points: [[1167, 1159], [1287, 1065], [1287, 1525], [1167, 1577]]},
    {id: "project-backend", points: [[1365, 1005], [1490, 910], [1486, 1440], [1368, 1485]]},

    // add more…
];

const NEON = [
    "rgba(0, 255, 255, 0.75)",   // aqua / cyan glow
    "rgba(255, 0, 255, 0.75)",   // magenta / pink glow
    "rgba(0, 255, 128, 0.75)",   // mint green glow
    "rgba(255, 255, 255, 0.7)",  // white glow (like the cube seats)
    "rgba(255, 255, 0, 0.75)"    // warm yellow glow
];

// Label text per id
const LABELS = {
    "about": "About Me",
    "education": "Education",
    "contact-me": "Contact Me",
    "tools": "Tools",
    "experience": "Experience",
    "project-frontend": "Frontend",
    "project-backend": "Backend",
};

// degrees; positive = clockwise
const ROTATION_MAP = {
    about: -12,                // horizontal
    education: -8,          // slight tilt CCW
    "contact-me": 18,
    tools: 25,               // slight tilt CW
    experience: -18,
    "project-frontend": 0,  // vertical top→bottom
    "project-backend": 0,  // vertical bottom→top
};

// helpers: bounds of a polygon [[x,y],...]
function getBounds(points) {
    const xs = points.map(p => p[0]);
    const ys = points.map(p => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    return {x: minX, y: minY, w: maxX - minX, h: maxY - minY};
}



export default function PortfolioCover() {
    const containerRef = useRef(null);
    const [containerW, setContainerW] = useState(1000);
    const [img] = useImage(IMG_URL);
    const [toast, setToast] = useState("");

    //hotspots line
    const lineRefs = useRef([]);

    const textRefs = useRef([]);
    const flickerTimers = useRef([]);

    const verticalText = (s) => s.split("").join("\n");



    // natural size of the loaded image (source pixels)
    const natural = useMemo(
        () =>
            img
                ? {w: img.naturalWidth || img.width, h: img.naturalHeight || img.height}
                : {w: 1200, h: 1600},
        [img]
    );

    // make stage width follow container
    useEffect(() => {
        const ro = new ResizeObserver(([entry]) => setContainerW(entry.contentRect.width));
        if (containerRef.current) ro.observe(containerRef.current);
        return () => ro.disconnect();
    }, []);

    // single global scale factor; everything inside the Stage uses natural pixels
    const scale = containerW / natural.w;
    const stageW = containerW;
    const stageH = natural.h * scale;

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(""), 1500);
    };

    // If you want pointer coords in NATURAL pixels, divide by scale
    const getNaturalPointer = (stage) => {
        const p = stage.getPointerPosition();
        return p ? {x: Math.round(p.x / scale), y: Math.round(p.y / scale)} : null;
    };

    // Fade/glow in on mount
    /*
    useEffect(() => {
        lineRefs.current.forEach((node, i) => {
            if (!node) return;
            // start dark
            node.opacity(0);
            node.shadowBlur(0);

            new Konva.Tween({
                node,
                duration: 1.4 + i * 0.2,     // small stagger
                opacity: 0.9,                // light up
                shadowBlur: 22,              // glow grows
                easing: Konva.Easings.EaseInOut,
            }).play();
        });
    }, []);
     */

    // fade on, then flicker
    useEffect(() => {
        // clear any previous intervals
        flickerTimers.current.forEach(id => clearInterval(id));
        flickerTimers.current = [];

        HOTSPOTS.forEach((h, i) => {
            const line = lineRefs.current[i];
            const label = textRefs.current[i];
            if (!line || !label) return;

            // start dark
            line.opacity(0);
            line.shadowBlur(0);
            label.opacity(0);

            // fade/glow in
            const d = 1.2 + i * 0.2; // stagger
            new Konva.Tween({
                node: line,
                duration: d,
                opacity: 0.7,          // softer target
                shadowBlur: 12,        // smaller halo
                easing: Konva.Easings.EaseInOut,
            }).play();

            new Konva.Tween({
                node: label,
                duration: d,
                opacity: 0.9,
                easing: Konva.Easings.EaseInOut,
            }).play();

            // start subtle flicker after fade
            const timer = window.setInterval(() => {
                const lineTween = new Konva.Tween({
                    node: line,
                    duration: 0.9,
                    opacity: 0.62 + Math.random() * 0.12, // 0.62–0.74
                    shadowBlur: 10 + Math.random() * 4,   // 10–14
                    easing: Konva.Easings.SineEaseInOut,
                });
                const textTween = new Konva.Tween({
                    node: label,
                    duration: 0.9,
                    opacity: 0.85 + Math.random() * 0.1,  // small fluctuation
                    easing: Konva.Easings.SineEaseInOut,
                });
                lineTween.play();
                textTween.play();
            }, 2000 + i * 300); // staggered rhythm

            flickerTimers.current[i] = timer;
        });

        return () => {
            flickerTimers.current.forEach(id => clearInterval(id));
            flickerTimers.current = [];
        };
    }, [containerW]); // run once after mount (container measured)

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-black text-white">
            {toast && (
                <div className="absolute bottom-8 bg-gray-900 px-4 py-2 rounded shadow">
                    {toast}
                </div>
            )}

            <div ref={containerRef} className="w-full max-w-3xl">
                <Stage
                    width={stageW}
                    height={stageH}
                    scaleX={scale}
                    scaleY={scale}   // <- the trick: zoom the whole stage
                    onClick={(e) => {
                        const stage = e.target.getStage();
                        if (e.target === stage) {
                            const np = getNaturalPointer(stage);
                            if (np) showToast(`Clicked bg at x:${np.x}, y:${np.y}`);
                        }
                    }}
                >
                    <Layer listening={false}>
                        {img && (
                            <KonvaImage
                                image={img}
                                // draw in NATURAL size; Stage scale takes care of responsiveness
                                width={natural.w}
                                height={natural.h}
                            />
                        )}
                    </Layer>

                    <Layer>
                        {HOTSPOTS.map((h, i) => {
                            const color = NEON[i % NEON.length];
                            const bounds = getBounds(h.points);
                            const fontSize = Math.max(16, Math.min(36, bounds.h * 10)); // responsive-ish

                            // vertical labels only for frontend/backend
                            const label = LABELS[h.id] ?? h.id;
                            const isVertical = h.id === "project-frontend" || h.id === "project-backend";

                            const inv = 1 / scale; // cancel stage scale
                            // if vertical, compute stacked text
                            const lineHeight = 1.0;
                            const lines = isVertical ? label.length : 1;
                            const textHeight = fontSize * lines * lineHeight;
                            const centeredY = isVertical
                                ? bounds.y + (bounds.h - textHeight) / 2
                                : bounds.y + bounds.h / 2 - fontSize / 2;

                            return (
                                <React.Fragment key={`${h.id}-${i}`}>
                                    <Line
                                        ref={(node) => {
                                            lineRefs.current[i] = node;
                                        }}
                                        points={h.points.flat()}
                                        closed
                                        fill={color}
                                        stroke="white"
                                        strokeWidth={1}
                                        shadowEnabled
                                        shadowColor={color}
                                        shadowOpacity={0.6}   // subdued
                                        opacity={0}           // start dark (animated in)
                                        shadowBlur={0}
                                        onClick={(e) => {
                                            const np = getNaturalPointer(e.target.getStage());
                                            if (np) showToast(`Section: ${h.id}  x:${np.x}  y:${np.y}`);
                                        }}
                                    />
                                    <Text
                                        ref={(node) => {
                                            textRefs.current[i] = node;
                                        }}
                                        text={
                                            isVertical
                                                ? label.split("").join("\n")  // stack letters for frontend/backend
                                                : label                        // normal text for others
                                        }
                                        x={bounds.x + bounds.w / 2}
                                        y={bounds.y + bounds.h / 2}
                                        width={bounds.w}
                                        height={bounds.h}
                                        align="center"
                                        verticalAlign="middle"
                                        fontSize={fontSize * scale}
                                        scaleX={inv}
                                        scaleY={inv}
                                        fontStyle="bold"
                                        fill="#111"
                                        opacity={0}
                                        rotation={ROTATION_MAP[h.id] ?? 0}       // 👈 apply rotation
                                        offsetX={bounds.w / 2}                   // 👈 pivot from center
                                        offsetY={bounds.h / 2}
                                    />
                                </React.Fragment>
                            );
                        })}
                    </Layer>

                </Stage>
            </div>
        </div>
    );
}
