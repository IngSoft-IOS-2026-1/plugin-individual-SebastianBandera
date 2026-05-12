export interface Task {

    shouldRun(): boolean;

    run(): void;
}