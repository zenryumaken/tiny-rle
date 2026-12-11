import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [name] = readdirSync('/input');
writeFileSync('/output/' + name.slice(0, -2) + 'out', readFileSync('/input/' + name, 'utf8').replace(/.*\n/, '').replace(/(.)\1*/g, (a, b) => a.length + b));
