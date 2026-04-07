export function firstOrUndefined<T>(items: T[]) {
  if (items.length === 0) {
    return;
  }
  return items[0];
}

export function isValidRfc822Date(dateString: string | undefined): boolean {
    if (!dateString){
        return false;
    }
  // Regex breakdown:
  // (?:(Sun|Mon|Tue|Wed|Thu|Fri|Sat),\s+)? -> Optional day of week
  // \d{1,2}\s+                             -> Day of month (1-2 digits)
  // (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+ -> 3-letter month
  // \d{2,4}\s+                             -> Year (2 or 4 digits)
  // \d{2}:\d{2}(?::\d{2})?\s+              -> HH:mm or HH:mm:ss
  // (?:[A-Z]{1,3}|[+-]\d{4})               -> Timezone (GMT, EST, etc.) or offset (+0200)
  const rfc822Regex = /^(?:(?:Sun|Mon|Tue|Wed|Thu|Fri|Sat),\s+)?\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{2,4}\s+\d{2}:\d{2}(?::\d{2})?\s+(?:[A-Z]{1,5}|[+-]\d{4})$/;

  if (!rfc822Regex.test(dateString)) {
    return false;
  }

  // Final check: ensure the string can be parsed by the Date constructor
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}