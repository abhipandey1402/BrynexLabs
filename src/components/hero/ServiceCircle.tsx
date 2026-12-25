'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bot, Code2, FileSearch, Layers, Lightbulb, MessageCircle, MessageSquare, Plug, Rocket, Users, type LucideIcon } from 'lucide-react';
import { TRUST_POINTS, WHAT_WE_DO } from '@/data/what-we-do';
import { trackEvent } from '@/lib/tracking';
import { Written, useOnScreen, vars } from './runParts';

/**
 * Everything we do, on one circle. A light travels round the ring; each stop
 * opens in the middle in plain words, with a price and three industries it
 * suits. The light is the timer, so holding it holds the rotation. Once a
 * visitor picks a stop, it stays there until they press Play.
 */

const ICONS: Record<string, LucideIcon> = { Bot, Code2, FileSearch, Layers, Lightbulb, MessageCircle, MessageSquare, Plug, Rocket, Users };

const COUNT = WHAT_WE_DO.length;
const STEP = 360 / COUNT;
/** Seconds each stop stays open: enough to read about 25 words. */
const DWELL = 8;
/** Ring radius as a share of the square it sits in. */
const RADIUS = 42;

const angleOf = (i: number) => STEP / 2 + i * STEP;
const place = (i: number) => {
    const a = (angleOf(i) * Math.PI) / 180;
    return { x: Math.sin(a), y: -Math.cos(a) };
};

export default function ServiceCircle({ className = '' }: { className?: string }) {
    const [ref, onScreen] = useOnScreen<HTMLDivElement>();
    const [index, setIndex] = useState(0);
    const [run, setRun] = useState(0);
    const [held, setHeld] = useState(false);
    const item = WHAT_WE_DO[index];

    const open = (i: number) => {
        setIndex(i);
        setRun((n) => n + 1);
    };
    const choose = (i: number) => {
        setHeld(true);
        open(i);
        trackEvent('service_circle', { service: WHAT_WE_DO[i].id });
    };

    const terms = (
        <>
            <span className="block text-[0.95rem] text-foreground-secondary sm:text-[0.9rem] lg:text-[0.95rem]">{item.terms}</span>
            <Link
                href={item.link.href}
                className="mt-2 inline-block font-semibold text-accent underline decoration-accent/30 underline-offset-[5px] transition-colors hover:decoration-accent"
            >
                {item.link.label}
            </Link>
        </>
    );

    return (
        <div ref={ref} className={`run ${onScreen ? 'run-play' : ''} ${held ? 'run-held' : ''} ${className}`}>
            <div role="group" aria-label="What we do" className="relative mx-auto aspect-square w-full max-w-[21.5rem] sm:max-w-[31rem] lg:max-w-[34rem]">
                {/* Rings */}
                <span className="absolute inset-[8%] rounded-full border border-foreground/10" aria-hidden="true" />
                <svg className="orbit-ticks absolute inset-[12.5%]" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                    <circle cx="100" cy="100" r="98.5" pathLength="120" strokeWidth="2.6" strokeDasharray="0.12 0.88" />
                </svg>

                {/* The light: starts at the open stop and reaches the next one when its time is up. */}
                <span
                    key={`light-${run}`}
                    className="orbit-light absolute inset-[8%] rounded-full"
                    style={vars({ '--from': `${angleOf(index)}deg`, '--to': `${angleOf(index) + STEP}deg`, '--dwell': `${DWELL}s` })}
                    onAnimationEnd={(e) => e.target === e.currentTarget && open((index + 1) % COUNT)}
                    aria-hidden="true"
                >
                    <span className="orbit-tail absolute -inset-px rounded-full" />
                    <span className="orbit-spark absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full" />
                </span>

                {/* From the open stop into the middle */}
                <span key={`ray-${run}`} className="absolute inset-0" style={{ transform: `rotate(${angleOf(index)}deg)` }} aria-hidden="true">
                    <span className="orbit-ray absolute left-1/2 top-[8%] h-[12%] w-0.5 -translate-x-1/2" />
                </span>

                {/* The middle */}
                <div className="absolute inset-[17%] flex flex-col items-center justify-center rounded-full border border-border bg-background-card px-[8%] text-center shadow-stage">
                    <span key={`ring-${run}`} className="orbit-ripple pointer-events-none absolute inset-0 rounded-full" aria-hidden="true" />
                    <div key={`text-${run}`}>
                        <p className="run-rise mx-auto max-w-[8.5em] text-[1.12rem] font-medium min-[380px]:text-[1.3rem] leading-[1.1] tracking-[-0.03em] text-foreground [text-wrap:balance] sm:text-[1.5rem] lg:text-[1.75rem]">{item.title}</p>
                        <p className="mx-auto mt-1.5 max-w-[17rem] text-[0.82rem] min-[380px]:mt-2 min-[380px]:text-[0.9rem] leading-snug text-foreground-secondary sm:mt-3 sm:text-[0.95rem] lg:text-[1.03rem] lg:leading-[1.45]">
                            <Written text={item.text} at={0.2} gap={0.045} />
                        </p>
                        <div className="run-rise mt-3 hidden sm:block">{terms}</div>
                    </div>
                </div>

                {/* The stops */}
                <ul>
                    {WHAT_WE_DO.map((s, i) => {
                        const { x, y } = place(i);
                        const Icon = ICONS[s.icon];
                        const on = i === index;
                        return (
                            <li key={s.id} className="absolute" style={{ left: `${50 + x * RADIUS}%`, top: `${50 + y * RADIUS}%` }}>
                                <button
                                    type="button"
                                    aria-pressed={on}
                                    aria-label={s.title}
                                    onClick={() => choose(i)}
                                    className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full lg:h-14 lg:w-14"
                                >
                                    {on && <span key={run} className="orbit-pulse absolute inset-0 rounded-full" aria-hidden="true" />}
                                    <span
                                        className={`relative flex h-full w-full items-center justify-center rounded-full border transition-[background-color,color,border-color,transform] duration-300 ${
                                            on
                                                ? 'scale-110 border-accent bg-accent text-white'
                                                : 'border-border-hover bg-background-card text-foreground-secondary group-hover:border-foreground group-hover:text-foreground'
                                        }`}
                                    >
                                        <Icon className="h-[1.15rem] w-[1.15rem] lg:h-[1.4rem] lg:w-[1.4rem]" strokeWidth={1.75} aria-hidden="true" />
                                    </span>
                                    <span
                                        className={`absolute top-1/2 hidden w-max text-[1.1rem] font-medium tracking-[-0.01em] transition-colors duration-300 lg:block ${
                                            x > 0 ? 'left-full ml-4 text-left' : 'right-full mr-4 text-right'
                                        } ${on ? 'text-foreground' : 'text-foreground-secondary group-hover:text-foreground'}`}
                                        style={{ transform: `translateY(calc(-50% + ${(y * 12).toFixed(1)}px))` }}
                                        aria-hidden="true"
                                    >
                                        {s.title}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div key={`terms-${run}`} className="run-rise mt-5 text-center sm:hidden">{terms}</div>

            {/* The same service in three industries */}
            <div className="mx-auto mt-6 max-w-[62rem] md:mt-7">
                <div className="flex items-baseline justify-between gap-6 text-[0.95rem]">
                    <p className="text-left text-foreground-secondary">How that could look in</p>
                    <button
                        type="button"
                        onClick={() => setHeld((h) => !h)}
                        className="shrink-0 font-medium text-foreground-secondary underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground motion-reduce:hidden"
                    >
                        {held ? 'Play' : 'Pause'}
                    </button>
                </div>
                <dl key={`ex-${run}`} className="mt-3 grid border-t border-border-hover text-left sm:grid-cols-3 sm:gap-x-8">
                    {item.examples.map((e, i) => (
                        <div key={e.industry} className="run-rise border-b border-border py-3 sm:border-b-0 sm:pb-0 sm:pt-4" style={vars({ '--w': `${0.5 + i * 0.25}s` })}>
                            <dt className="font-medium text-foreground">{e.industry}</dt>
                            <dd className="mt-0.5 text-foreground-secondary sm:min-h-[3rem] lg:min-h-0">{e.use}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            {/* Why it is safe to ask: each point links to its proof. */}
            <ul className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-background-card text-left shadow-stage sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
                {TRUST_POINTS.map((t) => (
                    <li key={t.title} className="-ml-px -mt-px border-l border-t border-border">
                        <Link href={t.href} className="group block h-full p-5 transition-colors hover:bg-background-card-hover sm:p-6">
                            <span className="block text-lg font-medium tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent">{t.title}</span>
                            <span className="mt-1 block leading-snug text-foreground-secondary">{t.text}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
