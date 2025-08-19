import { useState, useEffect, useRef, useCallback } from 'react';
import * as Tone from 'tone';
import { SCALES, getScaleNotes, getAvailableScales } from './scales';
import './App.css';

const EthiopianMusicGenerator = () => {
  // State management
  const [selectedScale, setSelectedScale] = useState('anchi-hoye');
  const [selectedKey, setSelectedKey] = useState(0); // C as default
  const [tempo, setTempo] = useState(120);
  const [volume, setVolume] = useState(70);
  const [patternLength, setPatternLength] = useState(8);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPattern, setCurrentPattern] = useState([]);
  const [activeNote, setActiveNote] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedInstrument, setSelectedInstrument] = useState('sampler');
  const [isAudioReady, setIsAudioReady] = useState(false);
  
  // Refs
  const synthRef = useRef(null);
  const samplerRef = useRef(null);
  const sequenceRef = useRef(null);
  
  // Chromatic notes for key selection
  const chromaticNotes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  
  // Available scales
  const availableScales = getAvailableScales();
  
  // Available instruments
  const instruments = [
    { id: 'sampler', name: 'Traditional Krar' },
    { id: 'synth', name: 'Warm Synth' },
    { id: 'amSynth', name: 'Amber Pad' },
    { id: 'fmSynth', name: 'Bright FM' }
  ];
  
  // Initialize audio instruments (without starting audio context)
  useEffect(() => {
    const initInstruments = async () => {
      try {
        // Create sampler with better sound
        const urls = {
          C4: 'https://tonejs.github.io/audio/salamander/C4.mp3',
          'D#4': 'https://tonejs.github.io/audio/salamander/Ds4.mp3',
          'F#4': 'https://tonejs.github.io/audio/salamander/Fs4.mp3',
          A4: 'https://tonejs.github.io/audio/salamander/A4.mp3',
          C5: 'https://tonejs.github.io/audio/salamander/C5.mp3',
          'D#5': 'https://tonejs.github.io/audio/salamander/Ds5.mp3',
          'F#5': 'https://tonejs.github.io/audio/salamander/Fs5.mp3',
          A5: 'https://tonejs.github.io/audio/salamander/A5.mp3'
        };
        
        // Try to create the sampler
        try {
          samplerRef.current = new Tone.Sampler({
            urls,
            release: 1
          }).toDestination();
        } catch (samplerError) {
          console.warn('Failed to load sampler, using fallback synth:', samplerError);
          // Fallback to a regular synth if sampler fails
          samplerRef.current = new Tone.PolySynth(Tone.Synth, {
            oscillator: {
              type: "triangle"
            },
            envelope: {
              attack: 0.05,
              decay: 0.1,
              sustain: 0.3,
              release: 1
            }
          }).toDestination();
        }
        
        // Create other synth options
        synthRef.current = new Tone.PolySynth(Tone.Synth, {
          oscillator: {
            type: "sine"
          },
          envelope: {
            attack: 0.05,
            decay: 0.1,
            sustain: 0.3,
            release: 1
          }
        }).toDestination();
        
        // Set initial volume
        samplerRef.current.volume.value = Tone.dbToGain(volume - 100);
        synthRef.current.volume.value = Tone.dbToGain(volume - 100);
        
        // Set initial tempo
        Tone.Transport.bpm.value = tempo;
        
        console.log('Instruments initialized:', {
          sampler: !!samplerRef.current,
          synth: !!synthRef.current,
          selectedInstrument
        });
      } catch (error) {
        console.error('Error initializing instruments:', error);
      }
    };
    
    initInstruments();
    
    // Cleanup on unmount
    return () => {
      if (samplerRef.current) {
        samplerRef.current.dispose();
      }
      if (synthRef.current) {
        synthRef.current.dispose();
      }
      if (sequenceRef.current) {
        sequenceRef.current.dispose();
      }
      Tone.Transport.stop();
    };
  }, []);

  // Initialize audio context (requires user interaction)
  const initializeAudio = async () => {
    try {
      if (Tone.context.state !== 'running') {
        await Tone.start();
        console.log('Audio context started');
      }
      setIsAudioReady(true);
      // Generate initial pattern after audio is ready
      generatePattern();
    } catch (error) {
      console.error('Error starting audio context:', error);
      setIsAudioReady(true); // Still show UI even if audio fails
    }
  };
  
  // Update volume when it changes
  useEffect(() => {
    if (samplerRef.current) {
      samplerRef.current.volume.value = Tone.dbToGain(volume - 100);
    }
    if (synthRef.current) {
      synthRef.current.volume.value = Tone.dbToGain(volume - 100);
    }
  }, [volume]);
  
  // Update tempo when it changes
  useEffect(() => {
    Tone.Transport.bpm.value = tempo;
  }, [tempo]);
  
  // AI-inspired pattern generation with musical rules
  const generatePattern = useCallback(() => {
    setIsGenerating(true);
    const scaleNotes = getScaleNotes(selectedScale, selectedKey);
    const pattern = [];
    
    // Generate pattern with more musical intelligence
    let lastNoteIndex = -1;
    let noteRepetitionCount = 0;
    
    for (let i = 0; i < patternLength; i++) {
      // 20% chance of a rest (but less likely at the beginning)
      const restChance = i === 0 ? 0.05 : 0.2;
      
      if (Math.random() < restChance) {
        pattern.push(null);
        lastNoteIndex = -1;
        noteRepetitionCount = 0;
      } else {
        // Choose a note from the scale with musical constraints
        let noteIndex;
        
        // Apply musical rules for better patterns
        if (lastNoteIndex === -1 || Math.random() < 0.7) {
          // 70% chance to choose a note close to the previous one (musical flow)
          const range = 2;
          const minIndex = Math.max(0, lastNoteIndex - range);
          const maxIndex = Math.min(scaleNotes.length - 1, lastNoteIndex + range);
          noteIndex = minIndex + Math.floor(Math.random() * (maxIndex - minIndex + 1));
        } else {
          // 30% chance to jump to a more distant note
          noteIndex = Math.floor(Math.random() * scaleNotes.length);
        }
        
        // Avoid too many repetitions of the same note
        if (noteIndex === lastNoteIndex) {
          noteRepetitionCount++;
          if (noteRepetitionCount > 2 && Math.random() < 0.8) {
            // Choose a different note
            noteIndex = (noteIndex + 1 + Math.floor(Math.random() * (scaleNotes.length - 1))) % scaleNotes.length;
            noteRepetitionCount = 0;
          }
        } else {
          noteRepetitionCount = 0;
        }
        
        lastNoteIndex = noteIndex;
        
        // Randomize octave with musical preferences (4 is most common, then 5, then 3)
        const octaveWeights = [0.2, 0.6, 0.2]; // Probability distribution for octaves 3, 4, 5
        const random = Math.random();
        let octave;
        
        if (random < octaveWeights[0]) {
          octave = 3;
        } else if (random < octaveWeights[0] + octaveWeights[1]) {
          octave = 4;
        } else {
          octave = 5;
        }
        
        pattern.push(scaleNotes[noteIndex] + octave);
      }
    }
    
    setCurrentPattern(pattern);
    // Small delay to show generating state
    setTimeout(() => setIsGenerating(false), 300);
  }, [selectedScale, selectedKey, patternLength]);
  
  // Play the current pattern
  const playPattern = async () => {
    // Initialize audio context if not ready
    if (!isAudioReady) {
      await initializeAudio();
    }
    
    if (isPlaying || currentPattern.length === 0) return;
    
    // Start audio context if it's not running
    if (Tone.context.state !== 'running') {
      await Tone.start();
    }
    
    setIsPlaying(true);
    
    // Create a new sequence
    if (sequenceRef.current) {
      sequenceRef.current.dispose();
    }
    
    // Create sequence with eighth note timing
    sequenceRef.current = new Tone.Sequence((time, note) => {
      // Update active note for visualization
      setActiveNote(note);
      
      // Play the note if it's not a rest
      if (note) {
        // Use the selected instrument
        if (selectedInstrument === 'sampler') {
          // Check if sampler is available, fallback to synth if not
          if (samplerRef.current) {
            samplerRef.current.triggerAttackRelease(note, '8n', time);
          } else if (synthRef.current) {
            synthRef.current.triggerAttackRelease(note, '8n', time);
          }
        } else if (synthRef.current) {
          synthRef.current.triggerAttackRelease(note, '8n', time);
        }
      }
    }, currentPattern).start(0);
    
    // Set the sequence to loop
    sequenceRef.current.loop = false;
    
    // Start transport
    Tone.Transport.start();
    
    // Stop when sequence is finished
    Tone.Transport.scheduleOnce(() => {
      setIsPlaying(false);
      setActiveNote(null);
    }, `+${patternLength * 0.5}`);
  };
  
  // Stop playback
  const stopPlayback = () => {
    if (sequenceRef.current) {
      sequenceRef.current.stop();
      sequenceRef.current.dispose();
      sequenceRef.current = null;
    }
    Tone.Transport.stop();
    setIsPlaying(false);
    setActiveNote(null);
  };
  
  // Generate initial pattern on mount and when dependencies change
  useEffect(() => {
    // Only generate pattern if we have instruments ready (not necessarily audio context)
    if (samplerRef.current && synthRef.current) {
      generatePattern();
    }
  }, [selectedScale, selectedKey, patternLength, selectedInstrument, generatePattern]);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-amber-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 py-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-amber-500 to-rose-600 mb-2">
            Ethiopian Pentatonic Music Generator
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore traditional Ethiopian musical scales (Kiñit) and create unique melodic patterns
          </p>
        </header>
        
        {/* Audio initialization message */}
        {!isAudioReady && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700 mb-6">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Ready to Play Music!</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">Click the button below to start the audio system and begin generating Ethiopian melodies.</p>
              <button
                onClick={initializeAudio}
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Initialize Audio
              </button>
            </div>
          </div>
        )}
        
        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left panel - Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Scale Selection */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">Select Scale</h2>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full dark:bg-emerald-900/30 dark:text-emerald-200">
                  {availableScales.length} Scales
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableScales.map((scale) => (
                  <button
                    key={scale.id}
                    onClick={() => setSelectedScale(scale.id)}
                    className={`p-4 rounded-xl text-left transition-all duration-200 ${
                      selectedScale === scale.id
                        ? 'ring-2 ring-emerald-500 bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800'
                        : 'bg-gray-50 hover:bg-gray-100 border border-gray-200 dark:bg-gray-700/50 dark:hover:bg-gray-700 dark:border-gray-600'
                    }`}
                  >
                    <div className="font-semibold text-gray-800 dark:text-white flex items-center justify-between">
                      <span>{scale.name}</span>
                      {selectedScale === scale.id && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
                      {SCALES[scale.id].description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Key and Pattern Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Key Selection */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Root Note</h2>
                <div className="grid grid-cols-6 gap-2">
                  {chromaticNotes.map((note, index) => (
                    <button
                      key={note}
                      onClick={() => setSelectedKey(index)}
                      className={`py-3 rounded-lg transition-all duration-200 font-medium ${
                        selectedKey === index
                          ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md scale-105'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white'
                      }`}
                    >
                      {note}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Pattern Controls */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Pattern Settings</h2>
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="font-medium text-gray-700 dark:text-gray-300">Pattern Length</label>
                      <span className="text-amber-600 font-semibold">{patternLength} beats</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="16"
                      step="4"
                      value={patternLength}
                      onChange={(e) => setPatternLength(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-500 dark:bg-gray-600"
                    />
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                      <span>4</span>
                      <span>8</span>
                      <span>12</span>
                      <span>16</span>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="font-medium text-gray-700 dark:text-gray-300">Tempo</label>
                      <span className="text-amber-600 font-semibold">{tempo} BPM</span>
                    </div>
                    <input
                      type="range"
                      min="60"
                      max="180"
                      value={tempo}
                      onChange={(e) => setTempo(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-500 dark:bg-gray-600"
                    />
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                      <span>60</span>
                      <span>90</span>
                      <span>120</span>
                      <span>150</span>
                      <span>180</span>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="font-medium text-gray-700 dark:text-gray-300">Volume</label>
                      <span className="text-amber-600 font-semibold">{volume}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={(e) => setVolume(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-rose-500 dark:bg-gray-600"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Instrument Selection */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Instrument</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {instruments.map((instrument) => (
                  <button
                    key={instrument.id}
                    onClick={() => setSelectedInstrument(instrument.id)}
                    className={`p-3 rounded-lg text-center transition-all duration-200 ${
                      selectedInstrument === instrument.id
                        ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-md'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white'
                    }`}
                  >
                    <div className="font-medium text-sm">{instrument.name}</div>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Playback Controls */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex gap-3">
                  <button
                    onClick={playPattern}
                    disabled={isPlaying || currentPattern.length === 0}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    {isPlaying ? (
                      <>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        Playing...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                        Play Pattern
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={stopPlayback}
                    disabled={!isPlaying}
                    className="flex items-center gap-2 px-4 py-3 bg-gray-500 text-white font-semibold rounded-xl hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                    </svg>
                    Stop
                  </button>
                </div>
                
                <button
                  onClick={generatePattern}
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  {isGenerating ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                      </svg>
                      Generate New
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
          
          {/* Right panel - Pattern Visualization */}
          <div className="space-y-6">
            {/* Current Pattern Display */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Current Pattern</h2>
              <div className="space-y-3">
                {currentPattern.length > 0 ? (
                  <div className="grid grid-cols-4 gap-2">
                    {currentPattern.map((note, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg text-center text-sm font-medium transition-all duration-200 ${
                          activeNote === note && isPlaying
                            ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg scale-105'
                            : note
                            ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-white'
                            : 'bg-gray-50 text-gray-400 dark:bg-gray-800 dark:text-gray-500'
                        }`}
                      >
                        {note || '—'}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM15.657 6.343a1 1 0 011.414 0A9.972 9.972 0 0119 12a9.972 9.972 0 01-1.929 5.657 1 1 0 11-1.414-1.414A7.971 7.971 0 0017 12c0-2.21-.896-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 12a5.984 5.984 0 01-.757 2.828 1 1 0 11-1.415-1.656A3.989 3.989 0 0013 12a3.989 3.989 0 00-.172-1.172 1 1 0 010-1.657z" clipRule="evenodd" />
                    </svg>
                    <p>No pattern generated yet</p>
                    <p className="text-xs mt-1">Click "Generate New" to create a pattern</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Scale Information */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Scale Information</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
                    {SCALES[selectedScale]?.name || 'Unknown Scale'}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {SCALES[selectedScale]?.description || 'No description available'}
                  </p>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Notes in {chromaticNotes[selectedKey]}:</h4>
                  <div className="flex flex-wrap gap-2">
                    {getScaleNotes(selectedScale, selectedKey).map((note, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-medium rounded-full dark:bg-emerald-900/30 dark:text-emerald-200"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Ethiopian Pentatonic Music Generator • Celebrating the rich musical heritage of Ethiopia
          </p>
          <div className="flex justify-center space-x-4 mt-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <div className="w-3 h-3 rounded-full bg-rose-500"></div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default EthiopianMusicGenerator;