export interface Workout {
    easy: number,
    medium: number,
    hard: number,
}

export type WorkoutType = 'easy' | 'medium' | 'hard'

export interface WorkoutControlsProps{
    onMark: (type:WorkoutType) => void,
    onReset: () => void,
    canReset:boolean
}