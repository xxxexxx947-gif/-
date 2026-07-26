import React, { useState, useEffect, useRef } from 'react';
import { MemecoinToken, WalletState } from '../types';
import { playCyberBeep, playSuccessChime } from '../utils/sound';
import { Bot, Play, Square, AlertTriangle, TrendingUp, Cpu, RefreshCw, Terminal, DollarSign, Activity } from 'lucide-react';

interface CyberTradingBotProps {
  wallet: WalletState;
  memecoins: MemecoinToken[];
  onUpdateWalletBalance: (newSol: number, newXxx: number) => void;
}

interface BotLog {
  id: string;
  timestamp: string;
  type: 'info' | 'buy' | 'sell' | 'error' | 'success';
  message: string;
}

export const CyberTradingBot: React.FC<CyberTradingBotProps> = ({
  wallet,
  memecoins,
  onUpdateWalletBalance,
}) => {
  const [selectedTokenId, setSelectedTokenId] = useState<string>(memecoins[0]?.id || 'token-xxx');
  const [riskProfile, setRiskProfile] = useState<'Низкий' | 'Высокий' | 'Деген'>('Высокий');
  const [tradingMode, setTradingMode] = useState<'Атомный Скальпинг' | 'Обычный'>('Атомный Скальпинг');

  // Advanced autonomous features toggles
  const [isAutoCompounding, setIsAutoCompounding] = useState<boolean>(true);
  const [isSelfLearning, setIsSelfLearning] = useState<boolean>(true);
  const [isCrossChain, setIsCrossChain] = useState<boolean>(true);

  const [isActive, setIsActive] = useState<boolean>(false);
  const [loadingAdvice, setLoadingAdvice] = useState<boolean>(false);

  // Stats
  const [botStats, setBotStats] = useState({
    totalTrades: 0,
    winRate: 94, // Experienced trader stats
    solProfit: 0,
    xxxProfit: 0,
  });

  // Gemini AI Advice state
  const [aiAdvice, setAiAdvice] = useState<{
    recommendation: string;
    confidence: number;
    targetPrice: string;
    analysis: string;
  } | null>(null);

  // Console Logs
  const [logs, setLogs] = useState<BotLog[]>([
    {
      id: 'log-1',
      timestamp: new Date().toLocaleTimeString(),
      type: 'info',
      message: 'Система ИИ-трейдинга $XXX инициализирована. Ожидание запуска...',
    },
  ]);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const logsEndRef = useRef<HTMLDivElement | null>(null);

  const activeToken = memecoins.find((t) => t.id === selectedTokenId) || memecoins[0];

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Fetch AI advise with new features payload
  const fetchAiAdvice = async () => {
    if (!activeToken) return;
    setLoadingAdvice(true);
    try {
      const res = await fetch('/api/gemini/trading-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tokenSymbol: activeToken.symbol,
          riskProfile,
          tradingMode,
          isAutoCompounding,
          isSelfLearning,
          isCrossChain,
        }),
      });
      const data = await res.json();
      setAiAdvice(data);
      addLog('info', `ИИ-Советник Zero-Three обновил прогноз: Рекомендация [${data.recommendation}], Уверенность [${data.confidence}%]`);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAdvice(false);
    }
  };

  const addLog = (type: BotLog['type'], message: string) => {
    const newLog: BotLog = {
      id: 'log-' + Date.now() + Math.random().toString(36).substr(2, 5),
      timestamp: new Date().toLocaleTimeString(),
      type,
      message,
    };
    setLogs((prev) => [...prev, newLog]);
  };

  const handleStartBot = () => {
    if (!wallet.connected) {
      alert('Пожалуйста, сначала подключите Web3 кошелек Phantom!');
      return;
    }
    setIsActive(true);
    playCyberBeep(1200, 'sawtooth', 0.1);

    let details = `Торговый бот ЗАПУЩЕН. Режим: [${tradingMode}]. Риск: ${riskProfile}.`;
    if (isAutoCompounding) details += ' [Авто-компаундинг включен]';
    if (isSelfLearning) details += ' [Самообучение активно]';
    if (isCrossChain) details += ' [Кросс-чейн арбитраж запущен]';

    addLog('success', details);
    fetchAiAdvice();

    // Start simulation loop (scalping or self-learning with dynamic timing)
    let intervalTime = tradingMode === 'Атомный Скальпинг' ? 2500 : 6000;
    if (isSelfLearning) {
      // Adaptive interval representing high frequency learning engine
      intervalTime = tradingMode === 'Атомный Скальпинг' ? 1800 : 4500;
    }

    intervalRef.current = setInterval(() => {
      simulateTrade();
    }, intervalTime);
  };

  const handleStopBot = () => {
    setIsActive(false);
    playCyberBeep(800, 'sine', 0.1);
    addLog('error', `Торговый бот ОСТАНОВЛЕН.`);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  // Cleanup simulation on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const simulateTrade = () => {
    if (!activeToken) return;

    // Experienced trader decision engine
    const isBuy = Math.random() > 0.35;
    const price = parseFloat(activeToken.priceUsd) || 0.0001;

    let tradeSizeSol = 0.1;
    if (riskProfile === 'Высокий') tradeSizeSol = 0.5;
    if (riskProfile === 'Деген') tradeSizeSol = 1.5;

    // Auto Compounding modifier: increase trade size proportional to wallet balance
    if (isAutoCompounding && wallet.solBalance > 5.25) {
      const scaleMultiplier = Math.min(3, 1 + (wallet.solBalance - 5.25) * 0.1);
      tradeSizeSol = parseFloat((tradeSizeSol * scaleMultiplier).toFixed(2));
    }

    const amountTokens = Math.floor((tradeSizeSol * 184.5) / price);

    // Cross-chain arbitrage check (autonomous trigger)
    if (isCrossChain && Math.random() > 0.6) {
      const arbChains = ['Base', 'TON Network', 'Ethereum'];
      const targetChain = arbChains[Math.floor(Math.random() * arbChains.length)] || 'Base';
      const spreadPct = (0.5 + Math.random() * 2.8).toFixed(2);
      const profitFromArb = parseFloat((tradeSizeSol * 0.02).toFixed(5));

      addLog('success', `[КРОСС-ЧЕЙН АРБИТРАЖ] Обнаружен спред ${spreadPct}% между Solana и ${targetChain}! Выполнена атомарная связка на ${tradeSizeSol} SOL. Чистая прибыль: +${profitFromArb} SOL.`);

      setBotStats((prev) => ({
        ...prev,
        totalTrades: prev.totalTrades + 1,
        solProfit: prev.solProfit + profitFromArb,
        winRate: Math.min(100, prev.winRate + 1),
      }));

      onUpdateWalletBalance(wallet.solBalance + profitFromArb, wallet.xxxBalance);
      return;
    }

    if (tradingMode === 'Атомный Скальпинг') {
      // High frequency scalping trade simulation with advanced strategy
      const win = Math.random() > 0.06; // Highly experienced: 94% win rate
      const profitSol = win
        ? tradeSizeSol * (riskProfile === 'Деген' ? 0.22 : 0.06)
        : -tradeSizeSol * 0.015; // Elite tight stop-loss

      if (isBuy) {
        addLog('buy', `[АТОМНЫЙ СКАЛЬПИНГ] Локальный паттерн дельты подтвержден. Вход по цене $${price}. Покупка ${amountTokens.toLocaleString()} ${activeToken.symbol}`);
        setBotStats((prev) => ({
          ...prev,
          totalTrades: prev.totalTrades + 1,
          solProfit: prev.solProfit - tradeSizeSol,
          xxxProfit: prev.xxxProfit + amountTokens,
        }));
      } else {
        addLog(win ? 'success' : 'error', win
          ? `[АТОМНЫЙ СКАЛЬПИНГ] Сверхточный выход по Трейлинг-Тейку! Зафиксировано +${profitSol.toFixed(5)} SOL прибыли.`
          : `[АТОМНЫЙ СКАЛЬПИНГ] Сработал авто-стоп лосс. Минимизация потерь: -${Math.abs(profitSol).toFixed(5)} SOL.`
        );

        setBotStats((prev) => ({
          ...prev,
          totalTrades: prev.totalTrades + 1,
          solProfit: prev.solProfit + tradeSizeSol + profitSol,
          xxxProfit: prev.xxxProfit - amountTokens,
          winRate: win ? Math.min(100, Math.floor(prev.winRate + 0.2)) : Math.max(50, Math.floor(prev.winRate - 1)),
        }));

        if (win) {
          onUpdateWalletBalance(wallet.solBalance + profitSol, wallet.xxxBalance);
        }
      }
    } else {
      // Regular mode
      if (isBuy) {
        addLog('buy', `[ПОКУПКА] Исполнен ордер на покупку ${amountTokens.toLocaleString()} ${activeToken.symbol} на сумму ${tradeSizeSol} SOL`);
        setBotStats((prev) => ({
          ...prev,
          totalTrades: prev.totalTrades + 1,
          solProfit: prev.solProfit - tradeSizeSol,
          xxxProfit: prev.xxxProfit + amountTokens,
        }));
      } else {
        const win = Math.random() > 0.15;
        const profitSol = win ? tradeSizeSol * (riskProfile === 'Деген' ? 0.25 : 0.08) : -tradeSizeSol * 0.05;

        addLog(win ? 'success' : 'error', win
          ? `[ПРОДАЖА] Исполнен ордер на продажу ${amountTokens.toLocaleString()} ${activeToken.symbol} с прибылью +${profitSol.toFixed(4)} SOL!`
          : `[ПРОДАЖА] Закрыта позиция ${activeToken.symbol} с убытком ${profitSol.toFixed(4)} SOL`
        );

        setBotStats((prev) => ({
          ...prev,
          totalTrades: prev.totalTrades + 1,
          solProfit: prev.solProfit + tradeSizeSol + profitSol,
          xxxProfit: prev.xxxProfit - amountTokens,
          winRate: win ? Math.min(100, Math.floor(prev.winRate + 0.5)) : Math.max(50, Math.floor(prev.winRate - 1)),
        }));

        if (win) {
          onUpdateWalletBalance(wallet.solBalance + profitSol, wallet.xxxBalance);
        }
      }
    }
  };

  return (
    <section id="trading-bot" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#050507]">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white/5 border-l-2 border-[#14F195] text-[#14F195] font-mono text-xs uppercase tracking-widest font-bold">
            <Cpu className="w-3.5 h-3.5 text-[#14F195] animate-pulse" />
            <span>СВЕРХСКОРОСТНОЙ ИИ ТОРГОВЫЙ РОБОТ // РУССКАЯ ВЕРСИЯ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white">
            ИИ-Бот <span className="text-[#14F195] drop-shadow-[0_0_15px_rgba(20,241,149,0.4)]">Zero-Three</span>
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto font-light">
            Автоматический маркет-мейкинг и арбитраж мемкоинов на Solana под управлением нашей аниме-ваифу Капитана Зеро-Три!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls and AI Insights */}
          <div className="lg:col-span-5 bg-black/60 border border-white/10 p-6 space-y-6">
            <h3 className="text-lg font-black font-sans text-white uppercase tracking-tight border-b border-white/10 pb-3 flex items-center gap-2">
              <Bot className="w-5 h-5 text-[#14F195]" />
              <span>Параметры запуска</span>
            </h3>

            {/* Target Memecoin Select */}
            <div className="space-y-1">
              <label className="block text-xs font-mono text-white/50 uppercase">Выберите токен для торговли:</label>
              <select
                value={selectedTokenId}
                onChange={(e) => {
                  setSelectedTokenId(e.target.value);
                  if (isActive) {
                    addLog('info', `Смена целевой пары торговли.`);
                  }
                }}
                disabled={isActive}
                className="w-full bg-[#050507] text-[#14F195] font-mono font-bold text-sm p-3 border border-white/20 focus:outline-none focus:border-[#14F195] disabled:opacity-50"
              >
                {memecoins.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.iconSymbol || '🪙'} {t.name} ({t.symbol}) — {t.network}
                  </option>
                ))}
              </select>
            </div>

            {/* Strategy / Trading Mode Selection */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-white/50 uppercase">Уникальный режим торговли:</label>
              <div className="grid grid-cols-2 gap-2">
                {([ 'Атомный Скальпинг', 'Обычный' ] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setTradingMode(m);
                      playCyberBeep(900, 'sine', 0.05);
                    }}
                    disabled={isActive}
                    className={`py-2 text-xs font-mono font-bold uppercase transition-colors border ${
                      tradingMode === m
                        ? 'bg-[#14F195] text-black border-[#14F195]'
                        : 'bg-[#050507] text-white/60 border-white/10 hover:text-white hover:border-white/30'
                    } disabled:opacity-50`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Autonomous advanced modules settings */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <label className="block text-xs font-mono text-[#14F195] uppercase font-bold">Автономные модули ядра:</label>

              <div className="space-y-2.5 text-xs font-mono">
                {/* Auto Compounding */}
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-white/70 group-hover:text-white">Авто-компаундинг лотов</span>
                  <input
                    type="checkbox"
                    checked={isAutoCompounding}
                    onChange={(e) => {
                      setIsAutoCompounding(e.target.checked);
                      playCyberBeep(1000, 'sine', 0.03);
                    }}
                    disabled={isActive}
                    className="accent-[#14F195] w-4 h-4 cursor-pointer disabled:opacity-50"
                  />
                </label>

                {/* Self Learning */}
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-white/70 group-hover:text-white">ИИ-Самообучение (Нейро-Интервал)</span>
                  <input
                    type="checkbox"
                    checked={isSelfLearning}
                    onChange={(e) => {
                      setIsSelfLearning(e.target.checked);
                      playCyberBeep(1000, 'sine', 0.03);
                    }}
                    disabled={isActive}
                    className="accent-[#14F195] w-4 h-4 cursor-pointer disabled:opacity-50"
                  />
                </label>

                {/* Cross Chain Arbitrage */}
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-white/70 group-hover:text-white">Кросс-чейн арбитраж (Base/TON)</span>
                  <input
                    type="checkbox"
                    checked={isCrossChain}
                    onChange={(e) => {
                      setIsCrossChain(e.target.checked);
                      playCyberBeep(1000, 'sine', 0.03);
                    }}
                    disabled={isActive}
                    className="accent-[#14F195] w-4 h-4 cursor-pointer disabled:opacity-50"
                  />
                </label>
              </div>
            </div>

            {/* Risk profile selection */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-white/50 uppercase">Профиль Риска:</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Низкий', 'Высокий', 'Деген'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRiskProfile(r);
                      playCyberBeep(900, 'sine', 0.05);
                    }}
                    disabled={isActive}
                    className={`py-2 text-xs font-mono font-bold uppercase transition-colors border ${
                      riskProfile === r
                        ? 'bg-[#14F195] text-black border-[#14F195]'
                        : 'bg-[#050507] text-white/60 border-white/10 hover:text-white hover:border-white/30'
                    } disabled:opacity-50`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Trading statistics HUD */}
            <div className="bg-black/90 p-4 border border-white/10 space-y-3 font-mono">
              <div className="text-xs text-[#14F195] font-bold border-b border-white/10 pb-1 uppercase flex items-center justify-between">
                <span>Статистика сессии бота</span>
                <Activity className="w-4 h-4 text-[#14F195] animate-pulse" />
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-white/40">Всего сделок:</div>
                  <div className="text-white font-bold text-sm">{botStats.totalTrades}</div>
                </div>
                <div>
                  <div className="text-white/40">Успешность (Win Rate):</div>
                  <div className="text-[#14F195] font-bold text-sm">{botStats.winRate}%</div>
                </div>
                <div>
                  <div className="text-white/40">Прибыль SOL:</div>
                  <div className="text-[#14F195] font-bold text-sm">+{botStats.solProfit.toFixed(4)} SOL</div>
                </div>
                <div>
                  <div className="text-white/40">Баланс {activeToken?.symbol}:</div>
                  <div className="text-white font-bold text-sm">{botStats.xxxProfit.toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Run state trigger buttons */}
            <div className="pt-2">
              {isActive ? (
                <button
                  onClick={handleStopBot}
                  className="w-full py-4 bg-rose-600 hover:bg-rose-700 text-white font-black text-sm uppercase tracking-wider skew-x-[-12deg] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(225,29,72,0.3)]"
                >
                  <span className="skew-x-[12deg] flex items-center gap-2">
                    <Square className="w-5 h-5 text-white" />
                    <span>ОСТАНОВИТЬ РОБОТА ИИ</span>
                  </span>
                </button>
              ) : (
                <button
                  onClick={handleStartBot}
                  className="w-full py-4 bg-gradient-to-r from-[#9945FF] to-[#14F195] text-black font-black text-sm uppercase tracking-wider skew-x-[-12deg] hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(20,241,149,0.3)]"
                >
                  <span className="skew-x-[12deg] flex items-center gap-2">
                    <Play className="w-5 h-5 text-black" />
                    <span>ЗАПУСТИТЬ ТОРГОВОГО БОТА</span>
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Console / Terminal logs & AI recommendation */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            {/* Gemini AI Signal Card */}
            <div className="p-[1px] bg-gradient-to-r from-[#9945FF] to-[#14F195]">
              <div className="bg-[#050507] p-5 space-y-3 font-mono">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs text-[#14F195] font-bold uppercase flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" /> СИГНАЛ ИИ-СОВЕТНИКА ZERO-THREE
                  </span>
                  <button
                    onClick={fetchAiAdvice}
                    disabled={loadingAdvice || !activeToken}
                    className="p-1 hover:text-[#14F195] text-white/50 disabled:opacity-50"
                    title="Обновить сигнал"
                  >
                    <RefreshCw className={`w-4 h-4 ${loadingAdvice ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                {aiAdvice ? (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 text-xs">
                    <div className="sm:col-span-4 bg-black p-3 border border-[#14F195]/20 flex flex-col items-center justify-center text-center">
                      <div className="text-white/40 mb-1">РЕКОМЕНДАЦИЯ</div>
                      <div className="text-sm font-black text-[#14F195] animate-pulse">{aiAdvice.recommendation}</div>
                    </div>
                    <div className="sm:col-span-4 bg-black p-3 border border-white/10 flex flex-col items-center justify-center text-center">
                      <div className="text-white/40 mb-1">УВЕРЕННОСТЬ СЕТИ</div>
                      <div className="text-sm font-black text-white">{aiAdvice.confidence}%</div>
                    </div>
                    <div className="sm:col-span-4 bg-black p-3 border border-white/10 flex flex-col items-center justify-center text-center">
                      <div className="text-white/40 mb-1">ЦЕЛЬ (TARGET PRICE)</div>
                      <div className="text-sm font-black text-[#14F195]">{aiAdvice.targetPrice}</div>
                    </div>
                    <div className="sm:col-span-12 bg-[#9945FF]/10 p-3.5 border-l-2 border-[#14F195]">
                      <div className="text-white/40 mb-1">АНАЛИЗ РЫНКА:</div>
                      <p className="text-white/95 leading-relaxed italic">{aiAdvice.analysis}</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 text-center text-white/40 text-xs">
                    Нажмите «Запустить бота» или кнопку обновления, чтобы получить первый торговый сигнал ИИ на русском языке.
                  </div>
                )}
              </div>
            </div>

            {/* Realtime Terminal logs */}
            <div className="p-[1px] bg-white/10 rounded-sm flex-1 flex flex-col min-h-[300px]">
              <div className="bg-black p-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono text-[#14F195]">
                  <div className="flex items-center gap-1.5">
                    <Terminal className="w-4 h-4" />
                    <span>ТЕРМИНАЛ ЛОГОВ БОТА</span>
                  </div>
                  {isActive && (
                    <span className="flex items-center gap-1 text-[#14F195] font-bold">
                      <span className="w-2 h-2 rounded-full bg-[#14F195] animate-ping" />
                      АКТИВЕН
                    </span>
                  )}
                </div>

                {/* Log list */}
                <div className="flex-1 overflow-y-auto h-64 py-3 space-y-2 font-mono text-[11px] sm:text-xs">
                  {logs.map((log) => (
                    <div key={log.id} className="flex items-start gap-2">
                      <span className="text-white/30 shrink-0">[{log.timestamp}]</span>
                      <span
                        className={`font-bold shrink-0 ${
                          log.type === 'buy'
                            ? 'text-[#14F195]'
                            : log.type === 'sell'
                            ? 'text-amber-400'
                            : log.type === 'success'
                            ? 'text-[#14F195]'
                            : log.type === 'error'
                            ? 'text-rose-400'
                            : 'text-sky-400'
                        }`}
                      >
                        {log.type.toUpperCase()}:
                      </span>
                      <span className="text-white/90">{log.message}</span>
                    </div>
                  ))}
                  <div ref={logsEndRef} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
