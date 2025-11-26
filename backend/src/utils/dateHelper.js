/**
 * Utility untuk mendapatkan tanggal dalam format WIB (Waktu Indonesia Barat, UTC+7)
 */

/**
 * Mendapatkan tanggal hari ini dalam format YYYY-MM-DD berdasarkan WIB (UTC+7)
 * @returns {string} Tanggal dalam format YYYY-MM-DD
 */
export function getCurrentDateWIB() {
  const now = new Date();
  
  // Gunakan Intl.DateTimeFormat untuk mendapatkan tanggal dalam timezone Asia/Jakarta (WIB)
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  
  // Format: YYYY-MM-DD
  const parts = formatter.formatToParts(now);
  const year = parts.find(p => p.type === 'year').value;
  const month = parts.find(p => p.type === 'month').value;
  const day = parts.find(p => p.type === 'day').value;
  
  return `${year}-${month}-${day}`;
}

/**
 * Mendapatkan tanggal dan waktu saat ini dalam format WIB
 * @returns {string} Tanggal dan waktu dalam format YYYY-MM-DD HH:mm:ss
 */
export function getCurrentDateTimeWIB() {
  const now = new Date();
  
  // Gunakan Intl.DateTimeFormat untuk mendapatkan datetime dalam timezone Asia/Jakarta (WIB)
  const dateFormatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  
  const timeFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  
  const dateParts = dateFormatter.formatToParts(now);
  const timeParts = timeFormatter.formatToParts(now);
  
  const year = dateParts.find(p => p.type === 'year').value;
  const month = dateParts.find(p => p.type === 'month').value;
  const day = dateParts.find(p => p.type === 'day').value;
  const hours = timeParts.find(p => p.type === 'hour').value;
  const minutes = timeParts.find(p => p.type === 'minute').value;
  const seconds = timeParts.find(p => p.type === 'second').value;
  
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

/**
 * Format tanggal untuk display dalam format Indonesia
 * @param {string} dateString - Tanggal dalam format YYYY-MM-DD
 * @returns {string} Tanggal dalam format Indonesia (contoh: Senin, 26 November 2025)
 */
export function formatDateIndonesian(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    timeZone: 'Asia/Jakarta'
  };
  return date.toLocaleDateString('id-ID', options);
}

