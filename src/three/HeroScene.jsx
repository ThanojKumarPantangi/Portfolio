import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import FloatingGeometry from './FloatingGeometry';
import ParticleField from './ParticleField';
import HeroFallback from './HeroFallback';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function HeroScene({ scrollProgress = 0 }) {
  return (
    <WebGLErrorBoundary fallback={<HeroFallback />}>
      <div className="w-full h-[480px] xl:h-[560px] flex items-center justify-center">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[4, 5, 4]} intensity={1.3} color="#F8FAFC" />
          <pointLight position={[-4, -3, 2]} intensity={1.6} color="#3B82F6" />
          <pointLight position={[3, -2, -3]} intensity={1.4} color="#8B5CF6" />

          <Suspense fallback={null}>
            <FloatingGeometry scrollProgress={scrollProgress} />
            <ParticleField count={200} />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
