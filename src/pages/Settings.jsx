import { useEffect, useState } from 'react';
import { useApp, defaultSettings } from '../state.jsx';
import { canSpeak, getGermanVoices } from '../lib/speech.js';
import { PageHeader } from '../components.jsx';

export default function Settings() {
  const { settings, updateSettings, speak } = useApp();
  const [voices, setVoices] = useState(getGermanVoices);

  useEffect(() => {
    if (!canSpeak) return;
    const load = () => setVoices(getGermanVoices());
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);

  return (
    <>
      <PageHeader eyebrow="Einstellungen" title="Settings" lead="Make the trainer comfortable for you. Changes apply instantly and are remembered." />

      <form className="settings" onSubmit={(e) => e.preventDefault()}>
        <fieldset className="card">
          <legend>Display</legend>

          <div className="field">
            <span className="field-label" id="theme-label">Colour theme</span>
            <div className="segmented" role="radiogroup" aria-labelledby="theme-label">
              {[
                ['system', 'Match device'],
                ['light', 'Light'],
                ['dark', 'Dark'],
                ['contrast', 'High contrast'],
              ].map(([v, l]) => (
                <label key={v} className="seg-radio">
                  <input type="radio" name="theme" value={v} checked={settings.theme === v} onChange={() => updateSettings({ theme: v })} />
                  <span>{l}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="font-scale" className="field-label">
              Text size: <strong>{Math.round(settings.fontScale * 100)}%</strong>
            </label>
            <input
              id="font-scale"
              type="range"
              min="0.9"
              max="1.5"
              step="0.05"
              value={settings.fontScale}
              onChange={(e) => updateSettings({ fontScale: Number(e.target.value) })}
            />
          </div>

          <label className="check">
            <input type="checkbox" checked={settings.spacing} onChange={(e) => updateSettings({ spacing: e.target.checked })} />
            <span>
              <strong>Extra letter & line spacing</strong>
              <small>Easier reading, e.g. for dyslexia.</small>
            </span>
          </label>

          <label className="check">
            <input type="checkbox" checked={settings.reduceMotion} onChange={(e) => updateSettings({ reduceMotion: e.target.checked })} />
            <span>
              <strong>Reduce motion</strong>
              <small>Turns off animations. (Also follows your device setting.)</small>
            </span>
          </label>

          <label className="check">
            <input type="checkbox" checked={settings.showTranslations} onChange={(e) => updateSettings({ showTranslations: e.target.checked })} />
            <span>
              <strong>Show English translations in lessons</strong>
              <small>Turn off to challenge yourself.</small>
            </span>
          </label>
        </fieldset>

        <fieldset className="card">
          <legend>Audio</legend>
          {!canSpeak ? (
            <p className="notice">Your browser doesn’t support speech output.</p>
          ) : (
            <>
              <div className="field">
                <label htmlFor="voice" className="field-label">German voice</label>
                <select id="voice" value={settings.voiceURI} onChange={(e) => updateSettings({ voiceURI: e.target.value })}>
                  <option value="">Automatic</option>
                  {voices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
                  ))}
                </select>
                {voices.length === 0 && (
                  <p className="small muted">No German voice found on this device. Your system may need a German voice pack installed (Windows: Settings → Time & language → Speech).</p>
                )}
              </div>
              <div className="field">
                <label htmlFor="rate" className="field-label">
                  Speaking speed: <strong>{settings.speechRate.toFixed(2)}×</strong>
                </label>
                <input id="rate" type="range" min="0.5" max="1.2" step="0.05" value={settings.speechRate} onChange={(e) => updateSettings({ speechRate: Number(e.target.value) })} />
              </div>
              <button type="button" className="btn" onClick={() => speak('Hallo! Willkommen beim Deutschtraining.')}>
                🔊 Test voice
              </button>
            </>
          )}
        </fieldset>

        <fieldset className="card">
          <legend>Learning</legend>
          <div className="field">
            <span className="field-label" id="goal-label">Daily goal</span>
            <div className="segmented" role="radiogroup" aria-labelledby="goal-label">
              {[[30, 'Relaxed · 30 XP'], [50, 'Regular · 50 XP'], [100, 'Serious · 100 XP'], [200, 'Intense · 200 XP']].map(([v, l]) => (
                <label key={v} className="seg-radio">
                  <input type="radio" name="goal" value={v} checked={settings.dailyGoal === v} onChange={() => updateSettings({ dailyGoal: v })} />
                  <span>{l}</span>
                </label>
              ))}
            </div>
          </div>
        </fieldset>

        <button type="button" className="btn" onClick={() => updateSettings(defaultSettings)}>Restore default settings</button>
      </form>

      <section className="card shortcuts" aria-labelledby="kbd-h">
        <h2 id="kbd-h">Keyboard shortcuts</h2>
        <dl>
          <div><dt><kbd>Tab</kbd></dt><dd>Move between controls (a visible focus ring shows where you are)</dd></div>
          <div><dt><kbd>Space</kbd></dt><dd>Flashcards: show answer</dd></div>
          <div><dt><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd></dt><dd>Flashcards: Again / Good / Easy · Article game: der / die / das</dd></div>
          <div><dt><kbd>Enter</kbd></dt><dd>Submit a typed answer, then continue</dd></div>
        </dl>
      </section>
    </>
  );
}
