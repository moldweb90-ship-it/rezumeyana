import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function DottedSurface({ className = '' }) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const SEPARATION = 150;
    const AMOUNTX = 40;
    const AMOUNTY = 60;

    // Scene setup with dark theme colors
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0a0a, 2000, 10000); // Dark background color

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      1,
      10000,
    );
    camera.position.set(0, 355, 1220);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x0a0a0a, 0); // Transparent with dark background

    containerRef.current.appendChild(renderer.domElement);

    // Create particles
    const positions = [];
    const colors = [];

    // Create geometry for all particles
    const geometry = new THREE.BufferGeometry();

    for (let ix = 0; ix < AMOUNTX; ix++) {
      for (let iy = 0; iy < AMOUNTY; iy++) {
        const x = ix * SEPARATION - (AMOUNTX * SEPARATION) / 2;
        const y = 0; // Will be animated
        const z = iy * SEPARATION - (AMOUNTY * SEPARATION) / 2;

        positions.push(x, y, z);
        
        // Amber/gold colors for dark theme (RGB values for amber-500)
        // Using amber tones: rgb(245, 158, 11) - amber-500
        const amberR = 245;
        const amberG = 158;
        const amberB = 11;
        
        // Vary color slightly for depth (subtle variation)
        const variation = (Math.random() - 0.5) * 0.2;
        colors.push(
          Math.min(1, Math.max(0, amberR / 255 + variation)),
          Math.min(1, Math.max(0, amberG / 255 + variation)),
          Math.min(1, Math.max(0, amberB / 255 + variation))
        );
      }
    }

    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(positions, 3),
    );
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    // Create material with amber colors
    const material = new THREE.PointsMaterial({
      size: 5,
      vertexColors: true,
      transparent: true,
      opacity: 0.3, // Subtle opacity to match design
      sizeAttenuation: true,
    });

    // Create points object
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let count = 0;
    const animationIdRef = { current: null };

    // Store references before animation starts
    sceneRef.current = {
      scene,
      camera,
      renderer,
      particles: [points],
      animationId: null, // Will be updated in animate
      count,
    };

    // Animation function
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      // Update the stored animationId on every frame to keep it current
      if (sceneRef.current) {
        sceneRef.current.animationId = animationIdRef.current;
      }

      const positionAttribute = geometry.attributes.position;
      const positions = positionAttribute.array;

      let i = 0;
      for (let ix = 0; ix < AMOUNTX; ix++) {
        for (let iy = 0; iy < AMOUNTY; iy++) {
          const index = i * 3;

          // Animate Y position with sine waves
          positions[index + 1] =
            Math.sin((ix + count) * 0.3) * 50 +
            Math.sin((iy + count) * 0.5) * 50;

          i++;
        }
      }

      positionAttribute.needsUpdate = true;

      renderer.render(scene, camera);
      count += 0.1;
    };

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Start animation
    animate();

    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);

      // Cancel the most recent animation frame using the ref
      if (animationIdRef.current !== null) {
        cancelAnimationFrame(animationIdRef.current);
      }

      // Also cancel from sceneRef if available (backup)
      if (sceneRef.current?.animationId !== null && sceneRef.current.animationId !== animationIdRef.current) {
        cancelAnimationFrame(sceneRef.current.animationId);
      }

      if (sceneRef.current) {
        // Clean up Three.js objects
        sceneRef.current.scene.traverse((object) => {
          if (object instanceof THREE.Points) {
            object.geometry.dispose();
            if (Array.isArray(object.material)) {
              object.material.forEach((material) => material.dispose());
            } else {
              object.material.dispose();
            }
          }
        });

        sceneRef.current.renderer.dispose();

        if (containerRef.current && sceneRef.current.renderer.domElement) {
          try {
            containerRef.current.removeChild(
              sceneRef.current.renderer.domElement,
            );
          } catch (e) {
            // Element might already be removed
          }
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none fixed inset-0 -z-10 print-hidden ${className}`}
    />
  );
}
