// src/pages/Games.tsx
import { Link } from "react-router-dom";
import { Gamepad2, ExternalLink } from "lucide-react";

type Game = {
    slug: string;
    title: string;
    blurb: string;
    route?: string;      // internal route (preferred)
    external?: string;   // external demo link (optional)
    status?: "Playable" | "WIP";
    tech?: string[];
    thumb?: string;      // optional image path
};

const GAMES: Game[] = [
    {
        slug: "paper-fold-war",
        title: "Paper Fold War",
        blurb: "Fold-and-scratch circle battle—hidden positions, mirrored hits.",
        route: "/games/paper-fold-war",
        status: "Playable",
        tech: ["React", "Canvas", "TypeScript"],
    },

    {
        slug: "paper-fold-war-online",
        title: "Paper Fold War (Online)",
        blurb: "Create a room and share the link. Play across devices.",
        route: "/games/paper-fold-war/online",
        status: "Playable",
        tech: ["React", "Supabase Realtime"],
    },
    // Add more games here
    {
        slug: "dots-and-boxes",
        title: "Dots & Boxes",
        blurb: "Classic grid capture—draw edges, complete boxes, outsmart the opponent.",
        status: "WIP",
        tech: ["React", "SVG"],
    },
    {
        slug: "snake",
        title: "Snake",
        blurb: "Arcade snake with smooth controls and wrap-around mode.",
        status: "WIP",
        tech: ["React", "Canvas"],
    },
];

export default function Games() {
    return (
        <div className="bg-black min-h-screen text-white">
            <section className="max-w-6xl mx-auto px-4 py-14">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold">Games</h1>
                    <p className="text-slate-300 mt-2">
                        Small interactive experiments and mini-games I built. Click a card to play.
                    </p>
                </header>

                {/* Grid */}
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {GAMES.map((g) => {
                        const Wrapper: any = g.route ? Link : "a";
                        const wrapperProps = g.route
                            ? { to: g.route }
                            : g.external
                                ? { href: g.external, target: "_blank", rel: "noopener noreferrer" }
                                : { href: "#", onClick: (e: any) => e.preventDefault() };

                        return (
                            <li key={g.slug}>
                                <Wrapper
                                    {...wrapperProps}
                                    className="group block rounded-lg border border-white/10 bg-slate-900/40 hover:bg-slate-900/60 transition overflow-hidden"
                                >
                                    {/* Thumbnail / placeholder */}
                                    <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                                        {g.thumb ? (
                                            <img
                                                src={g.thumb}
                                                alt={g.title}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <Gamepad2 className="w-10 h-10 text-white/50 group-hover:text-white/80 transition" />
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="p-4">
                                        <div className="flex items-start justify-between gap-3">
                                            <h3 className="text-lg font-semibold">{g.title}</h3>
                                            {g.external ? (
                                                <ExternalLink className="w-4 h-4 text-white/50 group-hover:text-white/80" />
                                            ) : null}
                                        </div>
                                        <p className="text-sm text-slate-300 mt-1">{g.blurb}</p>

                                        {/* Meta */}
                                        <div className="mt-3 flex flex-wrap items-center gap-2">
                                            {g.status && (
                                                <span
                                                    className={`text-[11px] px-2 py-0.5 rounded ${
                                                        g.status === "Playable"
                                                            ? "bg-emerald-500/20 text-emerald-300"
                                                            : "bg-amber-500/20 text-amber-300"
                                                    }`}
                                                >
                          {g.status}
                        </span>
                                            )}
                                            {g.tech?.map((t) => (
                                                <span
                                                    key={t}
                                                    className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-slate-300"
                                                >
                          {t}
                        </span>
                                            ))}
                                        </div>
                                    </div>
                                </Wrapper>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}
