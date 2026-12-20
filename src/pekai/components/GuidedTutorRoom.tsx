import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Volume2, ChevronRight, RotateCcw, X, CheckCircle2, BookmarkPlus } from 'lucide-react';
import {
  GUIDED_STEPS,
  GUIDED_INTRO_FR,
  GUIDED_CLOSING_FR,
  GUIDED_KEY_PHRASES,
} from '../data/guidedInterview';
import type { SavedVocabularyItem, Scenario } from '../types';

// Modo sin clave (reto CEAR): tutor guiado que funciona solo en el navegador.
// - Habla con speechSynthesis (francés para explicar, español para la entrevista).
// - Escucha con SpeechRecognition/webkitSpeechRecognition si existe; si no,
//   el alumno escribe o toca una frase modelo. Sin APIs, sin claves, sin
//   registro y sin guardar datos personales.

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

function getRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  const ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return typeof ctor === 'function'
    ? (ctor as new () => SpeechRecognitionLike)
    : null;
}

function speak(text: string, lang: 'fr-FR' | 'es-ES') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.92;
  const voice = window.speechSynthesis
    .getVoices()
    .find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2)));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

interface Props {
  scenario: Scenario;
  onExit: () => void;
  onSaveVocabulary?: (item: Omit<SavedVocabularyItem, 'id' | 'savedAt'>) => void;
}

export function GuidedTutorRoom({ scenario, onExit, onSaveVocabulary }: Props) {
  const [started, setStarted] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [finished, setFinished] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const recognitionSupported = getRecognitionCtor() !== null;
  const step = GUIDED_STEPS[stepIndex];

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  }, []);

  useEffect(() => () => {
    stopListening();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [stopListening]);

  const startListening = () => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;
    const recognition = new Ctor();
    recognition.lang = 'es-ES';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? '')
        .join(' ')
        .trim();
      if (transcript) setAnswer(transcript);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const begin = () => {
    setStarted(true);
    speak(GUIDED_INTRO_FR, 'fr-FR');
  };

  const checkAnswer = () => {
    const normalized = answer.toLowerCase();
    const hit = step.keywords.some((keyword) => normalized.includes(keyword));
    setFeedback(
      hit
        ? '¡Muy bien! Très bien, c\'est une bonne réponse. Sigue así.'
        : 'Bien intentado. Écoute la phrase modèle, répète-la à voix haute et réessaie.',
    );
    speak(
      hit ? '¡Muy bien! Sigue así.' : 'Bien intentado. Repite la frase modelo.',
      'es-ES',
    );
  };

  const nextStep = () => {
    stopListening();
    setAnswer('');
    setFeedback(null);
    if (stepIndex + 1 >= GUIDED_STEPS.length) {
      setFinished(true);
      speak(GUIDED_CLOSING_FR, 'fr-FR');
    } else {
      setStepIndex(stepIndex + 1);
    }
  };

  const restart = () => {
    setStepIndex(0);
    setAnswer('');
    setFeedback(null);
    setFinished(false);
    setStarted(true);
    speak(GUIDED_INTRO_FR, 'fr-FR');
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">{scenario.title}</h2>
          <p className="text-xs text-stone-400">
            Práctica guiada sin clave · voz del navegador · sin registro
          </p>
        </div>
        <button
          onClick={onExit}
          className="flex items-center gap-1 rounded-lg border border-stone-800 px-3 py-1.5 text-xs text-stone-300 hover:bg-stone-900 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" /> Salir
        </button>
      </div>

      {!started ? (
        <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6 space-y-4">
          <p className="text-stone-200">{GUIDED_INTRO_FR}</p>
          <p className="text-sm text-stone-400">
            {recognitionSupported
              ? 'Tu navegador puede escucharte: responderás hablando en español.'
              : 'Tu navegador no tiene reconocimiento de voz: podrás escribir o tocar las frases modelo.'}
          </p>
          <button
            onClick={begin}
            className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3.5 font-bold text-stone-950 hover:scale-[1.01] transition-transform cursor-pointer"
          >
            Commencer · Empezar
          </button>
        </div>
      ) : finished ? (
        <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6 space-y-4">
          <div className="flex items-center gap-2 text-amber-300">
            <CheckCircle2 className="h-5 w-5" />
            <span className="font-bold">Entretien terminé · Entrevista terminada</span>
          </div>
          <p className="text-stone-200">{GUIDED_CLOSING_FR}</p>
          <div className="space-y-2">
            {GUIDED_KEY_PHRASES.map((phrase) => (
              <button
                key={phrase}
                onClick={() => speak(phrase, 'es-ES')}
                className="flex w-full items-center gap-2 rounded-lg border border-stone-800 bg-stone-950 px-3 py-2 text-left text-sm text-stone-100 hover:border-amber-500/50 cursor-pointer"
              >
                <Volume2 className="h-4 w-4 shrink-0 text-amber-400" />
                {phrase}
              </button>
            ))}
          </div>
          <button
            onClick={restart}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 font-bold text-stone-950 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" /> Recommencer · Repetir
          </button>
        </div>
      ) : (
        <>
          <div>
            <div className="flex justify-between text-xs text-stone-400">
              <span>
                Pregunta {stepIndex + 1} de {GUIDED_STEPS.length}
              </span>
              <span>A2 → B1</span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-stone-800">
              <div
                className="h-2 rounded-full bg-amber-500 transition-all"
                style={{ width: `${((stepIndex + 1) / GUIDED_STEPS.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-3">
            <button
              onClick={() => speak(step.tutorFr, 'fr-FR')}
              className="flex items-start gap-2 text-left text-stone-300 hover:text-white cursor-pointer"
            >
              <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>{step.tutorFr}</span>
            </button>
            <button
              onClick={() => speak(step.questionEs, 'es-ES')}
              className="flex items-start gap-2 text-left text-lg font-semibold text-white hover:text-amber-200 cursor-pointer"
            >
              <Volume2 className="mt-1 h-5 w-5 shrink-0 text-amber-400" />
              <span>{step.questionEs}</span>
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
              Frases modelo · toca para escuchar y usar
            </p>
            {step.modelPhrases.map((phrase) => (
              <button
                key={phrase}
                onClick={() => {
                  setAnswer(phrase);
                  speak(phrase, 'es-ES');
                }}
                className="flex w-full items-center gap-2 rounded-lg border border-stone-800 bg-stone-950 px-3 py-2 text-left text-sm text-stone-100 hover:border-amber-500/50 cursor-pointer"
              >
                <Volume2 className="h-4 w-4 shrink-0 text-amber-400" />
                {phrase}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <label htmlFor="guided-answer" className="text-xs font-semibold uppercase tracking-wide text-stone-400">
              Tu respuesta en español
            </label>
            <div className="flex gap-2">
              <textarea
                id="guided-answer"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                rows={2}
                placeholder="Escribe o habla tu respuesta…"
                className="flex-1 rounded-xl border border-stone-800 bg-stone-950 px-3 py-2 text-stone-100 placeholder:text-stone-500"
              />
              {recognitionSupported && (
                <button
                  onClick={listening ? stopListening : startListening}
                  aria-label={listening ? 'Dejar de escuchar' : 'Responder hablando'}
                  className={`flex w-14 shrink-0 items-center justify-center rounded-xl border cursor-pointer ${
                    listening
                      ? 'border-red-500 bg-red-500/20 text-red-300 animate-pulse'
                      : 'border-stone-800 bg-stone-900 text-amber-300 hover:border-amber-500/50'
                  }`}
                >
                  {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </button>
              )}
            </div>
            {listening && <p className="text-xs text-red-300">Escuchando… habla en español.</p>}
            {feedback && <p className="text-sm text-amber-200">{feedback}</p>}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={checkAnswer}
              disabled={!answer.trim()}
              className="rounded-xl border border-amber-500/50 px-4 py-2.5 text-sm font-semibold text-amber-300 disabled:opacity-40 cursor-pointer"
            >
              Comprobar respuesta
            </button>
            <button
              onClick={nextStep}
              className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-2.5 text-sm font-bold text-stone-950 cursor-pointer"
            >
              {stepIndex + 1 >= GUIDED_STEPS.length ? 'Terminar' : 'Siguiente pregunta'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-stone-800 bg-stone-900/40 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-stone-400">
              Vocabulario · vocabulaire
            </p>
            <ul className="space-y-1.5">
              {step.vocabulary.map((item) => (
                <li key={item.term} className="flex items-center justify-between gap-2 text-sm">
                  <button
                    onClick={() => speak(item.term, 'es-ES')}
                    className="flex items-center gap-2 text-left text-stone-100 hover:text-amber-200 cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>
                      <strong>{item.term}</strong>{' '}
                      <span className="text-stone-400">— {item.meaning}</span>
                    </span>
                  </button>
                  {onSaveVocabulary && (
                    <button
                      onClick={() =>
                        onSaveVocabulary({
                          term: item.term,
                          meaning: item.meaning,
                          language: 'Español',
                          example: step.modelPhrases[0] ?? '',
                        })
                      }
                      aria-label={`Guardar ${item.term} en la bóveda`}
                      className="shrink-0 rounded-md border border-stone-800 p-1.5 text-stone-300 hover:border-amber-500/50 cursor-pointer"
                    >
                      <BookmarkPlus className="h-3.5 w-3.5" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
