import { FaPlay, FaPause } from 'react-icons/fa'
import { MAX_GUESSES } from '../game/constants'
import { guessResult } from '../game/scoring'
import { useVariant } from '../game/variant'
import Shine from './Shine'
import { range } from '../utils'

const PIP_COLORS = { correct: 'bg-emerald-500', close: 'bg-yellow-400', wrong: 'bg-red-500' }

// points: what a correct guess is worth right now (or the final score once the round is over)
function GuessPips({ guesses, answer, mode, running, canToggle, onToggle, points, pointsLabel }) {
    const variant = useVariant()
    return (
        <div className="flex items-stretch bg-zinc-950">
            <button
                onClick={onToggle}
                disabled={!canToggle}
                aria-label={running ? 'Pause' : 'Play'}
                className="group relative flex w-14 shrink-0 items-center justify-center overflow-hidden btn-secondary btn-hover-accent btn-flush transition enabled:cursor-pointer disabled:opacity-30 sm:w-16"
            >
                <Shine />
                {running ? <FaPause size={15} className="relative" /> : <FaPlay size={15} className="relative" />}
            </button>
            <div className="flex flex-1 items-center gap-1.5 px-3 py-3.5 sm:gap-3 sm:px-4" aria-label={`${guesses.length} of ${MAX_GUESSES} guesses used`}>
                {range(MAX_GUESSES).map(i => {
                    const guess = guesses[i]
                    const color = guess ? PIP_COLORS[guessResult(guess, answer, mode, variant)] : 'bg-zinc-800'
                    return <div key={i} className={`pip h-2.5 flex-1 rounded-sm transition-colors duration-300 ${guess ? 'pip-lit' : ''} ${color}`} />
                })}
            </div>
            <div className="flex w-20 shrink-0 flex-col items-end justify-center pr-4 leading-tight" title={pointsLabel}>
                <span className="points-readout font-bold tabular-nums">{points.toLocaleString()}</span>
                <span className="text-[10px] uppercase tracking-wider text-zinc-500">{pointsLabel}</span>
            </div>
        </div>
    )
}

export default GuessPips
