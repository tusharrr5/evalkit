import { useEffect, useRef } from "react";

// A decorative, resolution-independent wireframe. Never encodes benchmark data.
export function Terrain() {
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const el = canvas.current;
		if (!el) return;
		const ctx = el.getContext("2d");
		if (!ctx) return;
		function render(c: CanvasRenderingContext2D) {
			const w = c.canvas.clientWidth,
				h = c.canvas.clientHeight;
			if (!w || !h) return;
			const d = Math.min(devicePixelRatio, 2);
			c.canvas.width = w * d;
			c.canvas.height = h * d;
			c.scale((w * d) / 640, (h * d) / 260);
			c.globalCompositeOperation = "lighter";
			const bump = (x: number, y: number) => Math.exp(-x * x - y * y);
			function project(i: number, j: number) {
				const z = j / 86,
					x = 120 + i * 5.3 - z * 126,
					y = 98 + z * 214;
				const height =
					132 * bump((x - 500 + z * 33) / 93, (z - 0.32) / 0.29) +
					100 * bump((x - 663) / 93, (z - 0.76) / 0.38) +
					73 * bump((x - 357) / 88, (z - 0.78) / 0.28) +
					48 * bump((x - 289) / 100, (z - 0.2) / 0.25);
				return [x, y - height + Math.sin(x / 46 + z * 6) * 12] as const;
			}
			for (let j = 0; j < 86; j++) {
				for (let i = 0; i < 132; i++) {
					const [x, y] = project(i, j),
						[nx, ny] = project(i + 1, j),
						[px, py] = project(i, j + 1);
					const power =
						(0.34 + 0.68 * bump((x - 480) / 175, (y - 115) / 94)) *
						(0.56 + 0.42 * Math.cos(j * 0.128 - 3.3) ** 2);
					c.strokeStyle = `rgba(255,76,12,${power * 0.76})`;
					c.lineWidth = 0.77;
					c.beginPath();
					c.moveTo(x, y);
					c.lineTo(nx, ny);
					c.stroke();
					c.strokeStyle = `rgba(255,95,16,${power * 0.32})`;
					c.beginPath();
					c.moveTo(x, y);
					c.lineTo(px, py);
					c.stroke();
					c.fillStyle = `rgba(255,122,47,${power})`;
					c.fillRect(x - 0.71, y - 0.71, 1.42, 1.42);
				}
			}
		}
		const observer = new ResizeObserver(() => render(ctx));
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return <canvas className="terrain" ref={canvas} />;
}
