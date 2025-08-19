
import React, { useEffect, useRef, useState } from "react";

const messages = [
  { text: "" },
  { text: "What" },
  { text: "What a" },
  { text: "What a beautiful" },
  { text: "What a beautiful morning" },
  { text: "What a beautiful morning it" },
  { text: "What a beautiful morning it is!" },
  { text: "What a beautiful morning it is! The" },
  { text: "What a beautiful morning it is! The sun" },
  { text: "What a beautiful morning it is! The sun is" },
  { text: "What a beautiful morning it is! The sun is shining," },
  { text: "What a beautiful morning it is! The sun is shining, and" },
  { text: "What a beautiful morning it is! The sun is shining, and the" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies." },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now?" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air." },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day." },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the" },
  { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the weekend!" }
];

export default function SpeakLang() {
  const fullText = messages[messages.length - 1].text || ""; //Grabs the last message’s full text from our messages array.
  const [isPlaying, setIsPlaying] = useState(false); //keeps track of whether the speech is currently playing or paused.
  const [displayText, setDisplayText] = useState(""); //Holds the substring of fullText that is currently visible on the screen.
  const [charIndex, setCharIndex] = useState(0); //Tracks the number of characters currently displayed from the full text.

  const utteranceRef = useRef(null); //Stores the current SpeechSynthesisUtterance object, which represents the speech being spoken.
  const charTimerRef = useRef(null); //reference to the timer that controls this typing effect.
  const startOffsetRef = useRef(0); //Remembers the character position where the speech last paused or started.
  const voicesRef = useRef([]); //Stores the list of available speech synthesis voices fetched from the browser.

  //adjust characters-per-step speed here
  const CHAR_INTERVAL_MS = 60; // smaller = faster display; tweak as needed

  // Load voices early to avoid first-utterance lag
useEffect(() => {
  const voices = window.speechSynthesis.getVoices();
  if (voices?.length) {
    voicesRef.current = voices;
  }
}, []);

  // Keep the visible text synced to charIndex
  useEffect(() => {
    setDisplayText(fullText.slice(0, charIndex));
  }, [charIndex, fullText]);

  // Character animation timer (drives display). Start/stop based on isPlaying.
  useEffect(() => {
    if (isPlaying) {
      if (charTimerRef.current) clearInterval(charTimerRef.current);

      charTimerRef.current = setInterval(() => {
        setCharIndex((prev) => {
          if (prev >= fullText.length) {
            clearInterval(charTimerRef.current);
            charTimerRef.current = null;
            return prev;
          }
          return prev + 1;
        });
      }, CHAR_INTERVAL_MS);

      return () => {
        if (charTimerRef.current) {
          clearInterval(charTimerRef.current);
          charTimerRef.current = null;
        }
      };
    } else {
      if (charTimerRef.current) {
        clearInterval(charTimerRef.current);
        charTimerRef.current = null;
      }
    }
  }, [isPlaying, fullText]);

  // Create and speak utterance for remaining text starting at given index
 // This function starts speaking the text from a given position (default is current character index)
const createUtteranceAndSpeak = (startIndex = charIndex) => {
  // If the start position is beyond the end of the text, do nothing
  if (startIndex >= fullText.length) return;

  // Get the remaining part of the text from the start position
  const remainingText = fullText.slice(startIndex);

  // Create a new speech utterance for that remaining text
  const utter = new SpeechSynthesisUtterance(remainingText);

  // Remember where we started speaking from so we can keep track later
  startOffsetRef.current = startIndex;

  // If we have voices available, select the first one (you can customize this)
  if (voicesRef.current.length > 0) {
    utter.voice = voicesRef.current[0];
  }

  // Set the speed of the speech to normal
  utter.rate = 1;

  // Set the pitch of the speech to normal
  utter.pitch = 1;

  // This event triggers while speech is in progress, giving the position of spoken characters
  utter.onboundary = (ev) => {
    // If the event provides a character index
    if (typeof ev.charIndex === "number") {
      // Calculate the absolute position in the full text (accounting for start position)
      //So, absoluteIndex tells us the position of the currently spoken character relative to the entire full text, not just the substring.
      const absoluteIndex = startOffsetRef.current + ev.charIndex;

      // Update the displayed character index to sync text highlight with speech,
      // but only if this new position is ahead of the current one (to avoid going backward)
      setCharIndex((prev) => (absoluteIndex > prev ? absoluteIndex : prev));
    }
  };

  // When speech finishes completely
  utter.onend = () => {
    // Clear the current utterance as it's done
    utteranceRef.current = null;

    // Make sure all text is fully displayed
    setCharIndex(fullText.length);

    // Mark speech as stopped in our state
    setIsPlaying(false);
  };

  // If any error happens during speech
  utter.onerror = (err) => {
    // Log the error to console for debugging
    console.error("Speech error", err);

    // Clear the current utterance reference
    utteranceRef.current = null;

    // Mark speech as stopped so UI can update accordingly
    setIsPlaying(false);
  };

  // Save the current utterance object so we can control it later (pause, resume, cancel)
  utteranceRef.current = utter;

  // Tell the browser to start speaking the text
  window.speechSynthesis.speak(utter);
};


  // Toggle Play / Pause
  const handleToggle = () => {
    
  // If fully played and currently stopped, treat as replay
  if (charIndex >= fullText.length && !isPlaying) {
    setCharIndex(0);
    createUtteranceAndSpeak(0);
    setIsPlaying(true);
    return;
  }
    
    if (isPlaying) {
      setIsPlaying(false);
      try {
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
        }
      } catch {
        // ignore
      }
    } else {
      if (charIndex >= fullText.length) {
        setCharIndex(0);
        createUtteranceAndSpeak(0);
      } else {
        if (utteranceRef.current && window.speechSynthesis.paused) {
          try {
            window.speechSynthesis.resume();
            setIsPlaying(true);

          } catch {
            window.speechSynthesis.cancel();
            createUtteranceAndSpeak(charIndex);
            setIsPlaying(true);

          }
        } else if (!utteranceRef.current) {
          createUtteranceAndSpeak(charIndex);
          setIsPlaying(true);
        }
      }
      setIsPlaying(true);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (charTimerRef.current) clearInterval(charTimerRef.current);
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div >
      <div >
        <button onClick={handleToggle}>
          {charIndex >= fullText.length && !isPlaying
            ? "Replay"
            : isPlaying
            ? "Pause"
            : "Play"}
        </button>
        <div>
          {charIndex}/{fullText.length}
        </div>
      </div>

      <div>
        {displayText}
        {isPlaying && <span style={{ opacity: 0.8 }}>▌</span>}
      </div>
    </div>
  );
}
