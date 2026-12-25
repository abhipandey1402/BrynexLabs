'use client';

import { useEffect, useState } from 'react';

const LINES = [
    'The fortune is in the follow-up.',
    'A lost lead with a good note is a deal waiting for round two.',
    'Clients buy confidence first, code second.',
    'Don\'t count your leads. Make your leads count.',
    'Every "no" is data. Log it.',
    'Slow replies lose more deals than high prices.',
    'Ship daily. Sell weekly. Review monthly.',
    'The best marketing is a client who can\'t stop talking about you.',
];

/** One line to read while the data loads. Picked after mounting, so the server and browser agree. */
export default function LoadingGyan() {
    const [line, setLine] = useState('');
    useEffect(() => setLine(LINES[Math.floor(Math.random() * LINES.length)]), []);
    return <p className="min-h-[28px] text-lg text-foreground-secondary">{line}</p>;
}
