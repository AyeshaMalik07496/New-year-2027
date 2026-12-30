// Midnight Memories V2 — small interactions only.
// Music is user-started; no audio plays automatically.
const musicButton = document.getElementById("musicToggle");
let audioContext = null, oscillator = null, gainNode = null, musicOn = false;
if (musicButton) {
  musicButton.addEventListener("click", async () => {
    try {
      if (!audioContext) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) { musicButton.textContent = "♫ Music unavailable"; return; }
        audioContext = new AudioCtx();
        gainNode = audioContext.createGain(); gainNode.gain.value = 0.025;
        oscillator = audioContext.createOscillator();
        oscillator.type = "sine"; oscillator.frequency.value = 261.63;
        oscillator.connect(gainNode); gainNode.connect(audioContext.destination);
        oscillator.start();
      }
      if (audioContext.state === "suspended") await audioContext.resume();
      musicOn = !musicOn;
      gainNode.gain.value = musicOn ? 0.025 : 0;
      musicButton.textContent = musicOn ? "♫ Music: On" : "♫ Music: Off";
    } catch (e) { musicButton.textContent = "♫ Tap to retry"; }
  });
}
const fireBtn = document.getElementById("fireworksBtn");
if (fireBtn) fireBtn.addEventListener("click", () => {
  const symbols = ["✦","✧","✺","❋","✷"];
  for (let i=0;i<34;i++) {
    const s=document.createElement("span"); s.className="spark";
    s.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    s.style.left=(10+Math.random()*80)+"vw"; s.style.top=(25+Math.random()*55)+"vh";
    s.style.setProperty("--x",(Math.random()*240-120)+"px");
    s.style.setProperty("--y",(Math.random()*-220-40)+"px");
    document.body.appendChild(s); setTimeout(()=>s.remove(),1500);
  }
});
const reactionButtons = document.querySelectorAll("[data-reaction]");
reactionButtons.forEach(btn => btn.addEventListener("click", async () => {
  const status = document.getElementById("reactionStatus");
  const reaction = btn.dataset.reaction;
  // No silent tracking: the page clearly tells visitors that their chosen reaction is shared.
  // Add Supabase URL/key and secure table policies before enabling cross-device collection.
  if (status) status.textContent = `Thank you for sharing: ${reaction}. Online private delivery is not connected yet.`;
  reactionButtons.forEach(b => b.disabled = true);
}));
