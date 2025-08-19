// Ethiopian Pentatonic Scales Definitions
// Based on research from ethnomusicological sources

// Define the intervals for each scale in semitones from the root
export const SCALES = {
  'anchi-hoye': {
    name: 'Anchi Hoye (አንቺ ሆዬ)',
    intervals: [0, 1, 4, 6, 9], // Root, m2, M3, m2, m3
    description: 'A haunting scale with close intervals, often used for melancholic melodies',
    example: 'C - C# - E - F - G#'
  },
  'bati-minor': {
    name: 'Bati Minor (ባቲ)',
    intervals: [0, 3, 5, 7, 10], // Root, m3, P4, P5, m7
    description: 'A soulful minor scale commonly used in Ethiopian folk music',
    example: 'C - Eb - F - G - Bb'
  },
  'ambassel-type1': {
    name: 'Ambassel Type 1 (አምባሰል)',
    intervals: [0, 1, 5, 7, 8], // Root, m2, P4, P5, m6
    description: 'Traditional scale from the Gonder and Wollo regions',
    example: 'C - Db - F - G - Ab'
  },
  'ambassel-type2': {
    name: 'Ambassel Type 2 (አምባሰል)',
    intervals: [0, 2, 5, 7, 9], // Root, M2, P4, P5, M6 (Mixolydian pentatonic)
    description: 'A brighter variant of the Ambassel scale',
    example: 'C - D - F - G - A'
  },
  'tezita-minor': {
    name: 'Tezita Minor (ትዝታ)',
    intervals: [0, 1, 3, 7, 8], // Root, m2, m3, P5, m6
    description: 'The nostalgic scale of remembrance and longing',
    example: 'C - Db - Eb - G - Ab'
  }
};

// Function to get the actual notes for a scale in a specific key
export function getScaleNotes(scaleKey, rootNoteIndex = 0) {
  const scale = SCALES[scaleKey];
  if (!scale) return [];
  
  // C4 to B4 chromatic notes (0-11)
  const chromaticNotes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  
  // Calculate the actual notes based on the root note and intervals
  return scale.intervals.map(interval => {
    const noteIndex = (rootNoteIndex + interval) % 12;
    return chromaticNotes[noteIndex];
  });
}

// Function to get all available scales
export function getAvailableScales() {
  return Object.keys(SCALES).map(key => ({
    id: key,
    name: SCALES[key].name,
    description: SCALES[key].description
  }));
}