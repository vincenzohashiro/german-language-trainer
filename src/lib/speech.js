export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

export function getGermanVoices() {
  if (!canSpeak) return [];
  return window.speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith('de'));
}

export function speak(text, { rate = 0.9, voiceURI = '' } = {}) {
  if (!canSpeak || !text) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  // Strip arrows/brackets used in teaching notes so they aren't read aloud.
  const utter = new SpeechSynthesisUtterance(text.replace(/[→…()]/g, ' '));
  utter.lang = 'de-DE';
  utter.rate = rate;
  const voices = getGermanVoices();
  const voice = voices.find((v) => v.voiceURI === voiceURI) || voices.find((v) => v.lang === 'de-DE') || voices[0];
  if (voice) utter.voice = voice;
  synth.speak(utter);
}
