import { AnalysisPreset } from './types';

export const ZAHA_PRESETS: AnalysisPreset[] = [
  {
    id: 'material',
    label: 'Material Analysis',
    icon: 'texture',
    description: 'Deconstruct surfaces into fluid, organic material maps.',
    prompt: 'Create an architectural material analysis diagram of this interior in the style of Zaha Hadid Architects. Highlight textures and surfaces using parametric patterns, fluid lines, and a futuristic monochrome palette with neon accents. Abstract the furniture into organic forms.'
  },
  {
    id: 'lighting',
    label: 'Lighting Analysis',
    icon: 'lightbulb',
    description: 'Visualize light intensity and spatial flow.',
    prompt: 'Generate a lighting analysis diagram for this room in the style of Zaha Hadid. Use heatmaps and flow lines to show light distribution. High contrast, dark background with glowing organic curves representing light paths. Futuristic and analytical.'
  },
  {
    id: 'spatial',
    label: 'Spatial Flow',
    icon: 'waves',
    description: 'Map the circulation and volume dynamics.',
    prompt: 'Create a spatial flow diagram of this interior space. Style: Zaha Hadid. Use dynamic, sweeping curves to represent movement and volume. Wireframe aesthetic mixed with fluid shapes. emphasize continuity and openness.'
  },
  {
    id: 'style_transfer',
    label: 'Zaha Reinterpretation',
    icon: 'architecture',
    description: 'Reimagine the room as a Zaha Hadid interior.',
    prompt: 'Redesign this interior room in the signature style of Zaha Hadid. Use white curvilinear forms, seamless transitions between walls and furniture, futuristic lighting, and fluid geometry. Remove clutter, make it minimal and organic.'
  }
];

export const MAX_FILE_SIZE_MB = 4;
export const ALLOWED_FILE_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
