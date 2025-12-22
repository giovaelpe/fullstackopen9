interface result {
    periodLength: number,
    trainingDays: number,
    success: boolean,
    rating: number,
    ratingDescription: string,
    target: number,
    average: number
}

interface ratingResult {
    rating: number,
    ratingDescription: string
}


const ratingCaltulator = (target:number, trainingDays:number):ratingResult => {
    if(trainingDays < target){
        return {
            rating: 1,
            ratingDescription: "not bad but it could be better"
        } 
    }else if(trainingDays === target) {
        return {
            rating: 2,
            ratingDescription: "You reached the target"
        }
    }else if(trainingDays > target){
        return {
            rating: 3,
            ratingDescription: "You surpass the target good job!"
        }
    }
}

const calculateExercises = (args: string[]):result => {
    args = args.slice(2)
    if(args.length === 0) {
        throw new Error("Not enough arguments!");
    }
    args.forEach(item => {
        if(isNaN(Number(item))) {
            console.log(item)
            throw new Error ("Arguments must be numbers")
        }
    });
    const target = Number(args[0]);
    const trainingDays = args.slice(1).reduce((total, current) => {return Number(current) > 0? total + 1 : total}, 0);
    const {rating, ratingDescription} = ratingCaltulator(target, trainingDays);
    return {
        periodLength: args.length-1,
        trainingDays: trainingDays,
        success: trainingDays >= target,
        rating: rating,
        ratingDescription: ratingDescription,
        target: target,
        average: args.reduce((total, current) => Number(total) + Number(current), 0 )/(args.length-1)
    }
}

try {
    console.log(calculateExercises(process.argv));
} catch(error:unknown){
    let errorMessage = "Something went wrong: ";
    if(error instanceof Error){
        errorMessage+= error.message;
    }
    console.log(errorMessage)
}