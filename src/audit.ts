const pkg = JSON.parse(await Bun.stdin.text()) as { license?: string; name?: string };
const allowed = new Set(['MIT', 'ISC', 'Apache-2.0']);
const lic = pkg.license ?? 'UNKNOWN';
console.log(`${pkg.name ?? 'pkg'}: ${lic}`);
if (!allowed.has(lic)) {
  process.exit(1);
}
process.exit(0);