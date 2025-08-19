# Ethiopian Pentatonic Music Generator

## Overview

The Ethiopian Pentatonic Music Generator is a web-based application that allows users to explore and create music using traditional Ethiopian pentatonic scales (Kiñit). The application provides an interactive interface for selecting different Ethiopian scales, generating melodic patterns, and playing them back with real-time audio synthesis.

## Features

### Core Functionality
- **Five Ethiopian Pentatonic Scales**: Anchi Hoye, Bati Minor, Ambassel Type 1, Ambassel Type 2, and Tezita Minor
- **Scale Transposition**: Change the root note to any of the 12 chromatic notes
- **Pattern Generation**: Automatically generate melodic patterns using the selected scale
- **Real-time Audio Playback**: Play generated patterns with Web Audio API synthesis
- **Interactive Controls**: Adjust tempo (60-180 BPM) and volume (0-100%)
- **Pattern Visualization**: Visual representation of generated patterns showing notes and rests

### Ethiopian Scales Implemented

1. **Anchi Hoye (አንቺ ሆዬ)**
   - Intervals: Root, m2, M3, m2, m3
   - Description: A haunting scale with close intervals, often used for melancholic melodies
   - Example in C: C - C# - E - F - G#

2. **Bati Minor (ባቲ)**
   - Intervals: Root, m3, P4, P5, m7
   - Description: A soulful minor scale commonly used in Ethiopian folk music
   - Example in C: C - Eb - F - G - Bb

3. **Ambassel Type 1 (አምባሰል)**
   - Intervals: Root, m2, P4, P5, m6
   - Description: Traditional scale from the Gonder and Wollo regions
   - Example in C: C - Db - F - G - Ab

4. **Ambassel Type 2 (አምባሰል)**
   - Intervals: Root, M2, P4, P5, M6 (Mixolydian pentatonic)
   - Description: A brighter variant of the Ambassel scale
   - Example in C: C - D - F - G - A

5. **Tezita Minor (ትዝታ)**
   - Intervals: Root, m2, m3, P5, m6
   - Description: The nostalgic scale of remembrance and longing
   - Example in C: C - Db - Eb - G - Ab

## Technical Implementation

### Technologies Used
- **React 19.1.0**: Modern React with hooks for component state management
- **Tone.js 15.1.22**: Professional-grade Web Audio API library for audio synthesis
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **shadcn/ui**: High-quality UI components library
- **Lucide React**: Beautiful icon library
- **Vite**: Fast build tool and development server

### Architecture
- **Component-based Design**: Modular React components for different functionality areas
- **Real-time Audio Synthesis**: Uses Tone.js Synth with customized envelope settings
- **Pattern Generation Algorithm**: Probabilistic algorithm that generates melodic patterns within scale constraints
- **Responsive Design**: Mobile-first approach with touch-friendly controls

### Key Components
1. **Scale Selector**: Dropdown component for choosing Ethiopian scales
2. **Root Note Selector**: Transposition control for different keys
3. **Pattern Generator**: Controls for pattern length, tempo, and volume
4. **Audio Player**: Play/stop controls with real-time synthesis
5. **Pattern Visualizer**: Visual representation of generated musical patterns

## Usage Instructions

1. **Select a Scale**: Choose from the five Ethiopian pentatonic scales in the dropdown
2. **Choose Root Note**: Select the desired root note for transposition
3. **Set Parameters**: Adjust pattern length (4, 8, or 16 beats), tempo, and volume
4. **Generate Pattern**: Click "Generate New Pattern" to create a new melodic sequence
5. **Play Music**: Click "Play" to hear the generated pattern with audio synthesis
6. **Experiment**: Try different scales and settings to explore Ethiopian musical modes

## Educational Value

This application serves as both a creative tool and educational resource for:
- Learning about Ethiopian musical traditions and scales
- Understanding pentatonic scale structures and intervals
- Exploring the emotional and cultural significance of different modes
- Experimenting with algorithmic music generation
- Studying the relationship between traditional and digital music creation

## Cultural Context

Ethiopian music is built on a rich tradition of pentatonic scales called "Kiñit" or "Qenet." Each scale carries unique emotional and cultural significance:

- **Tezita** is associated with nostalgia and remembrance
- **Bati** represents both joy and melancholy
- **Ambassel** reflects regional musical traditions from northern Ethiopia
- **Anchi Hoye** is known for its haunting, contemplative character

These scales form the foundation of Ethiopian traditional music and continue to influence contemporary Ethiopian artists and composers.

## Future Enhancements

Potential improvements and additions:
- Additional Ethiopian scales and regional variations
- Traditional Ethiopian rhythm patterns
- Multiple instrument sounds (krar, washint, masinko)
- MIDI export functionality
- Recording and sharing capabilities
- Educational mode with scale theory lessons
- Integration with traditional Ethiopian lyrics and poetry

## Deployment

The application has been built for production and deployed to: https://oearflbk.manus.space

### Local Development
To run locally:
```bash
cd ethiopian-music-generator
pnpm install
pnpm run dev
```

The application will be available at http://localhost:5173/

## Credits

- **Research**: Based on ethnomusicological studies of Ethiopian traditional music
- **Scale Definitions**: Derived from academic sources and traditional Ethiopian music theory
- **Cultural Context**: Informed by Ethiopian musical traditions and cultural practices
- **Technical Implementation**: Modern web technologies for accessible music creation

This application celebrates the rich musical heritage of Ethiopia while making it accessible through modern web technology.

