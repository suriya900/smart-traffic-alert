
export const playNotificationSound = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = 'sine';
    // A pleasant "ding" sound (F5 to A5)
    oscillator.frequency.setValueAtTime(698.46, audioCtx.currentTime); // F5
    oscillator.frequency.exponentialRampToValueAtTime(880.00, audioCtx.currentTime + 0.1); // A5

    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);

    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 0.5);
    console.log("[VoiceService] Notification sound played.");
  } catch (e) {
    console.warn("Audio Context not supported or blocked by browser policy", e);
  }
};

export const speakAlert = (message: string) => {
  if ('speechSynthesis' in window) {
    console.log(`[VoiceService] Speaking: ${message}`);
    // Cancel any current speech to prioritize the new alert
    window.speechSynthesis.cancel();
    
    // Some browsers need a slight delay after cancel
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      
      // Select a default voice if available
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        // Try to find a nice English voice
        const preferredVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) || voices[0];
        utterance.voice = preferredVoice;
      }

      window.speechSynthesis.speak(utterance);
    }, 50);
  } else {
    console.warn("[VoiceService] Speech Synthesis not supported in this browser.");
  }
};
