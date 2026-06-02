import { useCallback, useEffect, useRef, useState } from "react";

// Thin wrappers around the browser Web Speech API.
// - Synthesis (speak) works in all modern browsers.
// - Recognition (listen) works in Chrome/Edge (webkitSpeechRecognition).

export function getSpeechSupport() {
  const synth = typeof window !== "undefined" && "speechSynthesis" in window;
  const Recognition =
    typeof window !== "undefined" &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);
  return { synth, recognition: !!Recognition, Recognition };
}

/** Speak text aloud with a chosen voice gender. Returns a `speak` fn + speaking state. */
export function useSpeaker() {
  const [speaking, setSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const pickVoice = useCallback(
    (gender) => {
      if (voices.length === 0) return null;
      const en = voices.filter((v) => v.lang?.startsWith("en"));
      const pool = en.length ? en : voices;
      // Heuristic name matching for a male/female timbre.
      const femaleHints = ["female", "samantha", "victoria", "zira", "susan", "karen", "moira", "tessa", "fiona"];
      const maleHints = ["male", "daniel", "david", "alex", "fred", "george", "mark", "guy"];
      const hints = gender === "male" ? maleHints : femaleHints;
      const match = pool.find((v) =>
        hints.some((h) => v.name.toLowerCase().includes(h))
      );
      // Fall back: alternate by index so the two genders at least differ.
      return match || pool[gender === "male" ? Math.min(1, pool.length - 1) : 0];
    },
    [voices]
  );

  const speak = useCallback(
    (text, gender = "female") =>
      new Promise((resolve) => {
        if (!("speechSynthesis" in window)) return resolve();
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const v = pickVoice(gender);
        if (v) u.voice = v;
        u.rate = 1;
        u.pitch = gender === "male" ? 0.9 : 1.1;
        u.onstart = () => setSpeaking(true);
        u.onend = () => {
          setSpeaking(false);
          resolve();
        };
        u.onerror = () => {
          setSpeaking(false);
          resolve();
        };
        window.speechSynthesis.speak(u);
      }),
    [pickVoice]
  );

  const stop = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  return { speak, stop, speaking, voicesReady: voices.length > 0 };
}

/** Listen to the mic and transcribe speech. Returns transcript + controls. */
export function useListener() {
  const { Recognition } = getSpeechSupport();
  const recRef = useRef(null);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interim, setInterim] = useState("");
  const [error, setError] = useState(null);
  const finalRef = useRef("");
  // Tracks user intent. The browser recognizer auto-stops after a short
  // silence; while this is true we transparently restart it so the mic
  // appears to stay on until the user actually presses stop.
  const wantRef = useRef(false);

  const start = useCallback(() => {
    if (!Recognition) {
      setError("unsupported");
      return;
    }
    // Resuming an existing session keeps the prior transcript.
    if (recRef.current) {
      finalRef.current = transcript ? transcript + " " : "";
    } else {
      finalRef.current = "";
    }
    setError(null);
    setInterim("");
    wantRef.current = true;

    const rec = new Recognition();
    rec.lang = "en-US";
    rec.continuous = true;
    rec.interimResults = true;

    rec.onresult = (e) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const chunk = e.results[i][0].transcript;
        if (e.results[i].isFinal) {
          finalRef.current += chunk + " ";
        } else {
          live += chunk;
        }
      }
      setTranscript(finalRef.current.trim());
      setInterim(live);
    };
    rec.onerror = (e) => {
      // "no-speech" and "aborted" are routine — don't surface them or kill
      // the session; onend will handle the restart.
      if (e.error && !["no-speech", "aborted"].includes(e.error)) {
        setError(e.error);
        wantRef.current = false;
        setListening(false);
      }
    };
    rec.onend = () => {
      setInterim("");
      // If the user still wants to listen, the recognizer just timed out on
      // silence — restart it. Otherwise, settle into the stopped state.
      if (wantRef.current) {
        try {
          rec.start();
          return;
        } catch {
          // Restart can fail if called too quickly; retry shortly.
          setTimeout(() => {
            if (wantRef.current) {
              try {
                rec.start();
              } catch {
                setListening(false);
              }
            }
          }, 250);
          return;
        }
      }
      setListening(false);
    };

    recRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      // start() throws if a recognizer is already running; that's fine.
      setListening(true);
    }
  }, [Recognition, transcript]);

  const stop = useCallback(() => {
    wantRef.current = false;
    recRef.current?.stop();
    setListening(false);
  }, []);

  const reset = useCallback(() => {
    wantRef.current = false;
    recRef.current?.abort?.();
    recRef.current = null;
    finalRef.current = "";
    setTranscript("");
    setInterim("");
    setError(null);
    setListening(false);
  }, []);

  useEffect(
    () => () => {
      wantRef.current = false;
      recRef.current?.abort?.();
    },
    []
  );

  return { start, stop, reset, listening, transcript, interim, error };
}
