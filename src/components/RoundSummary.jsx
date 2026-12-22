import { IoShuffle, IoTrophyOutline } from 'react-icons/io5'
import Countdown from './Countdown'
import ShareButton from './ShareButton'
import Shine from './Shine'
import { scoreColor } from '../game/scoring'
import { shareText } from '../game/share'
import { useVariant } from '../game/variant'

// Shown under the photo once a round is over
function RoundSummary({ round, onShowResult, onNext, onNewDay }) {
    const variant = useVariant()
    const won = round.status === 'won'

    return (
        <div className="animate-fade-in mt-4 flex flex-col gap-4 rounded-2xl bg-zinc-900/70 p-4 ring-1 ring-white/5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <div className={`text-xs font-semibold uppercase tracking-widest ${won ? 'text-emerald-400' : 'text-red-400'}`}>
                    {won ? 'Correct' : `The ${variant.noun} was`}
                </div>
                <div className="truncate text-lg font-bold">{round.answer.label}</div>
                <div className="text-sm text-zinc-400">
                    Score <span className={`font-semibold tabular-nums ${scoreColor(round.score)}`}>{round.score.toLocaleString()}</span>
                    {round.kind === 'daily' && (
                        <> · Next daily in <Countdown day={round.day} onNewDay={onNewDay} /></>
                    )}
                </div>
            </div>
            <div className="flex shrink-0 gap-2">
                <button onClick={onShowResult} aria-label="Show result" className="group relative cursor-pointer overflow-hidden rounded-lg btn-secondary px-3 py-2 transition duration-200 hover:scale-105">
                    <Shine />
                    <IoTrophyOutline size={18} className="relative" />
                </button>
                <ShareButton text={shareText(round, variant)} className="btn-secondary px-4 py-2 hover:scale-105" />
                {round.kind === 'free' && (
                    <button
                        onClick={onNext}
                        className="group relative cursor-pointer overflow-hidden rounded-lg btn-primary px-4 py-2 font-semibold transition duration-200 hover:scale-105"
                    >
                        <Shine />
                        <span className="relative flex items-center gap-2"><IoShuffle size={18} /> Next {variant.noun}</span>
                    </button>
                )}
            </div>
        </div>
    )
}

export default RoundSummary
