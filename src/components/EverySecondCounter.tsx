import React, {useEffect, useRef, useState} from 'react';
import {Volume2, VolumeX} from 'lucide-react';
import {ElapsedBreakdown, formatCountdownParts} from '../utils/timeCounter';

interface EverySecondCounterProps {
  elapsed: ElapsedBreakdown;
  originLabel: string;
}

interface RollingCharProps {
  char: string;
  reducedMotion: boolean;
}

const RollingChar: React.FC<RollingCharProps> = ({char, reducedMotion}) => {
  const isDigit = /\d/.test(char);
  if (!isDigit) {
    return (
      <span className="inline-block px-[0.04em] text-rose-200/45">
        {char}
      </span>
    );
  }

  return (
    <span className="relative inline-flex h-[1.15em] w-[0.64em] items-center justify-center overflow-hidden align-bottom">
      <span
        key={char}
        className={reducedMotion ? 'inline-block' : 'inline-block animate-tick-rise'}
      >
        {char}
      </span>
    </span>
  );
};

export const EverySecondCounter: React.FC<EverySecondCounterProps> = ({
  elapsed,
  originLabel,
}) => {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const prevTotalSecRef = useRef<number>(elapsed.totalSeconds);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (prevTotalSecRef.current !== elapsed.totalSeconds) {
      prevTotalSecRef.current = elapsed.totalSeconds;
      if (soundEnabled) {
        try {
          if (!audioCtxRef.current) {
            const Ctx =
              window.AudioContext ||
              (window as unknown as {webkitAudioContext: typeof AudioContext})
                .webkitAudioContext;
            audioCtxRef.current = new Ctx();
          }
          const ctx = audioCtxRef.current;
          if (ctx.state === 'suspended') {
            void ctx.resume();
          }
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(
            elapsed.secondOfMinute % 2 === 0 ? 880 : 740,
            ctx.currentTime
          );
          gain.gain.setValueAtTime(0.018, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.035);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.04);
        } catch {
          // Ignore audio errors
        }
      }
    }
  }, [elapsed.totalSeconds, elapsed.secondOfMinute, soundEnabled]);

  const formattedTotalSeconds = elapsed.totalSeconds.toLocaleString('en-US');
  const countdown = formatCountdownParts(elapsed.msUntilMilestone);

  const calendarUnits = [
    {label: 'Saal', value: String(elapsed.years)},
    {label: 'Mahine', value: String(elapsed.months)},
    {label: 'Din', value: String(elapsed.days)},
    {label: 'Ghante', value: String(elapsed.hours).padStart(2, '0')},
    {label: 'Minute', value: String(elapsed.minutes).padStart(2, '0')},
    {label: 'Second', value: String(elapsed.seconds).padStart(2, '0')},
  ];

  return (
    <div className="border border-rose-200/15 bg-[#211019]/90 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rose-200/15 pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-rose-200/75">
          <span>Jab Se Hum Mile — Har Ek Second</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-[#E7C48B]">
            {originLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute second tick' : 'Play soft second tick'}
          className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded border border-rose-200/20 px-2.5 py-1 text-xs font-medium text-rose-100/80 transition-colors hover:border-rose-200/40 hover:text-white"
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-[#E7C48B]" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
          <span>{soundEnabled ? 'Tick Awaaz On' : 'Tick Awaaz Off'}</span>
        </button>
      </div>

      {/* Total Seconds Live Readout */}
      <div className="mt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <div
              className="font-mono text-4xl font-semibold tracking-tight tabular-nums text-[#E7C48B] sm:text-5xl lg:text-[3.35rem]"
              aria-live="off"
            >
              {formattedTotalSeconds.split('').map((ch, idx) => (
                <RollingChar
                  key={`${idx}-${formattedTotalSeconds.length}`}
                  char={ch}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
            <p className="mt-1.5 text-xs text-rose-100/75">
              Itne seconds guzar chuke hain hamare saath, aur har second pyar aur badh raha hai
            </p>
          </div>

          <div className="text-left sm:text-right">
            <div className="font-mono text-sm font-medium tabular-nums text-rose-200">
              {elapsed.totalDays.toLocaleString('en-US')} din
              <span className="mx-1.5 text-rose-200/40" aria-hidden="true">
                ·
              </span>
              {elapsed.totalHours.toLocaleString('en-US')} ghante
            </div>
            <p className="mt-0.5 text-xs text-rose-100/65">
              {elapsed.totalMinutes.toLocaleString('en-US')} minutes saath
            </p>
          </div>
        </div>

        {/* 60-Second Heartbeat Track */}
        <div className="mt-5" aria-hidden="true">
          <div className="grid grid-cols-[repeat(60,minmax(0,1fr))] gap-[2px] items-end h-4">
            {Array.from({length: 60}, (_, sec) => {
              const isCurrent = sec === elapsed.secondOfMinute;
              const isPassed = sec < elapsed.secondOfMinute;
              const isMajor = sec % 5 === 0;
              return (
                <span
                  key={sec}
                  className={`block w-full transition-colors duration-150 ${
                    isCurrent
                      ? 'h-4 bg-[#E7C48B]'
                      : isPassed
                        ? isMajor
                          ? 'h-3 bg-rose-400/80'
                          : 'h-2 bg-rose-400/55'
                        : isMajor
                          ? 'h-3 bg-rose-200/20'
                          : 'h-2 bg-rose-200/12'
                  }`}
                />
              );
            })}
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[11px] tabular-nums text-rose-200/50">
            <span>00s</span>
            <span>15s</span>
            <span>30s</span>
            <span>45s</span>
            <span>{String(elapsed.secondOfMinute).padStart(2, '0')}s live</span>
          </div>
        </div>
      </div>

      {/* Calendar Breakdown */}
      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-rose-200/15 pt-5 sm:grid-cols-6">
        {calendarUnits.map((unit) => {
          const isSec = unit.label === 'Second';
          return (
            <div
              key={unit.label}
              className={`border px-3 py-2.5 ${
                isSec
                  ? 'border-[#E7C48B]/40 bg-[#E7C48B]/10'
                  : 'border-rose-200/15 bg-[#170B12]/70'
              }`}
            >
              <div
                className={`font-mono text-xl font-semibold tabular-nums ${
                  isSec ? 'text-[#E7C48B]' : 'text-[#FFF5F7]'
                }`}
              >
                {isSec
                  ? unit.value.split('').map((ch, idx) => (
                      <RollingChar
                        key={`sec-${idx}`}
                        char={ch}
                        reducedMotion={reducedMotion}
                      />
                    ))
                  : unit.value}
              </div>
              <div className="mt-0.5 text-xs text-rose-200/70">
                {unit.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* 6:00 PM Anniversary Countdown */}
      <div className="mt-5 border-t border-rose-200/15 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-rose-100/90">
            {elapsed.msUntilMilestone === 0
              ? `Year ${elapsed.nextMilestoneNumber - 1} Anniversary Mubarak, Zaria!`
              : `Aaj Shaam 6:00 PM (Year ${elapsed.nextMilestoneNumber}) Me Sirf Baqi:`}
          </span>
          <span className="font-mono font-medium tabular-nums text-[#E7C48B]">
            {countdown.days > 0 ? `${countdown.days}d ` : ''}
            {String(countdown.hours).padStart(2, '0')}h :{' '}
            {String(countdown.minutes).padStart(2, '0')}m :{' '}
            {String(countdown.seconds).padStart(2, '0')}s
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden bg-rose-950">
          <div
            className="h-full bg-gradient-to-r from-rose-500 to-[#E7C48B] transition-[width] duration-300"
            style={{width: `${elapsed.milestoneProgressPct.toFixed(2)}%`}}
          />
        </div>
      </div>
    </div>
  );
};
