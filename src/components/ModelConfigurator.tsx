'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';

interface ConfiguratorProps {
  modelName?: string;
  basePrice?: number;
}

type FinishType = 'dark-horse' | 'limited';
type PackageType = '108-powerplus' | '112-powerplus';
type AudioType = 'standard' | 'powerband';
type ColorType = 'black-smoke' | 'sunset-red-metallic' | 'pearl-white' | 'thunder-black';

// Image mapping based on combinations
// Using different base images for variety
const getImageUrl = (
  finish: FinishType,
  packageType: PackageType,
  audio: AudioType,
  color: ColorType
): string => {
  // Different base images for visual variety
  const imageMap: Record<string, string> = {
    'dark-horse-black-smoke': 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=1200',
    'dark-horse-sunset-red-metallic': 'https://images.unsplash.com/photo-1558980663-4e0313b4d6f0?w=1200',
    'dark-horse-pearl-white': 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=1200',
    'dark-horse-thunder-black': 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=1200',
    'limited-black-smoke': 'https://images.unsplash.com/photo-1558980663-4e0313b4d6f0?w=1200',
    'limited-sunset-red-metallic': 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=1200',
    'limited-pearl-white': 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=1200',
    'limited-thunder-black': 'https://images.unsplash.com/photo-1558980663-4e0313b4d6f0?w=1200',
  };

  const key = `${finish}-${color}`;
  return imageMap[key] || imageMap['dark-horse-black-smoke'];
};

// Get CSS filter based on color selection for visual color change
const getColorFilter = (color: ColorType): string => {
  switch (color) {
    case 'sunset-red-metallic':
      return 'hue-rotate(0deg) saturate(1.4) brightness(1.05) contrast(1.1)';
    case 'pearl-white':
      return 'brightness(1.3) saturate(0.7) contrast(1.05)';
    case 'thunder-black':
      return 'brightness(0.75) contrast(1.15) saturate(1.1)';
    case 'black-smoke':
    default:
      return 'brightness(0.9) contrast(1.05) saturate(0.95)';
  }
};

export default function ModelConfigurator({ 
  modelName = 'CHIEFTAIN POWERPLUS',
  basePrice = 31499 
}: ConfiguratorProps) {
  const [finish, setFinish] = useState<FinishType>('dark-horse');
  const [packageType, setPackageType] = useState<PackageType>('112-powerplus');
  const [audio, setAudio] = useState<AudioType>('standard');
  const [color, setColor] = useState<ColorType>('black-smoke');

  // Calculate price based on selections
  const currentPrice = useMemo(() => {
    let price = basePrice;
    if (packageType === '112-powerplus') price += 2000;
    if (audio === 'powerband') price += 1500;
    if (finish === 'limited') price += 3000;
    return price;
  }, [basePrice, packageType, audio, finish]);

  // Get specs based on package
  const specs = useMemo(() => {
    const is112 = packageType === '112-powerplus';
    return {
      engine: is112 ? '112' : '108',
      torque: is112 ? '133' : '122',
      horsepower: is112 ? '126' : '108',
      audio: audio === 'powerband' ? '400' : '100',
      weight: '844',
    };
  }, [packageType, audio]);

  const currentImage = useMemo(
    () => getImageUrl(finish, packageType, audio, color),
    [finish, packageType, audio, color]
  );

  return (
    <section className="min-h-screen bg-white pt-16">
      {/* Header */}
      <div className="bg-indian-red text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-semibold">{modelName} {finish === 'dark-horse' ? 'DARK HORSE' : 'LIMITED'}</h1>
            <div className="hidden md:flex space-x-4">
              <button className="px-4 py-2 border border-white/30 rounded hover:bg-white/10 transition-colors">
                GET LOCAL PRICE
              </button>
              <button className="px-4 py-2 bg-white/20 rounded hover:bg-white/30 transition-colors">
                BUILD YOUR OWN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {['Features', 'Specs', 'Parts & Accessories', 'Clothing & Gear', 'Compare', 'Gallery', 'Inventory'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="py-4 text-sm font-medium text-gray-700 hover:text-indian-red border-b-2 border-transparent hover:border-indian-red transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Panel - Specifications */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">STARTING AT</p>
              <p className="text-3xl font-bold text-gray-900">
                ${currentPrice.toLocaleString()} US MSRP
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">ENGINE</p>
                <p className="text-xl font-semibold text-gray-900">{specs.engine} CU-IN</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">PEAK TORQUE</p>
                <p className="text-xl font-semibold text-gray-900">{specs.torque} FT-LBS</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">AUDIO</p>
                <p className="text-xl font-semibold text-gray-900">{specs.audio} WATTS</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">WEIGHT</p>
                <p className="text-xl font-semibold text-gray-900">{specs.weight} LBS</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">HORSEPOWER</p>
                <p className="text-xl font-semibold text-gray-900">{specs.horsepower} HP</p>
              </div>
            </div>
          </div>

          {/* Center - Motorcycle Image */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
              <Image
                key={`${finish}-${packageType}-${audio}-${color}`}
                src={currentImage}
                alt={`${modelName} ${finish} ${color}`}
                fill
                className="object-cover transition-all duration-500"
                style={{
                  filter: getColorFilter(color),
                }}
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized
              />
              {/* Color overlay for more dramatic color changes */}
              <div 
                className="absolute inset-0 pointer-events-none transition-all duration-500"
                style={{
                  backgroundColor: color === 'sunset-red-metallic' 
                    ? 'rgba(196, 30, 58, 0.2)'
                    : color === 'pearl-white'
                    ? 'rgba(255, 255, 255, 0.15)'
                    : color === 'thunder-black'
                    ? 'rgba(0, 0, 0, 0.25)'
                    : color === 'black-smoke'
                    ? 'rgba(0, 0, 0, 0.15)'
                    : 'transparent',
                  mixBlendMode: color === 'sunset-red-metallic' ? 'multiply' : color === 'pearl-white' ? 'screen' : 'overlay'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Right Panel - Configuration Options */}
          <div className="lg:col-span-3 space-y-8">
            {/* FINISH */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-4">FINISH</label>
              <div className="space-y-3">
                <button
                  onClick={() => setFinish('dark-horse')}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
                    finish === 'dark-horse'
                      ? 'border-indian-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full border-2 ${
                      finish === 'dark-horse'
                        ? 'bg-indian-red border-indian-red'
                        : 'bg-gray-800 border-gray-800'
                    }`}
                  />
                  <span className="text-sm font-medium">DARK HORSE</span>
                </button>
                <button
                  onClick={() => setFinish('limited')}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
                    finish === 'limited'
                      ? 'border-indian-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full border-2 ${
                      finish === 'limited'
                        ? 'bg-indian-red border-indian-red'
                        : 'bg-gray-400 border-gray-400'
                    }`}
                  />
                  <span className="text-sm font-medium">LIMITED</span>
                </button>
              </div>
            </div>

            {/* PACKAGE */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-4">PACKAGE</label>
              <div className="space-y-3">
                <button
                  onClick={() => setPackageType('108-powerplus')}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
                    packageType === '108-powerplus'
                      ? 'border-indian-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full border-2 ${
                      packageType === '108-powerplus'
                        ? 'bg-indian-red border-indian-red'
                        : 'bg-white border-gray-300'
                    }`}
                  />
                  <span className="text-sm font-medium">108 POWERPLUS</span>
                </button>
                <button
                  onClick={() => setPackageType('112-powerplus')}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
                    packageType === '112-powerplus'
                      ? 'border-indian-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full border-2 ${
                      packageType === '112-powerplus'
                        ? 'bg-indian-red border-indian-red'
                        : 'bg-white border-gray-300'
                    }`}
                  />
                  <span className="text-sm font-medium">112 POWERPLUS</span>
                </button>
              </div>
            </div>

            {/* AUDIO */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-4">AUDIO</label>
              <div className="space-y-3">
                <button
                  onClick={() => setAudio('standard')}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
                    audio === 'standard'
                      ? 'border-indian-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full border-2 ${
                      audio === 'standard'
                        ? 'bg-indian-red border-indian-red'
                        : 'bg-white border-gray-300'
                    }`}
                  />
                  <span className="text-sm font-medium">STANDARD</span>
                </button>
                <button
                  onClick={() => setAudio('powerband')}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 transition-all ${
                    audio === 'powerband'
                      ? 'border-indian-red bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full border-2 ${
                      audio === 'powerband'
                        ? 'bg-indian-red border-indian-red'
                        : 'bg-white border-gray-300'
                    }`}
                  />
                  <span className="text-sm font-medium">POWERBAND</span>
                </button>
              </div>
            </div>

            {/* COLOR */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-4">COLOR</label>
              <div className="grid grid-cols-4 gap-3 mb-2">
                <button
                  onClick={() => setColor('black-smoke')}
                  className={`aspect-square rounded-full border-2 transition-all ${
                    color === 'black-smoke'
                      ? 'border-indian-red ring-2 ring-offset-2 ring-indian-red'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: '#1a1a1a' }}
                  aria-label="Black Smoke"
                />
                <button
                  onClick={() => setColor('sunset-red-metallic')}
                  className={`aspect-square rounded-full border-2 transition-all ${
                    color === 'sunset-red-metallic'
                      ? 'border-indian-red ring-2 ring-offset-2 ring-indian-red'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: '#C41E3A' }}
                  aria-label="Sunset Red Metallic"
                />
                <button
                  onClick={() => setColor('pearl-white')}
                  className={`aspect-square rounded-full border-2 transition-all ${
                    color === 'pearl-white'
                      ? 'border-indian-red ring-2 ring-offset-2 ring-indian-red'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: '#f5f5f5' }}
                  aria-label="Pearl White"
                />
                <button
                  onClick={() => setColor('thunder-black')}
                  className={`aspect-square rounded-full border-2 transition-all ${
                    color === 'thunder-black'
                      ? 'border-indian-red ring-2 ring-offset-2 ring-indian-red'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: '#2d2d2d' }}
                  aria-label="Thunder Black"
                />
              </div>
              <p className="text-sm font-medium text-gray-700 capitalize">
                {color.replace(/-/g, ' ').toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-indian-red text-white font-semibold rounded-md hover:bg-red-700 transition-colors">
            BUILD & PRICE
          </button>
          <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-md hover:border-indian-red hover:text-indian-red transition-colors">
            GET LOCAL PRICE
          </button>
        </div>
      </div>
    </section>
  );
}

