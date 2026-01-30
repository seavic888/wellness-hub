import React, { useState, useEffect, useRef } from 'react';

// --- Icons ---
const Flame = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>;
const Timer = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="10" y1="2" x2="14" y2="2"/><line x1="12" y1="14" x2="15" y2="11"/><circle cx="12" cy="14" r="8"/></svg>;
const Trophy = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 22V18"/><path d="M14 22V18"/><path d="M18 4H6v7a6 6 0 0 0 12 0V4z"/></svg>;
const Shield = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const Users = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const Zap = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
const Play = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>;

// --- Mock Data ---
const challengeLog = [
  { id: 1, type: 'Horsestance', user: 'Wei Ming', value: '5:00 Hold', timestamp: '10 mins ago', intensity: 'Hard' },
  { id: 2, type: 'Squad Jumps', user: 'Alex T.', value: '20 Reps', timestamp: '1 hour ago', intensity: 'Explosive' },
  { id: 3, type: 'Resilience', user: 'Sarah K.', value: 'Converted Stress to Power', timestamp: '2 hours ago', intensity: 'Mental' },
];

const teamStats = [
  { name: 'Alex T.', horsestanceBest: '5:12', squadJumps: 45, status: 'Training' },
  { name: 'Sarah K.', horsestanceBest: '4:45', squadJumps: 30, status: 'Rest Day' },
  { name: 'Wei Ming', horsestanceBest: '6:30', squadJumps: 60, status: 'Live Now' },
];

const StatCard = ({ title, value, icon: Icon, colorClass, subtext }) => (
  <div className={`p-6 bg-white rounded-2xl shadow-sm border-l-4 ${colorClass} hover:shadow-md transition-all`}>
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{title}</span>
      <Icon className="w-5 h-5 text-gray-400" />
    </div>
    <div className="text-2xl font-bold text-gray-900">{value}</div>
    <p className="text-xs text-gray-500 mt-1">{subtext}</p>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const playerRef = useRef(null);

  // Load YouTube API
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
  }, []);

  // Initialize/Destroy Player
  useEffect(() => {
    if (showVideo && window.YT && window.YT.Player) {
      playerRef.current = new window.YT.Player('youtube-player', {
        videoId: 'jPhIXJUksy8', // Rolled back to original Horsestance video
        playerVars: {
          autoplay: 1,
          modestbranding: 1,
          rel: 0,
          origin: window.location.origin
        },
        events: {
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsActive(true);
            }
          }
        }
      });
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, [showVideo]);

  // Timer Logic
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    if (timeLeft === 0) setTimeLeft(60);
    setIsActive(!isActive);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans text-slate-900">
      <script src="https://cdn.tailwindcss.com"></script>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>

      <header className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <Flame className="text-orange-600 w-8 h-8" />
            STANCE & STRENGTH <span className="text-orange-600">/ HUB</span>
          </h1>
          <p className="text-slate-500 font-medium">Official IFrame Player API Edition.</p>
        </div>
        <div className="flex gap-2 bg-white p-1 rounded-xl shadow-sm border border-slate-100">
          {['dashboard', 'leaderboard', 'training'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === tab ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard title="Squad Daily Target" value="15:00 Holds" icon={Timer} colorClass="border-orange-500" subtext="85% of team goal reached" />
            <StatCard title="Leg Explosivity" value="+12% Avg" icon={Zap} colorClass="border-yellow-500" subtext="Compared to last week" />
            <StatCard title="Resilience Score" value="High" icon={Shield} colorClass="border-indigo-500" subtext="Mentally stronger" />
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <span className="bg-orange-600 text-[10px] font-black px-3 py-1 rounded-full uppercase mb-4 inline-block">Featured Technique</span>
              <h2 className="text-4xl font-black mb-2">THE HORSESTANCE (马步)</h2>
              <p className="text-slate-300 max-w-md mb-6 leading-relaxed">
                Start the video to auto-trigger the 1-min countdown. Synchronized training powered by YouTube API.
              </p>

              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap gap-4 items-center">
                  <button 
                    onClick={toggleTimer}
                    className={`${isActive ? 'bg-orange-600 animate-pulse' : 'bg-white text-slate-900'} px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-xl`}
                  >
                    <Timer className="w-4 h-4" />
                    {isActive ? 'Pause Timer' : timeLeft === 60 ? 'Start 1-Min Timer' : 'Resume Timer'}
                  </button>
                  <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 font-mono text-xl font-bold">
                    {formatTime(timeLeft)}
                  </div>
                  <button 
                    onClick={() => setShowVideo(!showVideo)}
                    className={`flex items-center gap-2 border ${showVideo ? 'bg-white text-slate-900 border-white' : 'border-slate-700 text-white'} px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg`}
                  >
                    <Play className={`w-4 h-4 ${showVideo ? 'fill-current' : ''}`} />
                    {showVideo ? 'Close Player' : 'Launch Trainer'}
                  </button>
                </div>

                {showVideo && (
                  <div className="w-full aspect-video rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-black animate-in fade-in slide-in-from-top-4 duration-500">
                    <div id="youtube-player" className="w-full h-full"></div>
                  </div>
                )}
              </div>
            </div>
            <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-orange-600 rounded-full blur-[120px] opacity-20"></div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-slate-400" />
              Squad Activity
            </h3>
            <div className="space-y-6">
              {challengeLog.map(log => (
                <div key={log.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${
                      log.type === 'Horsestance' ? 'bg-orange-100 text-orange-600' : 'bg-indigo-100 text-indigo-600'
                    }`}>
                      {log.user[0]}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{log.user}</p>
                      <p className="text-xs text-slate-500">{log.type} • {log.timestamp}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-slate-900">{log.value}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{log.intensity}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Leaders
            </h3>
            <div className="space-y-4">
              {teamStats.map((member, i) => (
                <div key={member.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-slate-300">#{i+1}</span>
                    <span className="font-bold text-slate-700">{member.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-slate-900 block">{member.horsestanceBest}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{member.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-6 text-white">
            <h3 className="text-lg font-extrabold mb-2 uppercase italic tracking-tighter">Hater Fuel</h3>
            <p className="text-sm text-orange-100 mb-4 opacity-80">"I know those haters out there can't even do half of what I do."</p>
            <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
              <input type="text" placeholder="Doubt target..." className="w-full bg-transparent border-b border-white/40 pb-2 text-sm placeholder:text-white/50 focus:outline-none" />
              <button className="mt-4 w-full bg-white text-orange-600 py-2 rounded-xl text-xs font-black uppercase">Ignite 20 Jumps</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;