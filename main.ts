s = require('fs'), [t] = s.globSync('/input/*'),
s.writeFileSync(t.replace(/in/g, 'out'), s.readFileSync(t, 'utf8').replace(/\d+\n|(.)\1*/g, (s,t) => t ? s.length + t : ''))