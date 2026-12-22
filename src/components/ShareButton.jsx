import { useEffect, useState } from 'react'
import { IoCheckmark, IoShareSocialOutline } from 'react-icons/io5'
import Shine from './Shine'

// text: what gets copied, e.g. from shareText in src/game/share.js
function ShareButton({ text, className = '' }) {
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        if (!copied) return
        const timeout = setTimeout(() => setCopied(false), 2000)
        return () => clearTimeout(timeout)
    }, [copied])

    async function share() {
        try {
            await navigator.clipboard.writeText(text)
            setCopied(true)
        } catch {
            // Clipboard can be blocked; fall back to the system share sheet where there is one
            navigator.share?.({ text }).catch(() => {})
        }
    }

    return (
        <button onClick={share} className={`group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-lg font-semibold transition duration-200 ${className}`}>
            <Shine />
            <span className="relative flex items-center gap-2">
                {copied ? <IoCheckmark size={18} /> : <IoShareSocialOutline size={18} />}
                {copied ? 'Copied!' : 'Share'}
            </span>
        </button>
    )
}

export default ShareButton
