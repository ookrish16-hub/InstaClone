"use client";
import { createClient } from "@/app/lib/supabase/client";
import { useRouter } from "next/navigation";
import React, { useState } from 'react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Pacifico&display=swap');

  :root {
    --jet-black: #050505; 
    --cerulean-blue: #2a52be;
    --neon-rose: #f62681;
    --glass-bg: rgba(10, 10, 10, 0.55);
    --glass-border: rgba(255, 255, 255, 0.15);
    --text-main: #ffffff;
    --text-muted: #a0a0a0;
  }

  body {
    background-color: var(--jet-black);
    margin: 0;
    overflow: hidden;
  }

  .stars {
    position: absolute;
    width: 100%;
    height: 100%;
    background: transparent;
    z-index: 0;
  }
  .stars::after {
    content: "";
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background-image:
      radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 50px 160px, #ddd, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 90px 40px, #fff, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 130px 80px, #fff, rgba(0,0,0,0)),
      radial-gradient(2px 2px at 160px 120px, #ddd, rgba(0,0,0,0));
    background-repeat: repeat;
    background-size: 200px 200px;
    opacity: 0.5;
    animation: twinkle 4s infinite alternate;
  }
  @keyframes twinkle { 0% { opacity: 0.3; } 100% { opacity: 0.7; } }

  .gray-moon {
    position: absolute;
    top: 10%;
    right: 15%;
    width: 80px;
    height: 80px;
    background: radial-gradient(circle at 30% 30%, #ffffff, #a0a0a0, #555555);
    border-radius: 50%;
    box-shadow: 0 0 40px 10px rgba(200, 200, 200, 0.15), 0 0 100px 20px rgba(150, 150, 150, 0.1);
    z-index: 0;
  }

  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
    opacity: 0.6;
    mix-blend-mode: screen;
    animation: floatOrb 20s infinite alternate cubic-bezier(0.4, 0, 0.2, 1);
  }
  .orb-1 {
    background-color: var(--cerulean-blue);
    width: 45vw; height: 45vw;
    top: -10%; left: -10%;
  }
  .orb-2 {
    background-color: var(--neon-rose);
    width: 35vw; height: 35vw;
    bottom: -5%; right: -5%;
    animation-duration: 25s;
    animation-direction: alternate-reverse;
  }
  .orb-3 {
    background-color: #5b2abe;
    width: 40vw; height: 40vw;
    top: 30%; left: 30%;
    animation-duration: 30s;
    opacity: 0.4;
  }

  @keyframes floatOrb {
    0% { transform: translate(0, 0) scale(1) rotate(0deg); }
    33% { transform: translate(15vw, 15vh) scale(1.1) rotate(45deg); }
    66% { transform: translate(-10vw, 25vh) scale(0.9) rotate(-30deg); }
    100% { transform: translate(-20vw, -10vh) scale(1.2) rotate(15deg); }
  }

  .parallax-cityscape {
    position: absolute;
    bottom: 0; left: 0;
    width: 100vw; height: 35vh;
    z-index: 1;
    pointer-events: none;
    display: flex;
    align-items: flex-end;
  }
  .city-layer {
    position: absolute; bottom: 0; left: 0;
    width: 100%;
    background-size: 1200px 100%;
    background-repeat: repeat-x;
    background-position: 0 100%;
  }
  
  .layer-1 {
    height: 100%;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 200' preserveAspectRatio='none'%3E%3Cdefs%3E%3Cpattern id='w1' x='0' y='0' width='80' height='100' patternUnits='userSpaceOnUse'%3E%3Crect x='10' y='10' width='3' height='3' fill='%23ffaa00' opacity='0.4'/%3E%3Crect x='14' y='10' width='3' height='3' fill='%23ffaa00' opacity='0.4'/%3E%3Crect x='10' y='14' width='3' height='3' fill='%23ffaa00' opacity='0.4'/%3E%3Crect x='14' y='14' width='3' height='3' fill='%23ffaa00' opacity='0.4'/%3E%3Crect x='50' y='60' width='3' height='3' fill='%23ffaa00' opacity='0.15'/%3E%3Crect x='54' y='60' width='3' height='3' fill='%23ffaa00' opacity='0.15'/%3E%3Crect x='50' y='64' width='3' height='3' fill='%23ffaa00' opacity='0.15'/%3E%3Crect x='54' y='64' width='3' height='3' fill='%23ffaa00' opacity='0.15'/%3E%3C/pattern%3E%3C/defs%3E%3Cpath fill='%23070707' d='M0,200 L0,100 L50,100 L50,60 L120,60 L120,120 L200,120 L200,40 L280,40 L280,90 L350,90 L350,70 L420,70 L420,110 L500,110 L500,30 L580,30 L580,80 L650,80 L650,50 L720,50 L720,100 L800,100 L800,20 L880,20 L880,90 L950,90 L950,60 L1020,60 L1020,110 L1100,110 L1100,40 L1200,40 L1200,200 Z'/%3E%3Cpath fill='url(%23w1)' d='M0,200 L0,100 L50,100 L50,60 L120,60 L120,120 L200,120 L200,40 L280,40 L280,90 L350,90 L350,70 L420,70 L420,110 L500,110 L500,30 L580,30 L580,80 L650,80 L650,50 L720,50 L720,100 L800,100 L800,20 L880,20 L880,90 L950,90 L950,60 L1020,60 L1020,110 L1100,110 L1100,40 L1200,40 L1200,200 Z'/%3E%3C/svg%3E");
    animation: panCity 90s linear infinite;
    opacity: 0.95;
  }
  .layer-2 {
    height: 75%;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 200' preserveAspectRatio='none'%3E%3Cdefs%3E%3Cpattern id='w2' x='0' y='0' width='90' height='110' patternUnits='userSpaceOnUse'%3E%3Crect x='20' y='25' width='4' height='4' fill='%23ffaa00' opacity='0.25'/%3E%3Crect x='26' y='25' width='4' height='4' fill='%23ffaa00' opacity='0.25'/%3E%3Crect x='20' y='31' width='4' height='4' fill='%23ffaa00' opacity='0.25'/%3E%3Crect x='26' y='31' width='4' height='4' fill='%23ffaa00' opacity='0.25'/%3E%3Crect x='65' y='75' width='4' height='4' fill='%23ffaa00' opacity='0.3'/%3E%3Crect x='71' y='75' width='4' height='4' fill='%23ffaa00' opacity='0.3'/%3E%3Crect x='65' y='81' width='4' height='4' fill='%23ffaa00' opacity='0.3'/%3E%3Crect x='71' y='81' width='4' height='4' fill='%23ffaa00' opacity='0.3'/%3E%3C/pattern%3E%3C/defs%3E%3Cpath fill='%23050505' d='M0,200 L0,150 L30,150 L30,90 L80,90 L80,140 L140,140 L140,70 L190,70 L190,130 L250,130 L250,50 L300,50 L300,120 L370,120 L370,80 L430,80 L430,140 L490,140 L490,60 L540,60 L540,110 L610,110 L610,40 L660,40 L660,120 L730,120 L730,70 L790,70 L790,130 L850,130 L850,50 L910,50 L910,110 L980,110 L980,80 L1040,80 L1040,140 L1110,140 L1110,60 L1200,60 L1200,200 Z'/%3E%3Cpath fill='url(%23w2)' d='M0,200 L0,150 L30,150 L30,90 L80,90 L80,140 L140,140 L140,70 L190,70 L190,130 L250,130 L250,50 L300,50 L300,120 L370,120 L370,80 L430,80 L430,140 L490,140 L490,60 L540,60 L540,110 L610,110 L610,40 L660,40 L660,120 L730,120 L730,70 L790,70 L790,130 L850,130 L850,50 L910,50 L910,110 L980,110 L980,80 L1040,80 L1040,140 L1110,140 L1110,60 L1200,60 L1200,200 Z'/%3E%3C/svg%3E");
    animation: panCity 60s linear infinite;
  }
  .layer-3 {
    height: 50%;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 200' preserveAspectRatio='none'%3E%3Cdefs%3E%3Cpattern id='w3' x='0' y='0' width='100' height='120' patternUnits='userSpaceOnUse'%3E%3Crect x='30' y='40' width='3' height='3' fill='%23ffaa00' opacity='0.1'/%3E%3Crect x='35' y='40' width='3' height='3' fill='%23ffaa00' opacity='0.1'/%3E%3Crect x='30' y='45' width='3' height='3' fill='%23ffaa00' opacity='0.1'/%3E%3Crect x='35' y='45' width='3' height='3' fill='%23ffaa00' opacity='0.1'/%3E%3Crect x='80' y='95' width='3' height='3' fill='%23ffaa00' opacity='0.15'/%3E%3Crect x='85' y='95' width='3' height='3' fill='%23ffaa00' opacity='0.15'/%3E%3Crect x='80' y='100' width='3' height='3' fill='%23ffaa00' opacity='0.15'/%3E%3Crect x='85' y='100' width='3' height='3' fill='%23ffaa00' opacity='0.15'/%3E%3C/pattern%3E%3C/defs%3E%3Cpath fill='%23000' d='M0,200 L0,170 L40,170 L40,130 L90,130 L90,160 L160,160 L160,110 L220,110 L220,150 L280,150 L280,100 L340,100 L340,180 L400,180 L400,120 L470,120 L470,160 L530,160 L530,90 L600,90 L600,170 L670,170 L670,130 L740,130 L740,150 L810,150 L810,110 L880,110 L880,160 L940,160 L940,120 L1010,120 L1010,170 L1080,170 L1080,100 L1150,100 L1150,180 L1200,180 L1200,200 Z'/%3E%3Cpath fill='url(%23w3)' d='M0,200 L0,170 L40,170 L40,130 L90,130 L90,160 L160,160 L160,110 L220,110 L220,150 L280,150 L280,100 L340,100 L340,180 L400,180 L400,120 L470,120 L470,160 L530,160 L530,90 L600,90 L600,170 L670,170 L670,130 L740,130 L740,150 L810,150 L810,110 L880,110 L880,160 L940,160 L940,120 L1010,120 L1010,170 L1080,170 L1080,100 L1150,100 L1150,180 L1200,180 L1200,200 Z'/%3E%3C/svg%3E");
    animation: panCity 35s linear infinite;
    filter: drop-shadow(0 -2px 5px rgba(42, 82, 190, 0.3));
  }
  @keyframes panCity {
    0% { background-position: 0 100%; }
    100% { background-position: -1200px 100%; }
  }

  .input-group {
    position: relative;
    width: 100%;
    margin-bottom: 1.1rem;
    display: flex;
    justify-content: center;
  }
  .input-group input {
    width: 100%;
    padding: 1rem 1rem 0.5rem 1rem;
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    color: white;
    font-size: 0.9rem;
    outline: none;
    transition: all 0.3s ease;
    text-align: center; 
  }
  .input-group input:focus {
    border-color: var(--cerulean-blue);
    background: rgba(0, 0, 0, 0.6);
    box-shadow: 0 0 12px rgba(42, 82, 190, 0.6), inset 0 0 5px rgba(246, 38, 129, 0.3);
  }
  .input-group label {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 100%;
    text-align: center;
    transform: translate(-50%, -50%);
    color: var(--text-muted);
    font-size: 0.9rem;
    pointer-events: none;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .input-group input:focus ~ label,
  .input-group input:not(:placeholder-shown) ~ label {
    top: 0.4rem;
    transform: translate(-50%, 0);
    font-size: 0.7rem;
    color: var(--neon-rose);
    text-shadow: 0 0 5px rgba(246, 38, 129, 0.3);
  }

  @keyframes pulseGlow {
    0% { box-shadow: 0 4px 15px rgba(42, 82, 190, 0.4), 0 4px 15px rgba(246, 38, 129, 0.2); }
    50% { box-shadow: 0 4px 25px rgba(42, 82, 190, 0.7), 0 4px 25px rgba(246, 38, 129, 0.6); }
    100% { box-shadow: 0 4px 15px rgba(42, 82, 190, 0.4), 0 4px 15px rgba(246, 38, 129, 0.2); }
  }
  .btn-primary {
    width: 100%;
    padding: 0.875rem;
    border-radius: 12px;
    border: none;
    background: linear-gradient(135deg, var(--cerulean-blue), var(--neon-rose));
    color: white;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: transform 0.2s ease, filter 0.2s ease;
    box-shadow: 0 4px 15px rgba(42, 82, 190, 0.3);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .btn-primary:hover:not(:disabled) {
    transform: translateY(-2px) scale(1.02);
    animation: pulseGlow 2s infinite;
    filter: brightness(1.1);
  }
  .btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .perspective-container {
    perspective: 1200px;
  }
  .flip-wrap {
    transform-style: preserve-3d;
    transition: transform 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55), height 0.6s ease-in-out;
  }
  .is-flipped {
    transform: rotateY(180deg);
  }
  .card-face {
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }
  .card-back {
    transform: rotateY(180deg);
  }

  .divider {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    color: var(--text-muted);
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 500;
    margin: 1.25rem 0;
  }
  .divider::before, .divider::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  .divider::before { margin-right: 1rem; }
  .divider::after { margin-left: 1rem; }
`;

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#2a52be">
    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
  </svg>
);

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [signupEmail, setSignupEmail] = useState('');
  const [signupFullName, setSignupFullName] = useState('');
  const [signupUsername, setSignupUsername] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const router = useRouter();
  const supabase = createClient();

  const toggleForm = () => {
    setErrorMsg(null);
    setIsLogin(!isLogin);
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPassword,
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else {
      router.push("/home");
      router.refresh();
    }
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const { data, error } = await supabase.auth.signUp({
      email: signupEmail,
      password: signupPassword,
      options: {
        data: {
          full_name: signupFullName,
          username: signupUsername,
        },
      },
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    } else {
      if (data.session) {
        router.push("/home");
        router.refresh();
      } else {
        setErrorMsg("Account created! Logging you in...");
        const { error: loginErr } = await supabase.auth.signInWithPassword({
          email: signupEmail,
          password: signupPassword,
        });

        if (!loginErr) {
          router.push("/home");
          router.refresh();
        } else {
          setLoading(false);
          setIsLogin(true);
        }
      }
    }
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden font-sans text-white">
      <style>{styles}</style>
      
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,#111_0%,#050505_100%)]">
        <div className="stars"></div>
        <div className="gray-moon"></div>
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="parallax-cityscape">
          <div className="city-layer layer-1"></div>
          <div className="city-layer layer-2"></div>
          <div className="city-layer layer-3"></div>
        </div>
      </div>
      
      <div className="relative z-10 w-full max-w-[420px] p-4 flex items-center justify-center perspective-container">
        <div 
          className={`relative w-full flip-wrap ${!isLogin ? 'is-flipped' : ''}`}
          style={{ height: isLogin ? '580px' : '740px' }}
        >
          {/* FRONT: LOGIN */}
          <div className="absolute top-0 left-0 w-full h-full card-face bg-[rgba(10,10,10,0.55)] backdrop-blur-2xl border border-[rgba(255,255,255,0.15)] rounded-3xl p-10 flex flex-col items-center justify-center text-center shadow-[0_30px_60px_rgba(0,0,0,0.6),0_0_15px_rgba(42,82,190,0.15),inset_0_1px_0_rgba(255,255,255,0.2),inset_0_0_20px_rgba(246,38,129,0.05)] overflow-hidden">
            <h1 className="text-4xl mb-6 w-full text-center" style={{ fontFamily: "'Pacifico', cursive", background: "linear-gradient(135deg, #ffffff 20%, #a0a0a0 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Instagram
            </h1>

            {errorMsg && isLogin && (
              <p className="mb-4 text-xs text-[#f62681] bg-red-500/10 border border-[#f62681]/30 p-2 rounded-lg w-full">
                {errorMsg}
              </p>
            )}

            <form onSubmit={handleLogin} className="w-full flex flex-col items-center">
              <div className="input-group">
                <input 
                  type="email" 
                  id="login-username" 
                  placeholder=" " 
                  required 
                  autoComplete="off" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
                <label htmlFor="login-username">Email address</label>
              </div>
              <div className="input-group">
                <input 
                  type="password" 
                  id="login-password" 
                  placeholder=" " 
                  required 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
                <label htmlFor="login-password">Password</label>
              </div>
              <button type="submit" disabled={loading} className="btn-primary mt-2">
                {loading ? "Logging in..." : "Log in"}
              </button>
              <div className="divider">or</div>
              <button type="button" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 hover:border-[#2a52be] transition-all mb-4">
                <FacebookIcon />
                Log in with Facebook
              </button>
              <a href="#" className="block w-full text-center text-sm text-[#2a52be] hover:text-[#5a7fee] transition-colors mb-6">
                Forgot password?
              </a>
              <div className="text-sm text-[#a0a0a0] w-full text-center mt-2">
                Don't have an account?{' '}
                <button type="button" onClick={toggleForm} className="text-[#f62681] font-semibold hover:text-[#ff529c] transition-all">
                  Sign up
                </button>
              </div>
            </form>
          </div>

          {/* BACK: SIGN UP */}
          <div className="absolute top-0 left-0 w-full h-full card-face card-back bg-[rgba(10,10,10,0.55)] backdrop-blur-2xl border border-[rgba(255,255,255,0.15)] rounded-3xl p-10 flex flex-col items-center justify-center text-center shadow-[0_30px_60px_rgba(0,0,0,0.6),0_0_15px_rgba(42,82,190,0.15),inset_0_1px_0_rgba(255,255,255,0.2),inset_0_0_20px_rgba(246,38,129,0.05)] overflow-hidden">
            <h1 className="text-4xl mb-3 w-full text-center" style={{ fontFamily: "'Pacifico', cursive", background: "linear-gradient(135deg, #ffffff 20%, #a0a0a0 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Instagram
            </h1>

            {errorMsg && !isLogin && (
              <p className="mb-3 text-xs text-[#f62681] bg-red-500/10 border border-[#f62681]/30 p-2 rounded-lg w-full">
                {errorMsg}
              </p>
            )}

            <form onSubmit={handleSignUp} className="w-full flex flex-col items-center">
              <p className="text-center text-sm text-[#a0a0a0] mb-4 font-medium">
                Sign up to see photos and videos from your friends.
              </p>
              <button type="button" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 hover:border-[#2a52be] transition-all mb-2">
                <FacebookIcon />
                Log in with Facebook
              </button>
              <div className="divider my-2">or</div>
              <div className="input-group">
                <input 
                  type="email" 
                  id="signup-email" 
                  placeholder=" " 
                  required 
                  autoComplete="off" 
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                />
                <label htmlFor="signup-email">Email Address</label>
              </div>
              <div className="input-group">
                <input 
                  type="text" 
                  id="signup-fullname" 
                  placeholder=" " 
                  required 
                  autoComplete="off" 
                  value={signupFullName}
                  onChange={(e) => setSignupFullName(e.target.value)}
                />
                <label htmlFor="signup-fullname">Full Name</label>
              </div>
              <div className="input-group">
                <input 
                  type="text" 
                  id="signup-username" 
                  placeholder=" " 
                  required 
                  autoComplete="off" 
                  value={signupUsername}
                  onChange={(e) => setSignupUsername(e.target.value)}
                />
                <label htmlFor="signup-username">Username</label>
              </div>
              <div className="input-group">
                <input 
                  type="password" 
                  id="signup-password" 
                  placeholder=" " 
                  required 
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                />
                <label htmlFor="signup-password">Password</label>
              </div>
              <p className="text-[0.7rem] text-[#a0a0a0] text-center mb-4 mt-1">
                By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.
              </p>
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? "Creating account..." : "Sign up"}
              </button>
              <div className="text-sm text-[#a0a0a0] w-full text-center mt-4">
                Have an account?{' '}
                <button type="button" onClick={toggleForm} className="text-[#f62681] font-semibold hover:text-[#ff529c] transition-all">
                  Log in
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}