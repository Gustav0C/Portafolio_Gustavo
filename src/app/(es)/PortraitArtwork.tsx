"use client";

import type { MouseEvent, ReactNode } from "react";
import styles from "./page.module.css";

function trackMouse({ currentTarget, clientX, clientY }: MouseEvent<HTMLDivElement>) {
	const { left, top, width, height } = currentTarget.getBoundingClientRect();
	if (!width || !height) return;
	currentTarget.style.setProperty("--portrait-x", String(2 * (clientX - left) / width - 1));
	currentTarget.style.setProperty("--portrait-y", String(2 * (clientY - top) / height - 1));
}

function reset({ currentTarget }: MouseEvent<HTMLDivElement>) {
	currentTarget.style.removeProperty("--portrait-x");
	currentTarget.style.removeProperty("--portrait-y");
}

export default function PortraitArtwork({ children }: { children: ReactNode }) {
	return (
		<div className={styles.artwork} onMouseMove={trackMouse} onMouseLeave={reset}>
			{children}
		</div>
	);
}
