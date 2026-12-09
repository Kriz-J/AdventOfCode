const input = await Bun.file('..\\inputs\\day02.txt').text();
const program = input.trim();

const waypoints = 'roygbv';
const waypointsLength = waypoints.length;

puzzle1();
puzzle2();

function puzzle1(){
    let distance = 0;
    let current = 'r';

    for (const instruction of program){
        distance += calculateWaypointDistance(current, instruction);
        current = instruction;
    }

    console.log(`The answer to puzzle 1 is: ${distance}`);
}

function puzzle2(){
    const waypointFrequencies = new Map();

    for (const instruction of program){
        waypointFrequencies.set(instruction, (waypointFrequencies.get(instruction) ?? 0) + 1);
    }

    let distance = 0;
    let current = 'r';
    
    let i = 0;
    while (i < program.length) {
        const currentIndex = waypoints.indexOf(current);
        
        let instruction = current;

        let offset = 1;
        while(!waypointFrequencies.get(instruction)) {
            const potentialInstructionIndex = (currentIndex - offset + waypointsLength) % waypointsLength;
            instruction = waypoints[potentialInstructionIndex];
            offset++;
        }

        distance += calculateWaypointDistance(current, instruction);
        waypointFrequencies.set(instruction, waypointFrequencies.get(instruction) - 1);
        current = instruction;
        i++;
    }

    console.log(`The answer to puzzle 2 is: ${distance}`);
}

function calculateWaypointDistance(current, next){
    const currentIndex = waypoints.indexOf(current);
    const nextIndex = waypoints.indexOf(next);

    let distance = nextIndex - currentIndex;

    distance += nextIndex > currentIndex ? 0 : waypointsLength;

    return distance;
}
