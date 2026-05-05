import { Card } from '@/components/ui/card';
import type { TemplateTheme } from '../types/types';
import { getAllTemplates } from './template-registry';
import { Check } from 'lucide-react';

interface TemplateSelectorProps {
  selectedTemplate: TemplateTheme;
  onTemplateChange: (template: TemplateTheme) => void;
}

export const TemplateSelector = ({ selectedTemplate, onTemplateChange }: TemplateSelectorProps) => {
  const templates = getAllTemplates();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Choose Template</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {templates.map((template) => (
          <Card 
            key={template.id}
            className={`relative cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedTemplate === template.id 
                ? 'ring-2 ring-primary shadow-lg' 
                : 'hover:shadow-md'
            }`}
            onClick={() => onTemplateChange(template.id)}
          >
            <div className="p-4 space-y-3">
              {/* Template Preview */}
              <div className="h-40 rounded-lg border-2 border-gray-200 relative overflow-hidden bg-gray-50">
                <img 
                  src={template.preview}
                  alt={`${template.name} template preview`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to gradient preview if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'block';
                  }}
                />
                {/* Fallback gradient preview */}
                <div 
                  className="absolute inset-0 hidden"
                  style={{
                    background: `linear-gradient(135deg, ${template.colorScheme.primary}, ${template.colorScheme.secondary})`
                  }}
                >
                  <div className="absolute inset-2 bg-white/90 rounded p-2 space-y-1">
                    <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-1 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-1 bg-gray-200 rounded w-2/3"></div>
                    <div 
                      className="h-3 rounded w-full mt-2"
                      style={{ backgroundColor: template.colorScheme.accent }}
                    ></div>
                  </div>
                </div>
                
                {selectedTemplate === template.id && (
                  <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-1 shadow-lg">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </div>
              
              {/* Template Info */}
              <div className="space-y-1">
                <h4 className="font-medium text-sm">{template.name}</h4>
                <p className="text-xs text-muted-foreground">{template.description}</p>
              </div>
              
              {/* Color Palette */}
              <div className="flex space-x-1">
                <div 
                  className="w-3 h-3 rounded-full border border-gray-200"
                  style={{ backgroundColor: template.colorScheme.primary }}
                ></div>
                <div 
                  className="w-3 h-3 rounded-full border border-gray-200"
                  style={{ backgroundColor: template.colorScheme.secondary }}
                ></div>
                <div 
                  className="w-3 h-3 rounded-full border border-gray-200"
                  style={{ backgroundColor: template.colorScheme.accent }}
                ></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};