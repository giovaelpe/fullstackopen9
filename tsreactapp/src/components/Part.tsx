import { courseParts, CoursePart } from "../types";

const totalExercises = courseParts.reduce((sum, part) => sum + part.exerciseCount, 0);

export const Part = (props: any) => {
    const content = (course: CoursePart) => {
        switch(course.kind){
            case "basic" :
                return (
                    <><p>{course.description}</p> <p>{course.exerciseCount}</p><p>{course.name}</p></>
                );
            case "background" :
                return (
                    <><p>{course.name}</p><p>{course.backgroundMaterial}</p><p>{course.exerciseCount}</p><p>{course.description}</p></>
                );
            case "group" :
                return (
                    <><p>{course.name}</p><p>{course.exerciseCount}</p><p>{course.groupProjectCount}</p></>
                );
            case "special" :
                return (
                    <><p>{course.name}</p><p>{course.exerciseCount}</p><p>{course.description}</p><p>{course.requirements.join("-")}</p></>
                );
        }
    }
    return (
        <>
        <h1>Course title {props.title}</h1>
        <div>
            {
                courseParts.map(course => (
                    <div key={course.name}>
                        {content(course)}
                    </div>
                ))
            }
        </div>
        <p>
        Number of exercises {totalExercises}
      </p>
        </>
    )
}