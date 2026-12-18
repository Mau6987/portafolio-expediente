import { Archivo, Caveat, IBM_Plex_Mono } from 'next/font/google'

export const titular = Archivo({ subsets: ['latin'], variable: '--f-titular', display: 'swap' })
export const maquina = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--f-maquina', display: 'swap' })
export const manuscrita = Caveat({ subsets: ['latin'], weight: ['600'], variable: '--f-manuscrita', display: 'swap' })
