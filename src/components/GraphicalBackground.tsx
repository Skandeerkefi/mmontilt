import { useEffect, useRef } from "react";

export function GraphicalBackground() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const resizeCanvas = () => {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		};
		resizeCanvas();
		window.addEventListener("resize", resizeCanvas);

		interface Particle {
			x: number;
			y: number;
			size: number;
			speedX: number;
			speedY: number;
			color: string;
			alpha: number;
		}

		// === New color scheme ===
		const palette = {
			primary: "#ff2b10", // red-orange energy
			accent: "#f9b91f", // gold
			light: "#fefde0", // soft background glow
			link: "#087ee9", // blue sparkle
			dark: "#000101", // deep black
		};

		const particles: Particle[] = [];
		const particleCount = 70;
		const colors = [
			`rgba(255, 43, 16,`, // red
			`rgba(249, 185, 31,`, // gold
			`rgba(8, 126, 233,`, // blue
			`rgba(254, 253, 224,`, // soft white
		];

		for (let i = 0; i < particleCount; i++) {
			const color = colors[Math.floor(Math.random() * colors.length)];
			particles.push({
				x: Math.random() * canvas.width,
				y: Math.random() * canvas.height,
				size: Math.random() * 2.5 + 1,
				speedX: (Math.random() - 0.5) * 0.4,
				speedY: (Math.random() - 0.5) * 0.4,
				color,
				alpha: Math.random() * 0.3 + 0.1,
			});
		}

		interface FloatingBlob {
			x: number;
			y: number;
			size: number;
			speedX: number;
			speedY: number;
			rotation: number;
			rotationSpeed: number;
			layer: number;
			opacity: number;
			color: string;
		}

		const blobs: FloatingBlob[] = [];
		const blobCount = 25;

		for (let i = 0; i < blobCount; i++) {
			const layer = Math.floor(Math.random() * 3);
			const baseSize = [60, 100, 160][layer];
			const colorChoices = [
				palette.primary,
				palette.accent,
				palette.link,
				palette.light,
			];
			const color =
				colorChoices[Math.floor(Math.random() * colorChoices.length)];

			blobs.push({
				x: Math.random() * canvas.width,
				y: Math.random() * canvas.height,
				size: baseSize + Math.random() * 50,
				speedX: (Math.random() - 0.5) * (0.2 + layer * 0.05),
				speedY: (Math.random() - 0.5) * (0.2 + layer * 0.05),
				rotation: Math.random() * Math.PI * 2,
				rotationSpeed: (Math.random() - 0.5) * 0.001,
				layer,
				opacity: 0.25 + layer * 0.2,
				color,
			});
		}

		let time = 0;
		let animationFrameId: number;

		const render = () => {
			time += 0.01;

			// Background fade
			ctx.fillStyle = "rgba(0, 1, 1, 0.3)";
			ctx.fillRect(0, 0, canvas.width, canvas.height);

			// Glowing particles
			particles.forEach((p) => {
				p.x += p.speedX;
				p.y += p.speedY;

				if (p.x > canvas.width) p.x = 0;
				if (p.x < 0) p.x = canvas.width;
				if (p.y > canvas.height) p.y = 0;
				if (p.y < 0) p.y = canvas.height;

				const gradient = ctx.createRadialGradient(
					p.x,
					p.y,
					0,
					p.x,
					p.y,
					p.size * 4
				);
				gradient.addColorStop(0, `${p.color}${p.alpha + 0.2})`);
				gradient.addColorStop(1, `${p.color}0)`);

				ctx.beginPath();
				ctx.fillStyle = gradient;
				ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
				ctx.fill();
			});

			// Floating glowing blobs
			blobs.forEach((b, idx) => {
				const layerSpeed = 0.5 + b.layer * 0.2;
				b.x += b.speedX * layerSpeed + Math.sin(time + idx) * 0.4;
				b.y += b.speedY * layerSpeed + Math.cos(time + idx) * 0.4;
				b.rotation += b.rotationSpeed;

				if (b.x > canvas.width) b.x = -b.size;
				if (b.x < -b.size) b.x = canvas.width;
				if (b.y > canvas.height) b.y = -b.size;
				if (b.y < -b.size) b.y = canvas.height;

				ctx.save();
				ctx.translate(b.x, b.y);
				ctx.rotate(b.rotation);

				const gradient = ctx.createRadialGradient(
					0,
					0,
					b.size * 0.1,
					0,
					0,
					b.size
				);
				gradient.addColorStop(0, `${b.color}55`);
				gradient.addColorStop(1, `${b.color}00`);

				ctx.globalAlpha = b.opacity;
				ctx.fillStyle = gradient;
				ctx.beginPath();
				ctx.arc(0, 0, b.size, 0, Math.PI * 2);
				ctx.fill();

				ctx.restore();
			});

			animationFrameId = requestAnimationFrame(render);
		};

		render();

		return () => {
			window.removeEventListener("resize", resizeCanvas);
			cancelAnimationFrame(animationFrameId);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			className='fixed top-0 left-0 w-full h-full pointer-events-none -z-10'
		/>
	);
}

export default GraphicalBackground;
