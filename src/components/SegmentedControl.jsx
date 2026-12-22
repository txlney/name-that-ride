import { useLayoutEffect, useRef, useState } from 'react'

const DEFAULT_ACTIVE = 'bg-accent-400 text-accent-950'

// An option's activeClass colours the sliding block (its bg-*) and the active label (its text-*)
const pick = (classes, prefix) => classes.split(' ').filter(c => c.startsWith(prefix)).join(' ')

// A radio group with a block that slides to the chosen option. Each option: { value, label, title?, activeClass? }
function SegmentedControl({ label, options, value, onChange, disabled = false }) {
    const buttons = useRef([])
    const activeIndex = options.findIndex(option => option.value === value)
    const activeClass = options[activeIndex]?.activeClass ?? DEFAULT_ACTIVE

    // Where the block sits; null until measured. It only animates once it has been placed, so it doesn't slide in on load.
    const [block, setBlock] = useState(null)
    const placed = useRef(false)

    useLayoutEffect(() => {
        const button = buttons.current[activeIndex]
        if (!button) return
        // Labels can change width (fonts loading, the daily dot), so keep following the button
        const measure = () => setBlock({ left: button.offsetLeft, width: button.offsetWidth, animate: placed.current })
        measure()
        placed.current = true
        const observer = new ResizeObserver(measure)
        observer.observe(button)
        return () => observer.disconnect()
    }, [activeIndex])

    return (
        <div role="radiogroup" aria-label={label} className="seg-track relative flex rounded-sm p-1 text-sm">
            {block && activeIndex !== -1 && (
                <span
                    aria-hidden="true"
                    className={`seg-block absolute top-1 bottom-1 left-0 rounded-sm ${pick(activeClass, 'bg-')} ${
                        block.animate ? 'transition-[translate,width,background-color] duration-300 ease-out motion-reduce:transition-none' : ''
                    }`}
                    style={{ translate: `${block.left}px 0`, width: block.width }}
                />
            )}
            {options.map((option, i) => {
                const active = i === activeIndex
                return (
                    <button
                        key={option.value}
                        ref={el => { buttons.current[i] = el }}
                        role="radio"
                        aria-checked={active}
                        title={option.title}
                        disabled={disabled}
                        onClick={() => onChange(option.value)}
                        className={`relative flex items-center gap-1.5 rounded-sm px-3 py-1 font-medium transition-colors duration-300 enabled:cursor-pointer disabled:cursor-not-allowed ${
                            active
                                ? pick(activeClass, 'text-')
                                : 'text-zinc-400 enabled:hover:text-white disabled:opacity-40'
                        }`}
                    >
                        {option.label}
                    </button>
                )
            })}
        </div>
    )
}

export default SegmentedControl
