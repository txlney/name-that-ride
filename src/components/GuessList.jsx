import { IoArrowDown, IoArrowUp } from 'react-icons/io5'
import { columnResults, direction } from '../game/columns'
import { useVariant } from '../game/variant'

const CELL_COLORS = {
    correct: 'bg-emerald-500 text-emerald-950 font-medium',
    close: 'bg-yellow-400 text-yellow-950 font-medium',
    wrong: 'bg-red-500/80 text-white',
    unknown: 'bg-zinc-900 text-zinc-300',
}

function Arrow({ direction }) {
    const Icon = direction === 'up' ? IoArrowUp : IoArrowDown
    return <Icon size={14} className="ml-0.5 shrink-0" aria-label={direction === 'up' ? 'answer is newer' : 'answer is older'} />
}

// beside: the list sits next to the photo on wide screens (frame.sideBySide), so it keeps its place there before the first guess
function GuessList({ guesses, answer, mode, beside = false }) {
    const variant = useVariant()
    const grid = `grid gap-1 ${variant.columnsClass}`
    const { columns, arrowColumn } = variant

    if (guesses.length === 0) {
        if (!beside) return null
        return (
            <section className="hidden lg:mt-6 lg:block">
                <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-white/10 px-6 text-center text-sm text-zinc-500">
                    Your guesses will appear here
                </div>
            </section>
        )
    }

    return (
        <section className={beside ? 'mt-8 lg:mt-6' : 'mt-8'}>
            <h2 className="mb-2 text-center text-sm text-zinc-500 hidden">Previous Guesses</h2>
            <div className={`guess-head ${grid} mb-1 px-px text-[10px] uppercase tracking-wider text-zinc-500`} aria-hidden="true">
                {columns.map(({ key, label }) => <span key={key} className="px-2">{label}</span>)}
            </div>
            <ol className="space-y-1">
                {guesses.map(guess => {
                    const results = columnResults(guess, answer, mode, variant)
                    return (
                        <li key={guess.id} className={grid} aria-label={guess.label}>
                            {columns.map(({ key, label }) => Array.isArray(guess[key]) ? (
                                // A list column splits its cell, one coloured segment per value
                                <span key={key} title={label} className="flex min-h-10 min-w-0 gap-px">
                                    {guess[key].map((value, i) => (
                                        <span
                                            key={value}
                                            className={`guess-cell flex flex-1 min-w-0 items-center first:rounded-l-sm last:rounded-r-sm px-2 py-1.5 text-sm leading-tight break-words transition-colors ${CELL_COLORS[results[key][i]]}`}
                                        >
                                            {value}
                                        </span>
                                    ))}
                                </span>
                            ) : (
                                <span
                                    key={key}
                                    title={label}
                                    className={`guess-cell flex justify-between min-h-10 min-w-0 items-center rounded-sm px-2 py-1.5 text-sm leading-tight break-words transition-colors ${CELL_COLORS[results[key]]}`}
                                >
                                    {guess[key]}
                                    {key === arrowColumn && results[key] === 'close' && <Arrow direction={direction(guess, answer, key)} />}
                                </span>
                            ))}
                        </li>
                    )
                })}
            </ol>
        </section>
    )
}

export default GuessList
