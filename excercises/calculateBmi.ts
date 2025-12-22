interface bmiValues {
    weigth:number,
    heigth:number
}

const parceValues = (args:string[]):bmiValues => {
    if(args.length < 4) {
        throw new Error("Too few arguments");
    }
    if(!isNaN(Number(args[2])) && !isNaN(Number(args[3]))){
        return {
            weigth: Number(args[2]),
            heigth: Number(args[3])
        }
    } else {
        throw new Error ("Arguments must be numbers");
    }
}

export const calculateBmi = (height:number, weigth:number):string => {
    const result = (weigth*10000)/(height**2);
    if(isNaN(result)){
        throw new Error("Invalid values");
    }
    if(result < 18.5){
        return "Underweigth";
    } else if(result >= 18.5 && result <= 24.9) {
        return "Normal weigth";
    } else if(result >= 25) {
        return "Overweigth"
    }
    return "error"
}

try {
    const {weigth, heigth} = parceValues(process.argv);
    console.log(calculateBmi(heigth, weigth));
} catch(error:unknown){
    let errorMessage = "Something went wrong : "
    if(error instanceof Error){
        errorMessage+=error.message;
    }
    console.log(errorMessage);
}
