import type { TemplateConfig, TemplateTheme } from '../types/types';

export const TEMPLATE_CONFIGS: Record<TemplateTheme, TemplateConfig> = {
  modern: {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design with blue accents',
    preview: '/images/modern-template-preview.jpg',
    colorScheme: {
      primary: 'hsl(217 91% 60%)',
      secondary: 'hsl(230 89% 65%)',
      accent: 'hsl(200 98% 39%)',
      background: 'hsl(210 40% 98%)',
      surface: 'hsl(0 0% 100%)',
      text: 'hsl(215 20% 25%)',
      textLight: 'hsl(215 20% 65%)',
    },
  },
  professional: {
    id: 'professional',
    name: 'Professional',
    description: 'Corporate and formal design with gold accents',
    preview: '/images/professional-template-preview.jpg',
    colorScheme: {
      primary: 'hsl(210 11% 15%)',
      secondary: 'hsl(210 6% 25%)',
      accent: 'hsl(39 100% 50%)',
      background: 'hsl(0 0% 98%)',
      surface: 'hsl(0 0% 100%)',
      text: 'hsl(210 11% 15%)',
      textLight: 'hsl(210 6% 40%)',
    },
  },
  creative: {
    id: 'creative',
    name: 'Creative',
    description: 'Bold and artistic design with purple gradients',
    preview: '/images/creative-template-preview.jpg',
    colorScheme: {
      primary: 'hsl(280 100% 50%)',
      secondary: 'hsl(320 70% 60%)',
      accent: 'hsl(340 100% 65%)',
      background: 'hsl(330 100% 99%)',
      surface: 'hsl(0 0% 100%)',
      text: 'hsl(280 15% 25%)',
      textLight: 'hsl(280 15% 60%)',
    },
  },
  minimalist: {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean and simple design with green accents',
    preview: '/images/minimalist-template-preview.jpg',
    colorScheme: {
      primary: 'hsl(160 60% 45%)',
      secondary: 'hsl(140 30% 55%)',
      accent: 'hsl(180 100% 30%)',
      background: 'hsl(0 0% 99%)',
      surface: 'hsl(0 0% 100%)',
      text: 'hsl(180 20% 20%)',
      textLight: 'hsl(180 10% 60%)',
    },
  },
};

export const getTemplateConfig = (theme: TemplateTheme): TemplateConfig => {
  return TEMPLATE_CONFIGS[theme];
};

export const getAllTemplates = (): TemplateConfig[] => {
  return Object.values(TEMPLATE_CONFIGS);
};