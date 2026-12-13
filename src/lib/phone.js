// tel turns a US phone number as people write it, "(657) 373-2479", into
// the international form links and search engines read, "+16573732479".
export function tel(phone) {
  return `+1${phone.replace(/\D/gu, '')}`;
}
