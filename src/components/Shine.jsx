// A blurred light slash that wipes across its button on hover, then jumps back out of sight.
// The button needs `group relative overflow-hidden`, and its content `relative` so it stays above the shine.
// Speed: duration-* (ms). Strength: bg-white/* and blur-*.
function Shine() {
    return (
        <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[200%] -skew-x-20 bg-white/40 blur-sm group-enabled:group-hover:translate-x-[450%] group-enabled:group-hover:transition-transform group-enabled:group-hover:duration-1000 group-enabled:group-hover:ease-out motion-reduce:hidden"
        />
    )
}

export default Shine
