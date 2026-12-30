import styles from './ProductLabel.module.css'
import { useId } from 'react'

export function ProductImage({ id }: { id: string }) {
    const key = id.split('-')[0]
    const uid = useId()
    const screen = 'url(#' + uid + 'screen)'
    const plastic = 'url(#' + uid + 'plastic)'
    return (
        <span className={styles.thumb} aria-hidden="true">
            <svg viewBox="0 0 64 58" fill="none">
                <defs>
                    <linearGradient id={uid + 'plastic'} x1="0" x2="1" y1="0" y2="0.6">
                        <stop stopColor="#747986" />
                        <stop offset="1" stopColor="#252936" />
                    </linearGradient>
                    <linearGradient id={uid + 'screen'} x2=".95" y2="1">
                        <stop stopColor="#152574" />
                        <stop offset=".46" stopColor="#6572ff" />
                        <stop offset="1" stopColor="#df9de8" />
                    </linearGradient>
                </defs>
                {key === 'KB' && (
                    <g transform="rotate(-14 32 29)">
                        <rect x="4" y="16" width="56" height="29" rx="4" fill="#222636" />
                        <rect x="4" y="14" width="56" height="29" rx="4" fill={plastic} />
                        {Array.from({ length: 44 }, (_, i) => (
                            <circle
                                key={i}
                                cx={9 + 4.6 * (i % 11)}
                                cy={18.3 + 4.9 * Math.floor(i / 11)}
                                r="1.85"
                                fill={i < 3 ? '#ffcf58' : '#202331'}
                                stroke="#a9abba"
                                strokeWidth=".35"
                            />
                        ))}
                        <rect x="21" y="36.5" width="22" height="3.5" rx="1.7" fill="#202331" />
                        <path d="M8 38h10m28 0h10" stroke="#262938" strokeWidth="3" strokeDasharray="3 1" />
                    </g>
                )}
                {key === 'MS' && (
                    <g transform="rotate(29 32 29)">
                        <rect x="17" y="7" width="31" height="46" rx="15" fill="#1e2431" />
                        <rect x="18" y="5" width="29" height="45" rx="14" fill={plastic} />
                        <path d="M32.5 5v21M18 26q14 4 29 0" stroke="#222633" strokeWidth=".9" />
                        <rect x="29.5" y="11" width="6" height="12" rx="3" fill="#111823" />
                        <rect x="30.6" y="12" width="3.8" height="8" rx="2" fill="#969dac" />
                        <path d="M18 27v7" stroke="#a4abb6" strokeWidth="2" strokeLinecap="round" />
                    </g>
                )}
                {(key === 'MN' || key === 'LP') && (
                    <g>
                        {key === 'MN' && <path d="M29 36h6v10l10 3v2H19v-2l10-3Z" fill={plastic} />}
                        <rect x="5" y="9" width="54" height="34" rx="2.8" fill="#202332" />
                        <rect x="7" y="11" width="50" height="29" rx="1" fill={screen} />
                        <path d="M7 39c15-28 25 1 50-26-10 26-28 9-37 27H7Z" fill="#b9ddff" opacity=".8" />
                        <path d="M12 40c7-15 33 0 45-27v6C45 39 27 30 25 40Z" fill="#4946cb" />
                        {key === 'LP' && <path d="M5 42h54l4 4-2 2H3l-2-2Z" fill="#8a94a9" />}
                    </g>
                )}
                {key === 'HP' && (
                    <g transform="rotate(-16 32 29)">
                        <path d="M12 36v-9a20 20 0 0 1 40 0v9" stroke={plastic} strokeWidth="6" />
                        <rect x="8" y="28" width="14" height="24" rx="6" fill={plastic} />
                        <rect x="42" y="28" width="14" height="24" rx="6" fill={plastic} />
                        <path d="M22 30v19m20-19v19" stroke="#191d26" strokeWidth="5" strokeLinecap="round" />
                    </g>
                )}
                {key === 'HB' && (
                    <g transform="rotate(-35 32 29)">
                        <rect x="6" y="21" width="52" height="19" rx="5" fill="#353c4e" />
                        <rect x="6" y="18" width="52" height="17" rx="5" fill="#9ea5b3" />
                        <path d="M11 37h43" stroke="#111835" strokeWidth="2" strokeDasharray="8 4" />
                    </g>
                )}
                {key === 'SD' && (
                    <g transform="rotate(-23 32 29)">
                        <rect x="10" y="13" width="44" height="34" rx="4" fill="#141826" />
                        <rect x="10" y="11" width="44" height="34" rx="4" fill={plastic} />
                        <rect x="15" y="16" width="34" height="24" rx="2" fill="#282d3c" />
                        <path d="M22 24h18m-18 4h12" stroke="#dedfee" strokeWidth="2" />
                        <path d="M39 35h6" stroke="#fb8163" strokeWidth="3" />
                        <path d="M18 45h18" stroke="#f4c27a" strokeWidth="2" strokeDasharray="1 1" />
                    </g>
                )}
                {key === 'CH' && (
                    <g transform="rotate(32 32 29)">
                        <path d="M26 6v14m12-14v14" stroke="#8995ad" strokeWidth="5" strokeLinecap="round" />
                        <rect x="15" y="16" width="34" height="36" rx="7" fill="#a5aebf" />
                        <rect x="15" y="15" width="32" height="35" rx="7" fill="#fdfdff" stroke="#cfd5df" />
                        <path d="M26 45h10" stroke="#565d74" strokeWidth="4" strokeLinecap="round" />
                        <path d="M34 22l-9 10h6l-2 7 9-11h-6Z" fill="#aeb6ce" />
                    </g>
                )}
                {key === 'WC' && (
                    <g>
                        <rect x="16" y="35" width="32" height="13" rx="3" fill="#222633" />
                        <path d="M16 45h32" stroke="#667285" strokeWidth="3" />
                        <rect x="4" y="15" width="56" height="23" rx="9" fill={plastic} />
                        <path d="M16 19v15m32-15v15" stroke="#7097f2" strokeWidth="2" />
                        <circle cx="32" cy="26.5" r="13" fill="#292d39" />
                        <circle cx="32" cy="26.5" r="9" fill="#13192c" stroke="#71778c" strokeWidth="1.5" />
                        <circle cx="32" cy="26.5" r="5" fill="#34477b" />
                        <circle cx="34" cy="24" r="2" fill="#9ac5ff" />
                    </g>
                )}
                {key === 'CB' && (
                    <g transform="rotate(-15 32 29)">
                        <path
                            d="M14 18v13a18 18 0 1 0 36 0 15 15 0 1 0-30 0 12 12 0 1 0 24 0V12"
                            stroke={plastic}
                            strokeWidth="4"
                        />
                        <path d="M14 13V4m30 7V2" stroke="#a3aabc" strokeWidth="7" />
                        <rect x="9" y="9" width="10" height="14" rx="2" fill="#414959" />
                        <rect x="39" y="7" width="10" height="14" rx="2" fill="#414959" />
                    </g>
                )}
                {key === 'SP' && (
                    <g transform="rotate(-12 32 29)">
                        <rect x="10" y="10" width="46" height="41" rx="12" fill="#1e3579" />
                        <rect x="8" y="8" width="46" height="40" rx="12" fill="#4862b4" />
                        <path
                            d="M12 20h38m-38 4h38m-38 4h38m-38 4h38m-38 4h38m-35 4h32m-32-24h32"
                            stroke="#213f8a"
                            strokeWidth="1.6"
                            strokeDasharray="1.5 2"
                        />
                        <rect x="22" y="21" width="18" height="14" rx="3" fill="#fa795a" />
                        <path d="M26 26h10m-10 4h7" stroke="white" strokeWidth="1.8" />
                    </g>
                )}
                {key === 'RT' && (
                    <g>
                        <path
                            d="M13 30 7 7m44 23 6-23M26 30V6m12 24V6"
                            stroke="#272d3e"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        <rect x="7" y="32" width="50" height="16" rx="4" fill="#242a3b" />
                        <path d="M7 39l3-12h44l3 12Z" fill={plastic} />
                        <path d="M14 43h19" stroke="#62ddab" strokeWidth="2" strokeDasharray="2 2" />
                    </g>
                )}
            </svg>
        </span>
    )
}
