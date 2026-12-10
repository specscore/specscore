//go:build !walletbug

package credits

// seededBug is false in normal builds. Build with -tags walletbug to switch on
// a deliberate rounding bug and watch the differential test catch it.
const seededBug = false
