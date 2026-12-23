export function formatDate(input:string): string {
    // Remove ordinal suffixes (st, nd, rd, th) from the day
    const cleanedDate = input.replace(/(\d+)(st|nd|rd|th)/, '$1');

    const date = new Date(cleanedDate);
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-US', options);
    return formattedDate;
}