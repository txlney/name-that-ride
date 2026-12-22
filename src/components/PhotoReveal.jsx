import { useMemo } from 'react'
import { FaPlay } from 'react-icons/fa'
import { GRID_SIZE } from '../game/constants'
import { useVariant } from '../game/variant'
import Shine from './Shine'

function PhotoReveal({ answer, tileOrder, revealedCount, status, imageReady, onImageLoad, onStart, caption }) {
    const { noun, frame } = useVariant()

    // revealRank[tile] = the order in which that tile uncovers
    const revealRank = useMemo(() => {
        const rank = []
        tileOrder.forEach((tile, order) => { rank[tile] = order })
        return rank
    }, [tileOrder])

    const finished = status === 'won' || status === 'lost'

    return (
        <div className={`relative w-full overflow-hidden ${frame.aspect} ${frame.backdrop}`}>
            <img
                src={answer.image}
                alt={finished ? answer.label : `Hidden ${noun}`}
                onLoad={() => onImageLoad(answer.image)}
                draggable={false}
                className={`h-full w-full select-none ${frame.image}`}
            />

            <div
                className="absolute inset-0 grid"
                style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
                aria-hidden="true"
            >
                {revealRank.map((rank, tile) => (
                    <div
                        key={tile}
                        // the outline covers sub-pixel seams between neighbouring tiles
                        style={{ outline: '1px solid var(--color-zinc-950)' }}
                        className={`bg-zinc-950 transition-opacity duration-500 ${rank < revealedCount ? 'opacity-0' : ''}`}
                    />
                ))}
            </div>

            {status === 'ready' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-4 text-center">
                    <div>
                        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-300/80">{caption}</div>
                        <div className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Guess the hidden {noun}</div>
                    </div>
                    <button
                        onClick={onStart}
                        disabled={!imageReady}
                        className="group relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-sm btn-primary px-7 py-3 font-semibold transition duration-200 enabled:hover:scale-105 disabled:cursor-wait disabled:opacity-50"
                    >
                        <Shine />
                        <FaPlay size={14} className="relative" />
                        <span className="relative">{imageReady ? 'Start' : 'Loading…'}</span>
                    </button>
                </div>
            )}
        </div>
    )
}

export default PhotoReveal
