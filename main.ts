import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [name] = readdirSync('/input');
writeFileSync('/output/' + name.slice(0, -2) + 'out', readFileSync('/input/' + name, 'utf8').split('\n').slice(1).map((line) => line.replace(/(.)\1*/g, (a, b) => a.length + b)).join('\n') + '\n');