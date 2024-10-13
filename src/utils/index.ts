export function toHexString(byteArray: ArrayLike<number>): string {
  return Array.from(byteArray)
    .reduce((hex, byte) => hex + ((byte & 0xff).toString(16).padStart(2, '0')), '');
}
