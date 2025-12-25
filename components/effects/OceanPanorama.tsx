'use client';

import React, { useRef, Suspense, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface PanoramaSphereProps {
  videoUrl?: string;
  imageUrl?: string;
  depthMapUrl?: string;
  rotationSpeed?: number;
  sphereRadius?: number;
}

function PanoramaSphere({ videoUrl, imageUrl, depthMapUrl, rotationSpeed = 0.0005, sphereRadius = 300 }: PanoramaSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [texture, setTexture] = React.useState<THREE.Texture | null>(null);
  const [depthMap, setDepthMap] = React.useState<THREE.Texture | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { viewport } = useThree();
  const clockRef = useRef(new THREE.Clock());

  // Track mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Load depth map if provided
  React.useEffect(() => {
    if (depthMapUrl) {
      const loader = new THREE.TextureLoader();
      loader.load(
        depthMapUrl,
        (loadedDepthMap) => {
          loadedDepthMap.minFilter = THREE.LinearFilter;
          loadedDepthMap.generateMipmaps = false;
          setDepthMap(loadedDepthMap);
        },
        undefined,
        (error) => {
          console.error('Error loading depth map:', error);
        }
      );
    }
  }, [depthMapUrl]);

  React.useEffect(() => {
    const loader = new THREE.TextureLoader();
    
    // Create fallback texture immediately
    const createFallbackTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 4096;
      canvas.height = 2048;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Sky gradient (top third)
        const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.33);
        skyGradient.addColorStop(0, '#4A90E2');
        skyGradient.addColorStop(0.5, '#2E5C8A');
        skyGradient.addColorStop(1, '#1F6FA8');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height * 0.33);

        // Ocean surface (middle third) - with wave patterns
        const oceanGradient = ctx.createLinearGradient(0, canvas.height * 0.33, 0, canvas.height * 0.66);
        oceanGradient.addColorStop(0, '#1F6FA8');
        oceanGradient.addColorStop(0.3, '#1565A8');
        oceanGradient.addColorStop(0.7, '#0D4A7A');
        oceanGradient.addColorStop(1, '#0A2A43');
        ctx.fillStyle = oceanGradient;
        ctx.fillRect(0, canvas.height * 0.33, canvas.width, canvas.height * 0.33);

        // Add wave patterns
        ctx.strokeStyle = 'rgba(111, 210, 255, 0.2)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 20; i++) {
          ctx.beginPath();
          const y = canvas.height * 0.4 + Math.sin(i * 0.5) * 30 + i * 15;
          ctx.moveTo(0, y);
          for (let x = 0; x < canvas.width; x += 10) {
            ctx.lineTo(x, y + Math.sin(x * 0.01 + i) * 10);
          }
          ctx.stroke();
        }

        // Deep ocean (bottom third)
        const deepGradient = ctx.createLinearGradient(0, canvas.height * 0.66, 0, canvas.height);
        deepGradient.addColorStop(0, '#0A2A43');
        deepGradient.addColorStop(0.5, '#081A2A');
        deepGradient.addColorStop(1, '#050B12');
        ctx.fillStyle = deepGradient;
        ctx.fillRect(0, canvas.height * 0.66, canvas.width, canvas.height * 0.34);

        // Add depth particles/light rays
        ctx.fillStyle = 'rgba(111, 210, 255, 0.1)';
        for (let i = 0; i < 50; i++) {
          const x = (i * 82) % canvas.width;
          const y = canvas.height * 0.5 + (i * 17) % (canvas.height * 0.5);
          const size = Math.random() * 3 + 1;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }

        const fallbackTexture = new THREE.CanvasTexture(canvas);
        fallbackTexture.minFilter = THREE.LinearFilter;
        fallbackTexture.magFilter = THREE.LinearFilter;
        return fallbackTexture;
      }
      return null;
    };
    
    if (videoUrl) {
      // Create video element for video texture
      const video = document.createElement('video');
      video.src = videoUrl;
      video.crossOrigin = 'anonymous';
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      
      // Set fallback immediately
      const fallback = createFallbackTexture();
      if (fallback) setTexture(fallback);
      
      video.addEventListener('loadeddata', () => {
        video.play();
        const videoTexture = new THREE.VideoTexture(video);
        videoTexture.colorSpace = THREE.SRGBColorSpace;
        videoTexture.minFilter = THREE.LinearFilter;
        videoTexture.magFilter = THREE.LinearFilter;
        videoTexture.generateMipmaps = false;
        setTexture(videoTexture);
        videoRef.current = video;
      });
      
      video.load();
    } else if (imageUrl) {
      // Set fallback immediately
      const fallback = createFallbackTexture();
      if (fallback) setTexture(fallback);
      
      // Load image texture
      loader.load(
        imageUrl,
        (loadedTexture) => {
          loadedTexture.colorSpace = THREE.SRGBColorSpace;
          loadedTexture.minFilter = THREE.LinearFilter;
          loadedTexture.magFilter = THREE.LinearFilter;
          loadedTexture.generateMipmaps = false;
          setTexture(loadedTexture);
        },
        undefined,
        (error) => {
          console.error('Error loading panorama texture:', error);
        }
      );
    } else {
      // Enhanced fallback: create detailed ocean panorama texture
      const fallback = createFallbackTexture();
      if (fallback) setTexture(fallback);
    }

    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.src = '';
      }
      if (texture) {
        texture.dispose();
      }
      if (depthMap) {
        depthMap.dispose();
      }
    };
  }, [videoUrl, imageUrl, depthMap]);

  useFrame(() => {
    if (meshRef.current) {
      const time = clockRef.current.getElapsedTime();
      
      // Auto rotation
      meshRef.current.rotation.y += rotationSpeed;
      
      // Parallax effect based on mouse position
      meshRef.current.rotation.y += mousePosition.x * 0.0003;
      meshRef.current.rotation.x = mousePosition.y * 0.5;
      
      // Subtle position animation for depth effect (like in the example)
      meshRef.current.position.x = Math.sin(time * 0.5) * 0.5;
      meshRef.current.position.z = Math.cos(time * 0.5) * 0.5;
    }
  });

  if (!texture) {
    return null;
  }

  return (
    <>
      {/* Ambient light for MeshStandardMaterial */}
      {depthMap && <ambientLight intensity={3} />}
      <Sphere ref={meshRef} args={[sphereRadius, 128, 64]} scale={[-1, 1, 1]}>
        {depthMap ? (
          <meshStandardMaterial
            side={THREE.BackSide}
            map={texture}
            displacementMap={depthMap}
            displacementScale={-50.0}
            displacementBias={-0.5}
          />
        ) : (
          <meshBasicMaterial
            side={THREE.BackSide}
            map={texture}
          />
        )}
      </Sphere>
    </>
  );
}

interface OceanPanoramaProps {
  videoUrl?: string;
  imageUrl?: string;
  depthMapUrl?: string;
  rotationSpeed?: number;
  fov?: number;
  sphereRadius?: number;
  className?: string;
}

export default function OceanPanorama({
  videoUrl,
  imageUrl,
  depthMapUrl,
  rotationSpeed = 0.002,
  fov = 75,
  sphereRadius = 200,
  className = '',
}: OceanPanoramaProps) {
  return (
    <div className={`absolute inset-0 ${className}`} style={{ background: '#050B12' }}>
      <Canvas
        camera={{ position: [0, 0, 0.1], fov }}
        gl={{ antialias: true, alpha: false }}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <PanoramaSphere 
            videoUrl={videoUrl} 
            imageUrl={imageUrl} 
            depthMapUrl={depthMapUrl}
            rotationSpeed={rotationSpeed}
            sphereRadius={sphereRadius}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

