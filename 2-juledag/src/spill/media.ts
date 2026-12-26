// Finner bilder og lyd ut fra filnavnet i sporsmal.ts. Mangler filen, blir svaret undefined og reserven vises.
const bilder = import.meta.glob<string>('../assets/bilder/*', { eager: true, query: '?inline', import: 'default' })
const lyder = import.meta.glob<string>('../assets/lyd/*', { eager: true, query: '?inline', import: 'default' })
export const bildeUrl = (navn?: string) => (navn ? bilder[`../assets/bilder/${navn}`] : undefined)
export const lydUrl = (navn?: string) => (navn ? lyder[`../assets/lyd/${navn}`] : undefined)
