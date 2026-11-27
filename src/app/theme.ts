// Same palette and glass look as the login page, plus the animations the app screens need.
export const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Pacifico&display=swap');

  :root {
    --jet-black: #050505;
    --cerulean-blue: #2a52be;
    --neon-rose: #f62681;
    --text-muted: #a0a0a0;
  }

  body {
    background-color: var(--jet-black);
    margin: 0;
    overflow: hidden;
  }

  .app-logo {
    font-family: 'Pacifico', cursive;
    background: linear-gradient(135deg, #ffffff 20%, #a0a0a0 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  /* --- Background --- */
  .app-stars {
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 50px 160px, #ddd, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 90px 40px, #fff, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 130px 80px, #fff, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 160px 120px, #ddd, rgba(0,0,0,0));
    background-size: 200px 200px;
    opacity: 0.4;
    animation: appTwinkle 4s infinite alternate;
  }
  @keyframes appTwinkle { 0% { opacity: 0.25; } 100% { opacity: 0.55; } }

  .app-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(110px);
    opacity: 0.45;
    mix-blend-mode: screen;
    animation: appFloatOrb 22s infinite alternate cubic-bezier(0.4, 0, 0.2, 1);
  }
  .app-orb-1 { background: var(--cerulean-blue); width: 45vw; height: 45vw; top: -12%; left: -10%; }
  .app-orb-2 { background: var(--neon-rose); width: 35vw; height: 35vw; bottom: -8%; right: -6%; animation-duration: 27s; animation-direction: alternate-reverse; }
  .app-orb-3 { background: #5b2abe; width: 38vw; height: 38vw; top: 35%; left: 35%; animation-duration: 32s; opacity: 0.3; }
  @keyframes appFloatOrb {
    0% { transform: translate(0, 0) scale(1) rotate(0deg); }
    33% { transform: translate(12vw, 10vh) scale(1.1) rotate(45deg); }
    66% { transform: translate(-8vw, 18vh) scale(0.9) rotate(-30deg); }
    100% { transform: translate(-15vw, -8vh) scale(1.2) rotate(15deg); }
  }

  /* --- Glass --- */
  .app-glass {
    background: rgba(10, 10, 10, 0.55);
    -webkit-backdrop-filter: blur(24px);
    backdrop-filter: blur(24px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  }
  /* Single-edge variants (sidebar, top bar, bottom bar). Defined after .app-glass so they win. */
  .app-edge-r { border-width: 0 1px 0 0; box-shadow: none; }
  .app-edge-b { border-width: 0 0 1px 0; box-shadow: none; }
  .app-edge-t { border-width: 1px 0 0 0; box-shadow: none; }
  .app-glass-soft {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  button.app-glass-soft:hover { background: rgba(255, 255, 255, 0.15); }
  .app-gradient { background: linear-gradient(135deg, #2a52be, #f62681); }
  .app-gradient-text {
    background: linear-gradient(135deg, #5a7fee, #f62681);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .app-glow:not(:disabled):hover { box-shadow: 0 4px 22px rgba(42, 82, 190, 0.55), 0 4px 22px rgba(246, 38, 129, 0.35); filter: brightness(1.08); }

  /* --- Inputs --- */
  .app-input {
    width: 100%;
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #fff;
    outline: none;
    transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
  }
  .app-input::placeholder { color: #8a8a8a; }
  .app-input:focus {
    border-color: var(--cerulean-blue);
    background: rgba(0, 0, 0, 0.6);
    box-shadow: 0 0 12px rgba(42, 82, 190, 0.55), inset 0 0 5px rgba(246, 38, 129, 0.25);
  }

  /* --- Scrollbars --- */
  .app-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
  .app-scroll::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.15); border-radius: 999px; }
  .app-scroll { scrollbar-width: thin; scrollbar-color: rgba(255, 255, 255, 0.15) transparent; }
  .app-noscroll { scrollbar-width: none; -ms-overflow-style: none; }
  .app-noscroll::-webkit-scrollbar { display: none; }

  /* --- Motion --- */
  @keyframes appHeartPop {
    0% { transform: scale(0); opacity: 0; }
    20% { transform: scale(1.35); opacity: 1; }
    55% { transform: scale(1); opacity: 1; }
    100% { transform: scale(1.15); opacity: 0; }
  }
  .app-heart-pop { animation: appHeartPop 0.85s ease forwards; }

  @keyframes appRingPulse {
    0% { transform: scale(1); opacity: 0.55; }
    100% { transform: scale(2.3); opacity: 0; }
  }
  .app-ring-pulse { animation: appRingPulse 2s ease-out infinite; }

  @keyframes appReelShift {
    0% { background-position: 0% 0%; }
    100% { background-position: 100% 100%; }
  }
  .app-reel-bg { background-size: 300% 300%; animation: appReelShift 9s ease-in-out infinite alternate; }
  .app-reel-bg[data-paused='true'] { animation-play-state: paused; }

  @keyframes appBlob {
    0% { transform: translate(0, 0) scale(1); }
    100% { transform: translate(18%, -12%) scale(1.25); }
  }
  .app-blob { animation: appBlob 7s ease-in-out infinite alternate; }
  .app-blob[data-paused='true'] { animation-play-state: paused; }

  @keyframes appFadeUp {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .app-fade-up { animation: appFadeUp 0.3s ease both; }

  @keyframes appFade { 0% { opacity: 0; } 100% { opacity: 1; } }
  .app-fade { animation: appFade 0.25s ease both; }

  @keyframes appTyping {
    0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
    30% { transform: translateY(-4px); opacity: 1; }
  }
  .app-typing-dot { animation: appTyping 1.2s infinite; }
  .app-typing-dot:nth-child(2) { animation-delay: 0.15s; }
  .app-typing-dot:nth-child(3) { animation-delay: 0.3s; }
`;
