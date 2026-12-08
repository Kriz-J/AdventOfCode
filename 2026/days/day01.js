const input = await Bun.file('..\\inputs\\day01.txt').text();

puzzle1();
puzzle2();

function puzzle1 () {
    const ids = input.split('\r\n');
    
    const frequencies = new Map();
    ids.map(id => frequencies.set(id, (frequencies.get(id) + 1 || 1)));  

    const descIds = [...frequencies.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(kvp => kvp[0]);

    const answer = descIds[0] * descIds[1] * descIds[2];

    console.log(`The answer to puzzle 1 is: ${answer}.`);
}

function puzzle2 () {
    const ids = input.trim().split(/\r?\n/).map(Number);
    const frequencies = new Map();

    for (const id of ids){
        frequencies.set(id, (frequencies.get(id) ?? 0) + 1); 
    }

    const [f1, f2, f3] = [...frequencies.entries()]
        .sort(([, freqA], [, freqB]) => freqA - freqB)
        .map(([id]) => id);

    const answer = f1 * f2 * f3;

    console.log(`The answer to puzzle 2 is: ${answer}.`);
}
