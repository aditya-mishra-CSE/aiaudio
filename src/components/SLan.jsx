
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



// export default function SLan() {
//   const fullText = messages[messages.length - 1].text || ""; //Grabs the last message’s full text from our messages array.
//   const [isPlaying, setIsPlaying] = useState(false); //keeps track of whether the speech is currently playing or paused.
//   const [displayText, setDisplayText] = useState(""); //Holds the substring of fullText that is currently visible on the screen.
//   const [charIndex, setCharIndex] = useState(0); //Tracks the number of characters currently displayed from the full text.
//   const [voicesLoaded, setVoicesLoaded] = useState(false);


//   const utteranceRef = useRef(null); //Stores the current SpeechSynthesisUtterance object, which represents the speech being spoken.
//   const charTimerRef = useRef(null); //reference to the timer that controls this typing effect.
//   const startOffsetRef = useRef(0); //Remembers the character position where the speech last paused or started.
//   const voicesRef = useRef([]); //Stores the list of available speech synthesis voices fetched from the browser.

//   //adjust characters-per-step speed here
//   const CHAR_INTERVAL_MS = 60; // smaller = faster display; tweak as needed

//   // Load voices and update state when ready
//  useEffect(() => {
//     function loadVoices() {
//       const voices = window.speechSynthesis.getVoices();
//       if (voices.length > 0) {
//         voicesRef.current = voices;
//         setVoicesLoaded(true);
//         console.log("Voices loaded:", voices.map(v => `${v.name} (${v.lang})`));
//       }
//     }
//     loadVoices();
//     window.speechSynthesis.onvoiceschanged = loadVoices;
//   }, []);

//   // Keep the visible text synced to charIndex
//   useEffect(() => {
//     setDisplayText(fullText.slice(0, charIndex));
//   }, [charIndex, fullText]);

//   // Character animation timer (drives display). Start/stop based on isPlaying.
//   useEffect(() => {
//     if (isPlaying) {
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

//   // Detect language by unicode ranges
//   const detectLanguage = (text) => {
//     if (/[\u0900-\u097F]/.test(text)) return "hi-IN";   // Hindi (Devanagari)
//     if (/[\u0600-\u06FF]/.test(text)) return "ur-PK";   // Urdu (Arabic)
//     if (/[\u0980-\u09FF]/.test(text)) return "bn-IN";   // Bengali
//     return "en-IN"; // fallback to English Indian
//   };

//   const getVoiceForLanguage = (langCode) => {
//     return (
//       voicesRef.current.find((v) => v.lang === langCode) ||
//       voicesRef.current.find((v) => v.lang.startsWith(langCode.split("-")[0])) ||
//       voicesRef.current[0] ||
//       null
//     );
//   };

//   // Create and speak utterance for remaining text starting at given index
//  // This function starts speaking the text from a given position (default is current character index)
// const createUtteranceAndSpeak = (startIndex = charIndex) => {

//   if (!voicesLoaded) {
//       console.warn("Voices not loaded yet. Please wait.");
//       return;
//     }


//   // If the start position is beyond the end of the text, do nothing
//   if (startIndex >= fullText.length) return;

//  // Cancel any existing speech immediately (to avoid overlap)
//     window.speechSynthesis.cancel();
//     utteranceRef.current = null;

//   // Get the remaining part of the text from the start position
//   const remainingText = fullText.slice(startIndex);

//   // Create a new speech utterance for that remaining text
//   const utter = new SpeechSynthesisUtterance(remainingText);

//   // Remember where we started speaking from so we can keep track later
//   startOffsetRef.current = startIndex;

//    const lang = detectLanguage(remainingText);
//     const voice = getVoiceForLanguage(lang);
//     if (voice) {
//       utter.voice = voice;
//       utter.lang = voice.lang;
//       console.log("Speaking with voice:", voice.name, voice.lang, "Text sample:", remainingText.slice(0, 20));
//     } else {
//       console.log("No matching voice found, using default.");
//     }

//   // // If we have voices available, select the first one (you can customize this)
//   // if (voicesRef.current.length > 0) {
//   //   utter.voice = voicesRef.current[0];
//   // }

//   // Set the speed of the speech to normal
//   utter.rate = 1;

//   // Set the pitch of the speech to normal
//   utter.pitch = 1;

//   // This event triggers while speech is in progress, giving the position of spoken characters
//   utter.onboundary = (ev) => {
//     // If the event provides a character index
//     if (typeof ev.charIndex === "number") {
//       // Calculate the absolute position in the full text (accounting for start position)
//       //So, absoluteIndex tells us the position of the currently spoken character relative to the entire full text, not just the substring.
//       const absoluteIndex = startOffsetRef.current + ev.charIndex;

//       // Update the displayed character index to sync text highlight with speech,
//       // but only if this new position is ahead of the current one (to avoid going backward)
//       setCharIndex((prev) => (absoluteIndex > prev ? absoluteIndex : prev));
//     }
//   };

//   // When speech finishes completely
//   utter.onend = () => {
//     // Clear the current utterance as it's done
//     utteranceRef.current = null;

//     // Make sure all text is fully displayed
//     setCharIndex(fullText.length);

//     // Mark speech as stopped in our state
//     setIsPlaying(false);
//   };

//   // If any error happens during speech
//   utter.onerror = (err) => {
//     // Log the error to console for debugging
//     console.error("Speech error", err);

//     // Clear the current utterance reference
//     utteranceRef.current = null;

//     // Mark speech as stopped so UI can update accordingly
//     setIsPlaying(false);
//   };

//   // Save the current utterance object so we can control it later (pause, resume, cancel)
//   utteranceRef.current = utter;

//   // Tell the browser to start speaking the text
//   window.speechSynthesis.speak(utter);
// };


//   // Toggle Play / Pause
//   const handleToggle = () => {
//     if (!voicesLoaded) {
//       alert("Voices not loaded yet. Please wait a moment and try again.");
//       return;
//     }

//       // If fully played and currently stopped, treat as replay
//   if (charIndex >= fullText.length && !isPlaying) {
//     setCharIndex(0);
//     createUtteranceAndSpeak(0);
//     setIsPlaying(true);
//     return;
//   }
//     if (isPlaying) {
//       setIsPlaying(false);
//       try {
//         if (window.speechSynthesis.speaking) {
//           window.speechSynthesis.pause();
//         }
//       } catch {
//         // ignore
//       }
//     } else {
//       if (charIndex >= fullText.length) {
//         setCharIndex(0);
//         createUtteranceAndSpeak(0);
//       } else {
//         if (utteranceRef.current && window.speechSynthesis.paused) {
//           try {
//             window.speechSynthesis.resume();
//             setIsPlaying(true);

//           } catch {
//             window.speechSynthesis.cancel();
//             createUtteranceAndSpeak(charIndex);
//             setIsPlaying(true);
//           }
//         } else if (!utteranceRef.current) {
//           createUtteranceAndSpeak(charIndex);
//           setIsPlaying(true);
//         }
//       }
//       setIsPlaying(true);
//     }
//   };

  

//   // Cleanup on unmount
//   useEffect(() => {
//     return () => {
//       if (charTimerRef.current) clearInterval(charTimerRef.current);
//       if (window.speechSynthesis) {
//         window.speechSynthesis.cancel();
//       }
//     };
//   }, []);

//   return (
//     <div >
//       <div >
//         <button onClick={handleToggle}>
//           {charIndex >= fullText.length && !isPlaying
//             ? "Replay"
//             : isPlaying
//             ? "Pause"
//             : "Play"}
//         </button>
//         <div>
//           {charIndex}/{fullText.length}
//         </div>
//       </div>

//       <div>
//         {displayText}
//         {isPlaying && <span style={{ opacity: 0.8 }}>▌</span>}
//       </div>
//     </div>
//   );
// }

// const messages = [
//   { text: "" },
//   { text: "क्या" },
//   { text: "क्या" },
//   { text: "क्या सुंदर" },
//   { text: "क्या सुंदर सुबह" },
//   { text: "क्या सुंदर सुबह है" },
//   { text: "क्या सुंदर सुबह है!" },
//   { text: "क्या सुंदर सुबह है! सूरज" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है," },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें।" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा।" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ।" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि मौसम" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि मौसम अच्छा" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि मौसम अच्छा रहेगा।" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि मौसम अच्छा रहेगा। मैं" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि मौसम अच्छा रहेगा। मैं बहुत" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि मौसम अच्छा रहेगा। मैं बहुत उत्साहित" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि मौसम अच्छा रहेगा। मैं बहुत उत्साहित हूँ" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि मौसम अच्छा रहेगा। मैं बहुत उत्साहित हूँ इस" },
//   { text: "क्या सुंदर सुबह है! सूरज चमक रहा है, और पक्षी गा रहे हैं अपनी मधुर धुनें। क्या आप सहमत हैं कि पार्क में चलना बहुत अच्छा होगा। मैं बाहर जाना चाहता हूँ और ताजी हवा का आनंद लेना चाहता हूँ। मुझे उम्मीद है कि मौसम अच्छा रहेगा। मैं बहुत उत्साहित हूँ इस सप्ताहांत के लिए!" }
// ];

// const messages = [
//   { text: "" },
//   { text: "کیا" },
//   { text: "کیا" },
//   { text: "کتنا خوبصورت" },
//   { text: "کتنا خوبصورت صبح" },
//   { text: "کتنا خوبصورت صبح ہے" },
//   { text: "کتنا خوبصورت صبح ہے!" },
//   { text: "کتنا خوبصورت صبح ہے! سورج" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے،" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔ مجھے امید ہے کہ" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔ مجھے امید ہے کہ موسم" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔ مجھے امید ہے کہ موسم اچھا" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔ مجھے امید ہے کہ موسم اچھا رہے گا۔" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔ مجھے امید ہے کہ موسم اچھا رہے گا۔ میں" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔ مجھے امید ہے کہ موسم اچھا رہے گا۔ میں بہت" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔ مجھے امید ہے کہ موسم اچھا رہے گا۔ میں بہت پرجوش" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔ مجھے امید ہے کہ موسم اچھا رہے گا۔ میں بہت پرجوش ہوں" },
//   { text: "کتنا خوبصورت صبح ہے! سورج چمک رہا ہے، اور پرندے گا رہے ہیں اپنی میٹھی دھنیں۔ کیا آپ متفق ہیں کہ پارک میں چلنا بہت اچھا ہوگا۔ میں باہر جانا چاہتا ہوں اور تازہ ہوا کا لطف اٹھانا چاہتا ہوں۔ مجھے امید ہے کہ موسم اچھا رہے گا۔ میں بہت پرجوش ہوں اس ہفتے کے آخر کے لیے!" }
// ];


export default function SLan() {
  const fullText = messages[messages.length - 1].text || ""; // last message text
  const [isPlaying, setIsPlaying] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
const resumeIndexRef = useRef(0);

  const utteranceRef = useRef(null);
  const charTimerRef = useRef(null);
  const startOffsetRef = useRef(0);
  const voicesRef = useRef([]);
  const intentionalCancelRef = useRef(false); // marks cancels we trigger on purpose

  const CHAR_INTERVAL_MS = 60; // typing effect speed

  // Load voices and update state when ready
  useEffect(() => {
    function loadVoices() {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        voicesRef.current = voices;
        setVoicesLoaded(true);
        console.log("Voices loaded:", voices.map(v => `${v.name} (${v.lang})`));
      }
    }
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // Keep visible text synced to charIndex
  useEffect(() => {
    setDisplayText(fullText.slice(0, charIndex));
  }, [charIndex, fullText]);

  // Typing animation timer (driven by isPlaying)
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

  // Language detection
  const detectLanguage = (text) => {
    if (/[\u0900-\u097F]/.test(text)) return "hi-IN";   // Hindi (Devanagari)
    if (/[\u0600-\u06FF]/.test(text)) return "ur-PK";   // Urdu (Arabic)
    if (/[\u0980-\u09FF]/.test(text)) return "bn-IN";   // Bengali
    return "en-IN"; // fallback to English Indian
  };

  const getVoiceForLanguage = (langCode) => {
    return (
      voicesRef.current.find((v) => v.lang === langCode) ||
      voicesRef.current.find((v) => v.lang.startsWith(langCode.split("-")[0])) ||
      voicesRef.current[0] ||
      null
    );
  };

  const cancelSpeech = () => {
    if (!window.speechSynthesis) return;
    intentionalCancelRef.current = true;
    try {
      window.speechSynthesis.cancel();
    } finally {
      // leave the flag true until the next utterance starts
    }
  };

  // Create and speak utterance for remaining text starting at given index
  const createUtteranceAndSpeak = (startIndex = charIndex) => {
    if (!voicesLoaded) {
      console.warn("Voices not loaded yet. Please wait.");
      return;
    }

    if (!fullText || startIndex >= fullText.length) return;

    // Cancel any existing speech immediately (to avoid overlap)
    cancelSpeech();
    utteranceRef.current = null;

    const remainingText = fullText.slice(startIndex);
    const utter = new SpeechSynthesisUtterance(remainingText);

    startOffsetRef.current = startIndex;

    const lang = detectLanguage(remainingText);
    const voice = getVoiceForLanguage(lang);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
      console.log("Speaking with voice:", voice.name, voice.lang, "Text sample:", remainingText.slice(0, 20));
    } else {
      console.log("No matching voice found, using default.");
    }

    utter.rate = 1;
    utter.pitch = 1;

    utter.onstart = () => {
      // We are starting a new utterance; any prior cancel is in the past
      intentionalCancelRef.current = false;
      setIsPlaying(true);
    };

    utter.onboundary = (ev) => {
      if (typeof ev.charIndex === "number") {
        const absoluteIndex = startOffsetRef.current + ev.charIndex;
        resumeIndexRef.current = absoluteIndex; // 🧠 record resume position
        setCharIndex((prev) => (absoluteIndex > prev ? absoluteIndex : prev));
      }
    };

    utter.onend = () => {
      utteranceRef.current = null;
      setCharIndex(fullText.length);
      setIsPlaying(false);
    };

    utter.onerror = (err) => {
      // Ignore expected “interrupted” errors caused by our own cancel or restarts
      if (err?.error === "interrupted" && intentionalCancelRef.current) {
        return;
      }
      console.error("Speech error", err);
      utteranceRef.current = null;
      setIsPlaying(false);
    };

    utteranceRef.current = utter;
    window.speechSynthesis.speak(utter);
  };

 // Toggle Play / Pause
  // const handleToggle = () => {
  //   if (!voicesLoaded) {
  //     alert("Voices not loaded yet. Please wait a moment and try again.");
  //     return;
  //   }

  //   // If currently playing, pause
  //   if (isPlaying) {
  //     setIsPlaying(false);
  //     if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
  //       try {
  //         window.speechSynthesis.pause();
  //       } catch {
  //         // Fallback if pause not supported well
  //         cancelSpeech();
  //       }
  //     }
  //     return;
  //   }

  //   // Not playing
  //   // If fully played, replay from start
  //   if (charIndex >= fullText.length) {
  //     setCharIndex(0);
  //     createUtteranceAndSpeak(0);
  //     return;
  //   }

  //   // If paused and we still have an utterance, resume
  //   if (utteranceRef.current && window.speechSynthesis.paused) {
  //     try {
  //       window.speechSynthesis.resume();
  //       setIsPlaying(true);
  //       return;
  //     } catch {
  //       // Fallback: restart from current charIndex
  //       cancelSpeech();
  //       createUtteranceAndSpeak(charIndex);
  //       return;
  //     }
  //   }

  //   // Otherwise, start speaking from current charIndex
  //   createUtteranceAndSpeak(charIndex);
  // };

//   const handleToggle = () => {
//   if (!voicesLoaded) {
//     alert("Voices not loaded yet. Please wait a moment and try again.");
//     return;
//   }

//   // If currently playing, pause
//   if (isPlaying) {
//     setIsPlaying(false);
//     if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
//       try {
//         window.speechSynthesis.pause();
//       } catch {
//         cancelSpeech(); // fallback
//       }
//     }
//     return;
//   }

//   // Not playing
//   const resumeFrom = resumeIndexRef.current || charIndex;

//   if (charIndex >= fullText.length) {
//     setCharIndex(0);
//     createUtteranceAndSpeak(0); // replay from start
//     return;
//   }

//   if (utteranceRef.current && window.speechSynthesis.paused) {
//     try {
//       window.speechSynthesis.resume();
//       setIsPlaying(true);
//       return;
//     } catch {
//       cancelSpeech();
//       createUtteranceAndSpeak(resumeFrom);
//       setIsPlaying(true);
//       return;
//     }
//   }

//   // If paused & no active utterance, restart from last spoken index
//   createUtteranceAndSpeak(resumeFrom);
//   setIsPlaying(true);
// };


//start withremaining full word
const handleToggle = () => {
  if (!voicesLoaded) {
    alert("Voices not loaded yet. Please wait a moment and try again.");
    return;
  }

  // If currently playing, pause
  if (isPlaying) {
    setIsPlaying(false);
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      try {
        window.speechSynthesis.pause();
      } catch {
        cancelSpeech(); // fallback cancel
      }
    }
    return;
  }

  // --- Smart resume logic ---
  const rawResumeIndex = resumeIndexRef.current || charIndex;

  // Find the beginning of the current word (or next word) for smoother playback
  const getNextWordBoundaryIndex = (text, index) => {
    if (!text || index >= text.length) return index;

    // Skip forward any spaces
    while (index < text.length && text[index] === " ") index++;

    // Move back to find start of current word
    let start = index;
    while (start > 0 && text[start - 1] !== " ") {
      start--;
    }

    return start;
  };

  const cleanResumeIndex = getNextWordBoundaryIndex(fullText, rawResumeIndex);

  // If fully spoken, restart
  if (charIndex >= fullText.length) {
    setCharIndex(0);
    createUtteranceAndSpeak(0);
    return;
  }

  // If paused and utterance still exists, resume
  if (utteranceRef.current && window.speechSynthesis.paused) {
    try {
      window.speechSynthesis.resume();
      setIsPlaying(true);
      return;
    } catch {
      cancelSpeech();
      createUtteranceAndSpeak(cleanResumeIndex);
      setIsPlaying(true);
      return;
    }
  }

  // Otherwise, start from the cleaned word boundary
  createUtteranceAndSpeak(cleanResumeIndex);
  setIsPlaying(true);
};


//start with next full word
// const handleToggle = () => {
//   if (!voicesLoaded) {
//     alert("Voices not loaded yet. Please wait a moment and try again.");
//     return;
//   }

//   // If currently playing, pause the speech
//   if (isPlaying) {
//     setIsPlaying(false);
//     if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
//       try {
//         window.speechSynthesis.pause();
//       } catch {
//         cancelSpeech(); // fallback cancel
//       }
//     }
//     return;
//   }

//   // ✨ Smart resume logic: jump to the start of the *next* word
//   const rawResumeIndex = resumeIndexRef.current || charIndex;

//   const getNextFullWordStart = (text, index) => {
//     if (!text || index >= text.length) return index;

//     // Step 1: Skip current word
//     while (index < text.length && /\w/.test(text[index])) {
//       index++;
//     }

//     // Step 2: Skip trailing spaces or punctuation
//     while (index < text.length && /[\s.,;!?]/.test(text[index])) {
//       index++;
//     }

//     return index;
//   };

//   const cleanResumeIndex = getNextFullWordStart(fullText, rawResumeIndex);

//   // If fully played, restart from beginning
//   if (charIndex >= fullText.length) {
//     setCharIndex(0);
//     createUtteranceAndSpeak(0);
//     return;
//   }

//   // If paused and utterance still exists, try resuming
//   if (utteranceRef.current && window.speechSynthesis.paused) {
//     try {
//       window.speechSynthesis.resume();
//       setIsPlaying(true);
//       return;
//     } catch {
//       cancelSpeech();
//       createUtteranceAndSpeak(cleanResumeIndex);
//       setIsPlaying(true);
//       return;
//     }
//   }

//   // Else: resume fresh from next full word
//   createUtteranceAndSpeak(cleanResumeIndex);
//   setIsPlaying(true);
// };


  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (charTimerRef.current) clearInterval(charTimerRef.current);
      if (window.speechSynthesis) {
        cancelSpeech();
      }
    };
  }, []);

  return (
    <div>
      <div>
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
