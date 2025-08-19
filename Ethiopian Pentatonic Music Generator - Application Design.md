# Ethiopian Pentatonic Music Generator - Application Design

## Application Architecture

### Frontend Framework
- **React** with modern hooks and functional components
- **Tailwind CSS** for styling and responsive design
- **Web Audio API** for audio synthesis and playback
- **Tone.js** library for advanced audio synthesis capabilities

### Core Components

1. **Scale Selector Component**
   - Dropdown or button group to select between the four main Ethiopian scales:
     - Anchi Hoye (አንቺ ሆዬ)
     - Bati (ባቲ) - Major and Minor variants
     - Ambassel (አምባሰል) - Type 1 and Type 2 variants
     - Tezita (ትዝታ) - Major and Minor variants

2. **Key Selector Component**
   - Allow users to transpose the scales to different root notes (C, C#, D, etc.)

3. **Tempo Control Component**
   - Slider to adjust playback tempo (60-180 BPM)

4. **Pattern Generator Component**
   - Generate melodic patterns using the selected scale
   - Options for pattern length (4, 8, 16 beats)
   - Rhythm pattern selection (simple, syncopated, traditional Ethiopian rhythms)

5. **Audio Player Component**
   - Play/pause/stop controls
   - Volume control
   - Loop toggle

6. **Visualization Component**
   - Visual representation of the current scale notes
   - Real-time visualization of playing notes
   - Optional: waveform display

### User Interface Design

#### Layout
- **Header**: Application title with Ethiopian flag colors accent
- **Main Panel**: Scale selection and controls
- **Audio Controls**: Play/pause, tempo, volume
- **Visualization Area**: Scale notes and real-time feedback
- **Footer**: Information about Ethiopian music and scales

#### Color Scheme
- Primary colors inspired by Ethiopian flag: Green (#009639), Yellow (#FFDE00), Red (#DA020E)
- Background: Clean white/light gray
- Accent colors: Warm earth tones to reflect Ethiopian culture

#### Typography
- Modern, clean fonts for UI elements
- Consider using Amharic script for scale names where appropriate

### Technical Implementation Plan

1. **Scale Definition Module**
   - Define each Ethiopian scale with precise intervals
   - Implement transposition logic for different keys

2. **Audio Synthesis Module**
   - Use Tone.js for high-quality audio synthesis
   - Implement different instrument sounds (piano, traditional Ethiopian instruments)

3. **Pattern Generation Algorithm**
   - Create algorithms to generate melodic patterns within scale constraints
   - Implement rhythmic patterns typical of Ethiopian music

4. **State Management**
   - Use React hooks (useState, useEffect) for component state
   - Context API for global application state if needed

### Features

#### Core Features
- Select Ethiopian pentatonic scales
- Generate and play melodic patterns
- Adjust tempo and key
- Visual feedback of scale notes

#### Advanced Features
- Multiple instrument sounds
- Pattern complexity controls
- Export generated patterns as MIDI or audio files
- Educational mode with scale information
- Traditional Ethiopian rhythm patterns

### Responsive Design
- Mobile-first approach
- Touch-friendly controls for mobile devices
- Adaptive layout for different screen sizes

