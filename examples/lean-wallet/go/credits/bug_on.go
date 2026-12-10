//go:build walletbug

package credits

// seededBug switches on a deliberate bug: a part paid unit is rounded up and
// spent. Only for demonstrating that the differential test detects it.
const seededBug = true
