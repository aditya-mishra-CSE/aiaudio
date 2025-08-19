import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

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


const messages = [
  { text: "" },
  { text: "શું" },
  { text: "કેમ સુંદર" },
  { text: "કેમ સુંદર સવાર" },
  { text: "કેમ સુંદર સવાર છે" },
  { text: "કેમ સુંદર સવાર છે!" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે," },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન." },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્ક" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે." },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે." },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે. મને આશા છે કે" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે. મને આશા છે કે હવામાન" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે. મને આશા છે કે હવામાન સારું" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે. મને આશા છે કે હવામાન સારું રહેશે." },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે. મને આશા છે કે હવામાન સારું રહેશે. હું" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે. મને આશા છે કે હવામાન સારું રહેશે. હું ખુબ" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે. મને આશા છે કે હવામાન સારું રહેશે. હું ખુબ ઉત્સાહિત" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે. મને આશા છે કે હવામાન સારું રહેશે. હું ખુબ ઉત્સાહિત છું" },
  { text: "કેમ સુંદર સવાર છે! સૂર્ય ચમકી રહ્યો છે, અને પક્ષીઓ ગાઈ રહ્યા છે તેમની મીઠી ધૂન. શું તમે સહમત છો કે પાર્કમાં ચાલવું ખુબ સરસ હશે. હું બહાર જવું છું અને તાજી હવા માણવી છે. મને આશા છે કે હવામાન સારું રહેશે. હું ખુબ ઉત્સાહિત છું આ અઠવાડિયાના અંત માટે!" }
];

// const messages = [
//   { text: "" },
//   { text: "क्या" }, // Marathi script often shares some words with Hindi/Urdu; you can change if you want pure Marathi like "का"
//   { text: "किती सुंदर" },
//   { text: "किती सुंदर सकाळ" },
//   { text: "किती सुंदर सकाळ आहे" },
//   { text: "किती सुंदर सकाळ आहे!" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे," },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर." },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की पार्क" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की पार्कमध्ये" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की पार्कमध्ये चालणे" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की पार्कमध्ये चालणे छान" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की पार्कमध्ये चालणे छान असेल." },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की पार्कमध्ये चालणे छान असेल. मला" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की पार्कमध्ये चालणे छान असेल. मला बाहेर" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की पार्कमध्ये चालणे छान असेल. मला बाहेर जायचे" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. तुम्हाला वाटते का की पार्कमध्ये चालणे छान असेल. मला बाहेर जायचे आहे आणि" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे." },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे. मला आशा आहे की" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे. मला आशा आहे की हवामान" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे. मला आशा आहे की हवामान छान" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे. मला आशा आहे की हवामान छान असेल." },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे. मला आशा आहे की हवामान छान असेल. मी" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे. मला आशा आहे की हवामान छान असेल. मी फार" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे. मला आशा आहे की हवामान छान असेल. मी फार उत्साहित" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे. मला आशा आहे की हवामान छान असेल. मी फार उत्साहित आहे" },
//   { text: "किती सुंदर सकाळ आहे! सूर्य चमकत आहे, आणि पक्षी गात आहेत त्यांचे गोड सूर. मला बाहेर जायचे आहे आणि ताजी हवा अनुभवायची आहे. मला आशा आहे की हवामान छान असेल. मी फार उत्साहित आहे या आठवड्याच्या शेवटी!" }
// ];


export default function SpeLan() {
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
      if (/[\u0900-\u097F]/.test(text)) {
        if (text.includes("\u0933")) return "mr-IN"; // Marathi
        return "hi-IN"; // Hindi
      }
      if (/[\u0600-\u06FF]/.test(text)) return "ur-IN"; // Urdu
      if (/[\u0980-\u09FF]/.test(text)) return "bn-IN"; // Bengali
      if (/[\u0A80-\u0AFF]/.test(text)) return "gu-IN"; // Gujarati
      if (/[\u0B80-\u0BFF]/.test(text)) return "ta-IN"; // Tamil
      if (/[\u0C00-\u0C7F]/.test(text)) return "te-IN"; // Telugu
      return null; // No match
    };

  const getVoiceForLanguage = (langCode) => {
    return (
      voicesRef.current.find((v) => v.lang === langCode) ||
      voicesRef.current.find((v) => v.lang.startsWith(langCode.split("-")[0])) ||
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
      toast.error(`No voice available for detected language: ${lang}`, {
        position: "top-right",
        autoClose: 3000,
      });
      return; 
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

