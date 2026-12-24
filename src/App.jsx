import React, { useState, useRef } from 'react';
import { Scissors, Trash2 } from 'lucide-react';

const App = () => {
  // お題のデータ
  const themes = [
    { id: 'tako', start: 'た', end: 'こ', icon: '🐙' },
    { id: 'hashi', start: 'は', end: 'し', icon: '🥢' },
    { id: 'ari', start: 'あ', end: 'り', icon: '🐜' },
  ];

  const [currentTheme, setCurrentTheme] = useState(themes[0]);
  const [middleText, setMiddleText] = useState('');
  const [history, setHistory] = useState([]);
  const inputRef = useRef(null);

  // お題を変更したときの処理
  const handleThemeChange = (theme) => {
    setCurrentTheme(theme);
    setMiddleText('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // 言葉を完成させたときの処理
  const handleComplete = () => {
    if (!middleText.trim()) return;

    const newWord = {
      id: Date.now(),
      themeId: currentTheme.id,
      text: `${currentTheme.start}${middleText}${currentTheme.end}`,
      icon: currentTheme.icon
    };

    setHistory([newWord, ...history]);
    setMiddleText('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // エンターキーでの判定
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleComplete();
    }
  };

  // 履歴の削除
  const clearHistory = () => {
    if (window.confirm('つくった ことば を ぜんぶ けしますか？')) {
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 p-4 font-sans flex flex-col items-center">
      {/* ヘッダー */}
      <header className="mb-6 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-orange-500 tracking-wider mb-2 flex items-center justify-center gap-2">
          <Scissors className="text-orange-400" size={32} />
          はさみことば
          <Scissors className="text-orange-400" size={32} />
        </h1>
        <p className="text-gray-600 font-medium">あいだに もじを いれて ことばを つくろう！</p>
      </header>

      {/* お題選択エリア */}
      <div className="flex flex-wrap justify-center gap-3 mb-8 w-full max-w-2xl">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => handleThemeChange(theme)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xl font-bold transition-all shadow-md active:scale-95 ${currentTheme.id === theme.id
              ? 'bg-orange-400 text-white shadow-orange-200 ring-4 ring-orange-200'
              : 'bg-white text-gray-700 hover:bg-orange-50'
              }`}
          >
            <span>{theme.start} ◯ {theme.end}</span>
            <span className="text-2xl">{theme.icon}</span>
          </button>
        ))}
      </div>

      {/* メインの作業エリア */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 w-full max-w-2xl border-4 border-orange-100 relative overflow-hidden flex flex-col">
        {/* 背景の装飾 */}
        <div className="absolute top-[-20px] left-[-20px] text-8xl opacity-5 pointer-events-none">{currentTheme.icon}</div>
        <div className="absolute bottom-[-20px] right-[-20px] text-8xl opacity-5 pointer-events-none">{currentTheme.icon}</div>

        <div className="flex flex-col items-center justify-center gap-6 relative z-10 flex-grow py-4">
          {/* 最初の文字 */}
          <div className="w-24 h-24 bg-red-50 border-4 border-red-200 rounded-[2rem] flex items-center justify-center text-5xl font-bold text-gray-800 shadow-inner">
            {currentTheme.start}
          </div>

          {/* 入力エリア */}
          <div className="flex flex-col items-center">
            <input
              ref={inputRef}
              type="text"
              value={middleText}
              onChange={(e) => setMiddleText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="もじを いれる"
              className="w-64 h-24 text-center text-3xl md:text-4xl font-bold text-gray-800 bg-yellow-50 border-4 border-dashed border-yellow-400 rounded-2xl focus:outline-none focus:border-solid focus:ring-4 focus:ring-yellow-200 placeholder:text-2xl placeholder:text-gray-400 placeholder:font-normal shadow-inner transition-all tracking-widest"
              autoComplete="off"
            />
          </div>

          {/* 最後の文字 */}
          <div className="w-24 h-24 bg-blue-50 border-4 border-blue-200 rounded-[2rem] flex items-center justify-center text-5xl font-bold text-gray-800 shadow-inner">
            {currentTheme.end}
          </div>
        </div>

        <div className="mt-8 text-center relative z-10">
          <button
            onClick={handleComplete}
            disabled={!middleText.trim()}
            className={`px-10 py-4 rounded-full text-2xl font-bold text-white transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 mx-auto ${middleText.trim()
              ? 'bg-green-500 hover:bg-green-600 hover:shadow-green-300'
              : 'bg-gray-300 cursor-not-allowed shadow-none'
              }`}
          >
            できた！
          </button>
        </div>
      </div>

      {/* 履歴エリア */}
      <div className="w-full max-w-4xl bg-white/80 backdrop-blur-sm rounded-3xl shadow-md p-6 border-2 border-white flex-grow">
        <div className="flex justify-between items-center mb-6 border-b-2 border-gray-100 pb-4">
          <h2 className="text-2xl font-bold text-gray-700">つくった ことば</h2>
          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors"
            >
              <Trash2 size={16} />
              <span>ぜんぶ けす</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center text-gray-400 py-10 font-medium">
            まだ ことばが ないよ。うえで つくってみよう！
          </div>
        ) : (
          <div className="flex flex-wrap gap-6 justify-center md:justify-start">
            {history.map((item) => (
              <div
                key={item.id}
                className="bg-white border-2 border-gray-100 shadow-sm px-4 py-6 rounded-2xl text-3xl font-bold text-gray-800 flex items-center justify-center animate-in fade-in zoom-in duration-300 hover:shadow-md hover:-translate-y-1 transition-all tracking-widest"
                style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}
              >
                {/* 挟んだ文字だけ色を変えてハイライトする演出 */}
                <span>
                  {item.text.charAt(0)}
                  <span className="text-orange-500">{item.text.slice(1, -1)}</span>
                  {item.text.slice(-1)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
