"use client";

import { GradFlow } from "gradflow";

export default function SkillsBackground() {
    return (
        <div
            aria-hidden="true"
            className="absolute inset-0 z-0 overflow-hidden rounded-2xl"
        >
            <GradFlow preset='andromeda' interactive />

            {/* Dark overlay to preserve text readability */}
            {/* <div className="pointer-events-none absolute inset-0 bg-[#080f1d]/45" /> */}

            {/* Fade the background edges */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080f1d]/50 via-transparent to-[#080f1d]/60" />
        </div>
    );
}
