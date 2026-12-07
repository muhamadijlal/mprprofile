// Semua aset gambar diambil langsung dari situs sumber.
// Contoh: asset('img/hvac_.jpeg') -> https://mpehvac.com/img/hvac_.jpeg
export const ASSET_BASE = 'https://mpehvac.com/'
export const asset = (path) => ASSET_BASE + String(path).replace(/^\//, '')
