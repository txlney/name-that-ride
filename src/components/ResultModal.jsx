import { useEffect, useState } from 'react'
import { IoShuffle } from 'react-icons/io5'
import { GUESS_POINTS, MAX_GUESSES, MAX_SCORE, PHOTO_POINTS, ROUND_MS } from '../game/constants'
import { scoreColor } from '../game/scoring'
import { shareText } from '../game/share'
import { useVariant } from '../game/variant'
import Countdown from './Countdown'
import Modal from './Modal'
import ShareButton from './ShareButton'
import Shine from './Shine'

// Eases a number up from 0; jumps straight there for reduced-motion users
function useCountUp(target, duration = 1000) {
    const [value, setValue] = useState(0)

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const start = performance.now()
        let frame
        const step = now => {
            const t = reduced ? 1 : Math.min(1, (now - start) / duration)
            setValue(Math.round(target * (1 - (1 - t) ** 3)))
            if (t < 1) frame = requestAnimationFrame(step)
        }
        frame = requestAnimationFrame(step)
        return () => cancelAnimationFrame(frame)
    }, [target, duration])

    return value
}

function ResultModal({ round, onClose, onNext, onNewDay }) {
    const variant = useVariant()
    const { noun, reveal, frame } = variant
    const won = round.status === 'won'
    const perfect = round.score === MAX_SCORE
    const displayScore = useCountUp(round.score)
    const revealedPercent = Math.round((round.elapsed / ROUND_MS) * 100)
    const title = perfect ? 'Perfect score!' : won ? 'You got it!' : 'Better luck next time'

    return (
        <Modal title={title} onClose={onClose}>
            <img
                src={round.answer.image}
                alt={round.answer.label}
                className={`result-photo mt-4 w-full rounded-xl ring-2 ${frame.aspect} ${frame.image} ${frame.backdrop} ${frame.modalWidth} ${won ? 'ring-emerald-500' : 'ring-red-500'}`}
            />
            <p className="mt-4 text-center text-zinc-400">
                {won ? reveal.won : reveal.lost}{' '}
                <span className="font-bold text-white">{round.answer.label}</span>
            </p>

            <div className="mt-5 text-center">
                <div className={`score-readout text-5xl font-extrabold tabular-nums tracking-tight ${scoreColor(round.score)}`}>
                    {displayScore.toLocaleString()}
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
                    out of {MAX_SCORE.toLocaleString()}{round.mode === 'hard' && ' · Hard mode'}
                </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <Stat value={`${round.photoPoints}`} label={`Photo / ${PHOTO_POINTS}`} />
                <Stat value={`${round.guessPoints}`} label={`Guesses / ${GUESS_POINTS}`} />
                <Stat value={`${revealedPercent}%`} label={won ? `Revealed · ${round.guesses.length}/${MAX_GUESSES}` : 'Revealed'} />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
                <ShareButton text={shareText(round, variant)} className="btn-secondary py-2.5 hover:scale-102" />
                {round.kind === 'free' ? (
                    <button
                        onClick={onNext}
                        className="group relative overflow-hidden flex cursor-pointer items-center justify-center gap-2 rounded-lg btn-primary py-2.5 font-semibold transition duration-200 hover:scale-102"
                    >
                        <Shine />
                        <span className="relative flex items-center gap-2"><IoShuffle size={18} /> Next {noun}</span>
                    </button>
                ) : (
                    <div className="stat-tile flex flex-col items-center justify-center rounded-lg bg-zinc-950 py-1.5">
                        <span className="text-[10px] uppercase tracking-widest text-zinc-500">Next daily in</span>
                        <span className="font-semibold"><Countdown day={round.day} onNewDay={onNewDay} /></span>
                    </div>
                )}
            </div>
        </Modal>
    )
}

function Stat({ value, label }) {
    return (
        <div className="stat-tile rounded-lg bg-zinc-950 px-2 py-3">
            <div className="text-lg font-bold tabular-nums">{value}</div>
            <div className="text-[11px] text-zinc-500">{label}</div>
        </div>
    )
}

export default ResultModal
