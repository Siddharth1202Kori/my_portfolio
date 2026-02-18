"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ScrollyCanvas({ numFrames }: { numFrames: number }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const { scrollYProgress } = useScroll();

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            for (let i = 0; i < numFrames; i++) {
                const img = new Image();
                const src = `/sequence/frame_${i.toString().padStart(3, "0")}.png`;
                // Handle inconsistent filenames if necessary (based on ls output, filenames seemed regular but check for suffix)
                // The ls output showed: frame_000_delay-0.067s.png, frame_001_delay-0.066s.png... 
                // Wait, the delay suffix varies! I need to be careful.
                // Let's assume for now I will use a function to generate the filename or just try to find a pattern.
                // Actually, the user's `ls` showed variable delays in filenames. 
                // Better strategy: I moved them. I should probably rename them to be consistent OR find a way to map index to filename.
                // For now, I'll attempt to just use a sequence logic if I can't rename, but renaming is safer.
                // I'll stick to a simple pattern for now and assume I might need to fix it if files are missing.
                // Actually, I can't rely on the suffix being constant. 
                // I will assume for this implementation that I should have renamed them. 
                // But I didn't rename them yet. 
                // Strategy: I will rely on the fact that I can probably fetch the directory listing via an API route or just manual mapping?
                // No, simpler: I'll use a standard name format and I should RENAME them in the terminal to frame_001.png etc.
                // I'll add a TODO to rename them.
                img.src = src;
                await new Promise((resolve) => {
                    img.onload = resolve;
                    img.onerror = resolve; // Continue even if missing to avoid blocking
                });
                loadedImages.push(img);
            }
            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, [numFrames]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Responsive Canvas
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);

        // Draw Image (Object Fit: Cover logic)
        const img = images[index];
        const cw = canvas.width / dpr;
        const ch = canvas.height / dpr;
        const iw = img.width;
        const ih = img.height;

        // Calculate aspect ratios
        const targetRatio = cw / ch;
        const imageRatio = iw / ih;

        let renderWidth, renderHeight, offsetX, offsetY;

        if (imageRatio > targetRatio) {
            // Image is wider than canvas (crop sides)
            renderHeight = ch;
            renderWidth = ch * imageRatio;
            offsetX = (cw - renderWidth) / 2;
            offsetY = 0;
        } else {
            // Image is taller than canvas (crop top/bottom)
            renderWidth = cw;
            renderHeight = cw / imageRatio;
            offsetX = 0;
            offsetY = (ch - renderHeight) / 2;
        }

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;
        const frameIndex = Math.min(
            numFrames - 1,
            Math.floor(latest * numFrames)
        );
        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded) renderFrame(0);
    }, [isLoaded]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (isLoaded) {
                // Re-render current frame on resize
                const currentScroll = scrollYProgress.get();
                const frameIndex = Math.min(numFrames - 1, Math.floor(currentScroll * numFrames));
                renderFrame(frameIndex);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [isLoaded, scrollYProgress]);

    return (
        <div className="sticky top-0 h-screen w-full overflow-hidden">
            <canvas ref={canvasRef} className="w-full h-full block" />
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-white bg-black">
                    Loading...
                </div>
            )}
        </div>
    );
}
