import { pad3 } from "@/lib/utils";

export function ayahAudioUrl(surah: number, ayah: number): string {
  return `https://everyayah.com/data/Alafasy_128kbps/${pad3(surah)}${pad3(ayah)}.mp3`;
}

export function ayahAudioFallback(globalAyah: number): string {
  return `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${globalAyah}.mp3`;
}

export function speakArabic(text: string, rate = 0.72) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const ar =
    voices.find((v) => v.lang.startsWith("ar")) ??
    voices.find((v) => /arabic/i.test(v.name));
  if (ar) utter.voice = ar;
  utter.lang = ar?.lang ?? "ar-SA";
  utter.rate = rate;
  utter.pitch = 1;
  window.speechSynthesis.speak(utter);
}

export function stopSpeech() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
}
