// prepis videa - vsetky titulky aj vety opisu ako text
// klik na riadok = skok na to miesto vo videu
// pomoze nevidiacim (citacka, braille) aj ked chce clovek citat svojim tempom
import { formatTime } from '../utils/formatTime.js'
import './Transcript.css'

// cues - titulky z .vtt, descriptions - vety opisu z videos.js
// offset - posun titulkov, aby cas v prepise sedel s tym, kedy sa titulok ukaze
function Transcript({ cues, descriptions, offset, currentTime, onSeek }) {
    // titulky + opis в один список, посортовані по часу
    const items = [
        ...cues.map((cue) => ({
            type: 'caption',
            start: Math.max(0, cue.startTime + offset), // з posunom, але не менше 0
            end: cue.endTime + offset,
            text: cue.text,
        })),
        ...descriptions.map((d) => ({
            type: 'description',
            start: d.start,
            end: d.start, // у opisu нема кінця, тому не підсвічую
            text: d.text,
        })),
    ].sort((a, b) => a.start - b.start)

    return (
        // details = rozbalovacie, prehliadac to vie sam aj s klavesnicou
        <details className="transcript">
            <summary className="transcript-summary">Prepis videa</summary>

            <ol className="transcript-list">
                {items.map((item) => {
                    // зараз грає саме цей рядок?
                    const isCurrent =
                        currentTime >= item.start && currentTime < item.end

                    return (
                        <li key={`${item.type}-${item.start}`}>
                            <button
                                type="button"
                                className="transcript-item"
                                // aria-current - čítačka скаже "aktuálne"
                                aria-current={isCurrent ? 'true' : undefined}
                                onClick={() => onSeek(item.start)}
                            >
                                <span className="transcript-time">
                                    {formatTime(item.start)}
                                </span>
                                <span>
                                    {item.type === 'description' && (
                                        <span className="transcript-tag">
                                            Opis:{' '}
                                        </span>
                                    )}
                                    {item.text}
                                </span>
                            </button>
                        </li>
                    )
                })}
            </ol>
        </details>
    )
}

export default Transcript
