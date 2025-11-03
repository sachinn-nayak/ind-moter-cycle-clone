import type { FinishType, PackageType, AudioType, ColorType } from '@/types/configurator';

// Image mapping based on combinations
export const getImageUrl = (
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
export const getColorFilter = (color: ColorType): string => {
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

