// import React, { useEffect, useRef } from "react";

// const Speak = () => {
//   const displayRef = useRef(null);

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

//   const displaySpeed = 100;

//   const speakSentenceBySentence = (text) => {
//     const sentences = text.match(/[^.!?\n]+[.!?\n]+|[^.!?\n]+$/g) || [text];
//     let sIndex = 0;

//     const speakNext = () => {
//       if (sIndex < sentences.length) {
//         const utter = new SpeechSynthesisUtterance(sentences[sIndex].trim());
//         utter.onend = () => {
//           sIndex++;
//           speakNext();
//         };
//         speechSynthesis.cancel();
//         speechSynthesis.speak(utter);
//       }
//     };

//     speakNext();
//   };

//   useEffect(() => {
//     let idx = 0;

//     const showNext = () => {
//       if (idx < messages.length) {
//         if (displayRef.current) {
//           displayRef.current.textContent = messages[idx].text;
//         }
//         idx++;
//         setTimeout(showNext, displaySpeed);
//       } else {
//         const finalText = messages[messages.length - 1].text;
//         speakSentenceBySentence(finalText);
//       }
//     };

//     showNext();
//   }, []);

//   return (
//     <div>
//       <h2>Streaming Text to Speech</h2>
//       <div ref={displayRef}></div>
//     </div>
//   );
// };

// export default Speak;

// import React, { useState, useEffect, useRef } from "react";

//   const messages = [
//     { text: "" },
//     { text: "What" },
//     { text: "What a" },
//     { text: "What a beautiful" },
//     { text: "What a beautiful morning" },
//     { text: "What a beautiful morning it" },
//     { text: "What a beautiful morning it is!" },
//     { text: "What a beautiful morning it is! The" },
//     { text: "What a beautiful morning it is! The sun" },
//     { text: "What a beautiful morning it is! The sun is" },
//     { text: "What a beautiful morning it is! The sun is shining," },
//     { text: "What a beautiful morning it is! The sun is shining, and" },
//     { text: "What a beautiful morning it is! The sun is shining, and the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies." },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now?" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air." },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day." },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the weekend!" }
//   ];

// export default function Speak() {
//   const [index, setIndex] = useState(0);
//   const [displayText, setDisplayText] = useState("");
//   const [started, setStarted] = useState(false);
//   const lastSpokenSentenceRef = useRef(""); // avoid repeating speech

//   // Function to speak a given sentence
//   const speak = (text) => {
//     const utterance = new SpeechSynthesisUtterance(text);
//     window.speechSynthesis.speak(utterance);
//     const abc = window.speechSynthesis.getVoices();
//     console.log(abc);
//     console.log(utterance);
//   };

//   useEffect(() => {
//     if (!started) return;
//     if (index < messages.length) {
//       const timer = setTimeout(() => {
//         const newText = messages[index].text;
//         setDisplayText(newText);

//         // Find the last full sentence from the text
//         const sentences = newText.match(/[^.!?]+[.!?]/g) || [];
//         const lastSentence = sentences[sentences.length - 1]?.trim();

//         // Speak only when we encounter a *new* full sentence
//         if (lastSentence && lastSentence !== lastSpokenSentenceRef.current) {
//           lastSpokenSentenceRef.current = lastSentence;
//           speak(lastSentence);
//         }

//         setIndex((prev) => prev + 1);
//       }, 300);

//       return () => clearTimeout(timer);
//     }
//   }, [index, started]);

//   return (
//     <div style={{ fontSize: "20px", padding: "20px" }}>
//       {!started ? (
//         <button onClick={() => setStarted(true)}>Start Speaking</button>
//       ) : (
//         displayText
//       )}
//     </div>
//   );
// }


// import React, { useState, useEffect, useRef } from "react";

// const messages = [
//   { text: "" },
//   { text: "What" },
//   { text: "What a" },
//   { text: "What a beautiful" },
//   { text: "What a beautiful morning" },
//   { text: "What a beautiful morning it is!" },
//   { text: "What a beautiful morning it is! The" },
//   { text: "What a beautiful morning it is! The sun" },
//   { text: "What a beautiful morning it is! The sun is shining," },
//   { text: "What a beautiful morning it is! The sun is shining, and" },
//   { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies." },
//   // ... keep all your other messages here
// ];

// export default function Speak() {
//   const [index, setIndex] = useState(0); // Current message index
//   const [displayText, setDisplayText] = useState("");
//   const [isPlaying, setIsPlaying] = useState(false); // Play/Pause state
//   const timerRef = useRef(null);
//   const utteranceRef = useRef(null); // store ongoing utterance

//   // Speak a given text
//   const speak = (text) => {
//     // If resuming from pause, resume speech
//     if (window.speechSynthesis.paused) {
//       window.speechSynthesis.resume();
//       return;
//     }
//     // Cancel any ongoing speech before starting new one
//     window.speechSynthesis.cancel();

//     utteranceRef.current = new SpeechSynthesisUtterance(text);
//     window.speechSynthesis.speak(utteranceRef.current);
//   };

//   // Main effect for progressive text + speech
//   useEffect(() => {
//     if (!isPlaying) {
//       clearTimeout(timerRef.current);
//       if (!window.speechSynthesis.paused) {
//         window.speechSynthesis.pause();
//       }
//       return;
//     }

//     if (index < messages.length) {
//       timerRef.current = setTimeout(() => {
//         const newText = messages[index].text;
//         setDisplayText(newText);

//         // Speak current text (not just sentences)
//         speak(newText);

//         setIndex((prev) => prev + 1);
//       }, 300);
//     }

//     return () => clearTimeout(timerRef.current);
//   }, [index, isPlaying]);

//   const handleToggle = () => {
//     if (isPlaying) {
//       // Pause
//       window.speechSynthesis.pause();
//       clearTimeout(timerRef.current);
//     } else {
//       // Resume
//       if (index >= messages.length) {
//         setIndex(0); // restart if finished
//       }
//       window.speechSynthesis.resume();
//     }
//     setIsPlaying((prev) => !prev);
//   };

//   return (
//     <div style={{ fontSize: "20px", padding: "20px" }}>
//       <button onClick={handleToggle}>
//         {isPlaying ? "Pause" : "Play"}
//       </button>
//       <div style={{ marginTop: "20px" }}>{displayText}</div>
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

export default function Speak() {
  const fullText = messages[messages.length - 1].text || "";
  const [isPlaying, setIsPlaying] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [charIndex, setCharIndex] = useState(0);


  const utteranceRef = useRef(null);
  const charTimerRef = useRef(null);
  const startOffsetRef = useRef(0);
  const voicesRef = useRef([]);
  const boundarySupportedRef = useRef(true);

  // Configuration: adjust characters-per-step speed here
  const CHAR_INTERVAL_MS = 60; // smaller = faster display; tweak as needed

  // Load voices early to avoid first-utterance lag
  useEffect(() => {
    const load = () => {
      const v = window.speechSynthesis.getVoices();
      if (v?.length) {
        voicesRef.current = v;
      }
    };
    load();
    // some browsers populate voices asynchronously
    const onVoices = () => {
      load();
      window.speechSynthesis.removeEventListener("voiceschanged", onVoices);
    };
    window.speechSynthesis.addEventListener("voiceschanged", onVoices);

    // check for boundary support quickly
    try {
      const testUt = new SpeechSynthesisUtterance("hi");
      boundarySupportedRef.current = typeof testUt.onboundary === "object" || typeof testUt.onboundary === "function" || "onboundary" in testUt;
    } catch (e) {
      boundarySupportedRef.current = false;
    }

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", onVoices);
    };
  }, []);

  // Keep the visible text synced to charIndex
  useEffect(() => {
    setDisplayText(fullText.slice(0, charIndex));
  }, [charIndex, fullText]);

  // Character animation timer (drives display). Start/stop based on isPlaying.
  useEffect(() => {
    if (isPlaying) {
      // Clear previous if any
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
  const createUtteranceAndSpeak = (startIndex = charIndex) => {
    // if nothing left to speak
    if (startIndex >= fullText.length) return;

    // Cancel any previous (but only if there's some leftover lingering utterance)
    // We avoid cancelling an active utterance that we plan to resume; caller manages that.
    // Build utterance for the REMAINING text
    const remainingText = fullText.slice(startIndex);
    const utter = new SpeechSynthesisUtterance(remainingText);
    startOffsetRef.current = startIndex;

    // pick a voice if available (optional)
    if (voicesRef.current && voicesRef.current.length > 0) {
      // choose first voice or pick a voice by name/lang if you prefer
      utter.voice = voicesRef.current[0];
    }

    // optional tuning
    utter.rate = 1;
    utter.pitch = 1;

    // boundary event helps keep the charIndex exactly aligned with spoken position
    utter.onboundary = (ev) => {
      // ev.charIndex is the position inside the utterance's text
      if (typeof ev.charIndex === "number") {
        const absoluteIndex = startOffsetRef.current + ev.charIndex;
        // only move forward (avoid jumping back)
        setCharIndex((prev) => (absoluteIndex > prev ? absoluteIndex : prev));
      }
    };

    utter.onend = () => {
      // finished speaking remaining text
      utteranceRef.current = null;
      // ensure display reaches full length
      setCharIndex(fullText.length);
      setIsPlaying(false);
    };

    utter.onerror = (err) => {
      console.error("Speech error", err);
      utteranceRef.current = null;
      setIsPlaying(false);
    };

    utteranceRef.current = utter;
    // speak
    window.speechSynthesis.speak(utter);
  };

  // Toggle Play / Pause
  const handleToggle = () => {
    if (isPlaying) {
      // Pause both display timer and speech
      setIsPlaying(false);
      try {
        // If speaking, pause the utterance (works in modern browsers)
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
        }
      } catch (e) {
        // ignore
      }
      // char timer cleared by effect
    } else {
      // PLAY: either resume existing utterance or create a new one
      // If we've finished, restart from 0
      if (charIndex >= fullText.length) {
        setCharIndex(0);
        // create new utterance starting from 0
        // create utterance right away using explicit startIndex 0
        createUtteranceAndSpeak(0);
      } else {
        // If an utterance was previously created and it's paused, resume it.
        if (utteranceRef.current && window.speechSynthesis.paused) {
          try {
            window.speechSynthesis.resume();
          } catch (e) {
            // fallback: cancel and create new utterance from current index
            window.speechSynthesis.cancel();
            createUtteranceAndSpeak(charIndex);
          }
        } else if (!utteranceRef.current) {
          // No existing utterance -> create a new utterance for the remaining text
          createUtteranceAndSpeak(charIndex);
        }
      }

      // start display char timer (effect will create interval)
      setIsPlaying(true);
    }
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (charTimerRef.current) clearInterval(charTimerRef.current);
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div style={{ fontSize: "18px", padding: 24, lineHeight: 1.4, maxWidth: 900 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button
          onClick={handleToggle}
          
        >
          {isPlaying ? "Pause" : "Play"}
        </button>

        <div style={{ color: "#555" }}>
          {charIndex}/{fullText.length}
        </div>
      </div>

      <div>
        {displayText}
        {/* show a caret when playing */}
        {isPlaying && <span style={{ opacity: 0.8 }}>▌</span>}
      </div>

    </div>
  );
}


// import React, { useState, useRef } from "react";

//   const messages = [
//     { text: "" },
//     { text: "What" },
//     { text: "What a" },
//     { text: "What a beautiful" },
//     { text: "What a beautiful morning" },
//     { text: "What a beautiful morning it" },
//     { text: "What a beautiful morning it is!" },
//     { text: "What a beautiful morning it is! The" },
//     { text: "What a beautiful morning it is! The sun" },
//     { text: "What a beautiful morning it is! The sun is" },
//     { text: "What a beautiful morning it is! The sun is shining," },
//     { text: "What a beautiful morning it is! The sun is shining, and" },
//     { text: "What a beautiful morning it is! The sun is shining, and the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies." },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now?" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air." },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day." },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the" },
//     { text: "What a beautiful morning it is! The sun is shining, and the birds are singing their sweet melodies. Don't you agree that a walk in the park would be perfect right now? I can't wait to get outside and enjoy the fresh air. I hope the weather stays this nice all day. I'm so excited for the weekend!" }
//   ];

// export default function Speak() {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [idx, setIdx] = useState(0);
//   const displayRef = useRef(null);
//   const timeoutRef = useRef(null);
//   const synth = useRef(window.speechSynthesis);
//   const utter = useRef(new SpeechSynthesisUtterance());

//   const speak = (text) => {
//     utter.current.text = text;
//     synth.current.speak(utter.current);
//   };

//   const step = () => {
//     if (idx < messages.length) {
//       displayRef.current.textContent = messages[idx].text;
//       if (idx === messages.length - 1 || messages[idx].text.endsWith("!")) {
//         speak(messages[idx].text);
//       }
//       timeoutRef.current = setTimeout(() => {
//         setIdx((prev) => prev + 1);
//       }, 300); // adjust speed
//     } else {
//       setIsPlaying(false);
//     }
//   };

//   React.useEffect(() => {
//     if (isPlaying) step();
//     return () => clearTimeout(timeoutRef.current);
//   }, [isPlaying, idx]);

//   const togglePlay = () => {
//     if (isPlaying) {
//       clearTimeout(timeoutRef.current);
//       synth.current.pause();
//       setIsPlaying(false);
//     } else {
//       synth.current.resume();
//       setIsPlaying(true);
//     }
//   };

//   return (
//     <div>
//       <div ref={displayRef} style={{ fontSize: "20px", margin: "20px" }} />
//       <button onClick={togglePlay}>
//         {isPlaying ? "Pause" : "Play"}
//       </button>
//     </div>
//   );
// }
