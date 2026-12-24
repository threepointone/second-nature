const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const EFFORT=['','Minutes','An afternoon','A real system'];
const one=p=>`### ${p[0]}\nFeels like: ${p[1]}\nBuild: ${p[2]}\nStart with: ${p[3]}\nTake care: ${p[5]}\nEffort: ${EFFORT[p[6]].toLowerCase()}\n`;
const RULES=`## How to work

1. Read the game first. Find the player controller, input handling, camera, damage code, audio and level data. Note the engine, the frame step and the genre.
2. Write down the feeling this game wants in one sentence. Skip any pattern that fights it.
3. Check each pattern below and mark it: present, partly present, missing or not suitable. Give the file and line as evidence.
4. Propose the 5 changes with the most effect on the actions players repeat most. Do Response, Forgiveness and Movement before effects. Agree the list with the person before a large change.
5. Build one pattern at a time. Put every number in one tuning file with units in its name, for example coyoteTimeMs. Add an on/off switch for each pattern.
6. Work in seconds, not frames. Multiply by the frame step where needed and check at 30, 60 and 144 fps.
7. Test timing rules with code: just inside the window, just outside it, after death, after pause, and with the button already released.
8. Tell the person what to try with their hands and which number to change if it feels wrong. You cannot feel the game. They can.

Rules: do not change level sizes and jump size in the same step. Do not add effects to hide a slow response. Give shake, flash and vibration a setting that goes to zero. Never use hidden help in ranked play or hide odds where money is involved. The numbers are starting points, not laws.
`;
const guide=(cats,pick)=>`# Second Nature: patterns that make games feel good

Use this when building, reviewing or polishing a game. ${pick?'The person picked the patterns below. Work on these.':'It covers input, movement, impact, camera, sound, combat, teaching, difficulty, rewards, interface and accessibility.'}

${RULES}
${cats.map(c=>{const ps=c.p.filter(p=>!pick||pick.has(slug(p[0])));return ps.length?`## ${c.c}\n${c.i}\n\n${ps.map(one).join('\n')}`:''}).filter(Boolean).join('\n')}`;
