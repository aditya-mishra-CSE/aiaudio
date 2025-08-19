// import React, { useEffect, useRef, useState } from "react";

// const messages = [
//   { text: "" },
//   { text: "What" },
//   { text: "What a" },
//   { text: "What a beautiful" },
//   { text: "What a beautiful morning" },
//   { text: "What a beautiful morning it" },
//   { text: "What a beautiful morning it is!" },
//   { text: "What a beautiful morning it is! The" },
//   { text: "What a beautiful morning it is! The sun" },
//   { text: "What a beautiful morning it is! The sun is" },
//   { text: "What a beautiful morning it is! The sun is shining," },
//   { text: "What a beautiful morning it is! The sun is shining, and" },
//   { text: "What a beautiful morning it is! The sun is shining, and the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies." },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now?" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air." },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day." },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the weekend!" }
// ];

// export default function Speaker() {
//   const fullText = messages[messages.length - 1].text || "";
//   const [isPlaying, setIsPlaying] = useState(false); // whether the speech is running.
//   const [displayText, setDisplayText] = useState(""); // text shown in UI (first charIndex characters).
//   const [charIndex, setCharIndex] = useState(0); //how many characters of fullText are currently visible.

//   const utteranceRef = useRef(null);
//   const charTimerRef = useRef(null); //Keeps track of the setTimeout or setInterval ID that is progressively displaying characters or words, so we can stop it on pause.
//   const startOffsetRef = useRef(0); //Stores the position in the text (in characters or words) where we left off when pausing, so we can resume from that exact spot.
//   const voicesRef = useRef([]); //Stores the available voices retrieved from speechSynthesis.getVoices() so we can use them later without re-fetching.
//   const boundarySupportedRef = useRef(true); //

//   // Configuration: adjust characters-per-step speed here
//   const CHAR_INTERVAL_MS = 60; // smaller = faster display; tweak as needed

//   // Load voices early to avoid first-utterance lag
//   useEffect(() => {
//     const load = () => {
//       const v = window.speechSynthesis.getVoices();
//       if (v?.length) {
//         voicesRef.current = v;
//       }
//     };
//     load();
//     // some browsers populate voices asynchronously
//     const onVoices = () => {
//       load();
//       window.speechSynthesis.removeEventListener("voiceschanged", onVoices);
//     };
//     window.speechSynthesis.addEventListener("voiceschanged", onVoices);

//     // check for boundary support quickly
//     try {
//       const testUt = new SpeechSynthesisUtterance("hi");
//       boundarySupportedRef.current = typeof testUt.onboundary === "object" || typeof testUt.onboundary === "function" || "onboundary" in testUt;
//     } catch (e) {
//       boundarySupportedRef.current = false;
//     }

//     return () => {
//       window.speechSynthesis.removeEventListener("voiceschanged", onVoices);
//     };
//   }, []);

//   // Keep the visible text synced to charIndex
//   useEffect(() => {
//     setDisplayText(fullText.slice(0, charIndex));
//   }, [charIndex, fullText]);

//   // Character animation timer (drives display). Start/stop based on isPlaying.
//   useEffect(() => {
//     if (isPlaying) {
//       // Clear previous if any
//       if (charTimerRef.current) clearInterval(charTimerRef.current);

//       charTimerRef.current = setInterval(() => {
//         setCharIndex((prev) => {
//           if (prev >= fullText.length) {
//             clearInterval(charTimerRef.current);
//             charTimerRef.current = null;
//             return prev;
//           }
//           return prev + 1;
//         });
//       }, CHAR_INTERVAL_MS);

//       return () => {
//         if (charTimerRef.current) {
//           clearInterval(charTimerRef.current);
//           charTimerRef.current = null;
//         }
//       };
//     } else {
//       if (charTimerRef.current) {
//         clearInterval(charTimerRef.current);
//         charTimerRef.current = null;
//       }
//     }
//   }, [isPlaying, fullText]);

//   // Create and speak utterance for remaining text starting at given index
//   const createUtteranceAndSpeak = (startIndex = charIndex) => {
//     // if nothing left to speak
//     if (startIndex >= fullText.length) return;

//     // Cancel any previous (but only if there's some leftover lingering utterance)
//     // We avoid cancelling an active utterance that we plan to resume; caller manages that.
//     // Build utterance for the REMAINING text
//     const remainingText = fullText.slice(startIndex);
//     const utter = new SpeechSynthesisUtterance(remainingText);
//     startOffsetRef.current = startIndex;

//     // pick a voice if available (optional)
//     if (voicesRef.current && voicesRef.current.length > 0) {
//       // choose first voice or pick a voice by name/lang if you prefer
//       utter.voice = voicesRef.current[0];
//     }

//     // optional tuning
//     utter.rate = 1;
//     utter.pitch = 1;

//     // boundary event helps keep the charIndex exactly aligned with spoken position
//     utter.onboundary = (ev) => {
//       // ev.charIndex is the position inside the utterance's text
//       if (typeof ev.charIndex === "number") {
//         const absoluteIndex = startOffsetRef.current + ev.charIndex;
//         // only move forward (avoid jumping back)
//         setCharIndex((prev) => (absoluteIndex > prev ? absoluteIndex : prev));
//       }
//     };

//     utter.onend = () => {
//       // finished speaking remaining text
//       utteranceRef.current = null;
//       // ensure display reaches full length
//       setCharIndex(fullText.length);
//       setIsPlaying(false);
//     };

//     utter.onerror = (err) => {
//       console.error("Speech error", err);
//       utteranceRef.current = null;
//       setIsPlaying(false);
//     };

//     utteranceRef.current = utter;
//     // speak
//     window.speechSynthesis.speak(utter);
//   };

//   // Toggle Play / Pause
//   const handleToggle = () => {
//     if (isPlaying) {
//       // Pause both display timer and speech
//       setIsPlaying(false);
//       try {
//         // If speaking, pause the utterance (works in modern browsers)
//         if (window.speechSynthesis.speaking) {
//           window.speechSynthesis.pause();
//         }
//       } catch (e) {
//         // ignore
//       }
//       // char timer cleared by effect
//     } else {
//       // PLAY: either resume existing utterance or create a new one
//       // If we've finished, restart from 0
//       if (charIndex >= fullText.length) {
//         setCharIndex(0);
//         // create new utterance starting from 0
//         // create utterance right away using explicit startIndex 0
//         createUtteranceAndSpeak(0);
//       } else {
//         // If an utterance was previously created and it's paused, resume it.
//         if (utteranceRef.current && window.speechSynthesis.paused) {
//           try {
//             window.speechSynthesis.resume();
//           } catch (e) {
//             // fallback: cancel and create new utterance from current index
//             window.speechSynthesis.cancel();
//             createUtteranceAndSpeak(charIndex);
//           }
//         } else if (!utteranceRef.current) {
//           // No existing utterance -> create a new utterance for the remaining text
//           createUtteranceAndSpeak(charIndex);
//         }
//       }

//       // start display char timer (effect will create interval)
//       setIsPlaying(true);
//     }
//   };

//   // Clean up on unmount
//   useEffect(() => {
//     return () => {
//       if (charTimerRef.current) clearInterval(charTimerRef.current);
//       if (window.speechSynthesis) {
//         window.speechSynthesis.cancel();
//       }
//     };
//   }, []);

//   return (
//     <div style={{ fontSize: "18px", padding: 24, lineHeight: 1.4, maxWidth: 900 }}>
//       <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
//         <button
//           onClick={handleToggle}
          
//         >
//           {isPlaying ? "Pause" : "Play"}
//         </button>

//         <div style={{ color: "#555" }}>
//           {charIndex}/{fullText.length}
//         </div>
//       </div>

//       <div>
//         {displayText}
//         {/* show a caret when playing */}
//         {isPlaying && <span style={{ opacity: 0.8 }}>▌</span>}
//       </div>

//     </div>
//   );
// }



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

export default function Speaker() {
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
          } catch {
            window.speechSynthesis.cancel();
            createUtteranceAndSpeak(charIndex);
          }
        } else if (!utteranceRef.current) {
          createUtteranceAndSpeak(charIndex);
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
        <button onClick={handleToggle}>{isPlaying ? "Pause" : "Play"}</button>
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
























// import React, { useState, useRef } from "react";

// const messages = [
//   { text: "" },
//   { text: "What" },
//   { text: "What a" },
//   { text: "What a beautiful" },
//   { text: "What a beautiful morning" },
//   { text: "What a beautiful morning it" },
//   { text: "What a beautiful morning it is!" },
//   { text: "What a beautiful morning it is! The" },
//   { text: "What a beautiful morning it is! The sun" },
//   { text: "What a beautiful morning it is! The sun is" },
//   { text: "What a beautiful morning it is! The sun is shining," },
//   { text: "What a beautiful morning it is! The sun is shining, and" },
//   { text: "What a beautiful morning it is! The sun is shining, and the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies." },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now?" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air." },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day." },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the weekend!" }
// ];

// export default function Speaker() {
//    const [playing, setPlaying] = useState(false);
//   const [displayText, setDisplayText] = useState("");
//   const [index, setIndex] = useState(0);
//   const timerRef = useRef(null);

//   const speak = (text) => {
//     speechSynthesis.cancel(); // stop ongoing speech
//     const utter = new SpeechSynthesisUtterance(text);
//     utter.rate = 1;
//     speechSynthesis.speak(utter);
//   };

//   const step = (startIndex) => {
//     let i = startIndex;
//     const loop = () => {
//       if (!playing || i >= messages.length) return;

//       const text = messages[i].text;
//       setDisplayText(text);

//       // Speak only if it's a completed sentence
//       if (/[.!?]$/.test(text)) {
//         speak(text);
//       }

//       i++;
//       setIndex(i);
//       timerRef.current = setTimeout(loop, 500); // typing speed
//     };
//     loop();
//   };

//   const togglePlay = () => {
//     if (playing) {
//       setPlaying(false);
//       clearTimeout(timerRef.current);
//       speechSynthesis.cancel();
//     } else {
//       setPlaying(true);
//       step(index);
//     }
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <div style={{ fontSize: 20, marginBottom: 20 }}>{displayText}</div>
//       <button onClick={togglePlay}>{playing ? "Pause" : "Play"}</button>
//     </div>
//   );
// }
