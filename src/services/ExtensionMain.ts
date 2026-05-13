import { OutputChannel } from "../delegates/vscode/OutputChannel";
import { VsCodeWindow } from "../delegates/VsCodeWindow";
import { DockerCheckTask } from "./tasks/DockerCheckTask";
import { Task } from "./tasks/Task";

export class ExtensionMain {

    private readonly outputChannel: OutputChannel;
    private readonly window: VsCodeWindow;

    constructor(outputChannel: OutputChannel, window: VsCodeWindow) {
        this.outputChannel = outputChannel;
        this.window = window;
    }

    public async run(): Promise<void> {
        this.tryShowChannel();

        this.outputChannel.appendLine('starting...');

        const result: boolean = await this.initTasks();
        if(result) {
            this.okInit();
        } else {
            this.outputChannel.appendLine('[Error] Failed to start.');
        }
    }

    private okInit() {

    }
    
    private tryShowChannel(): void {
        //TODO: Check config to show or not
        this.outputChannel.show();
    }

    private async initTasks(): Promise<boolean> {
        const initTasks: Task[] = this.getInitTask();

        if (!initTasks) {
            return true;
        }

        for (const task of initTasks) {
            if (!task.shouldRun()) {
                continue;
            }

            const success = await task.run();

            if (!success) {
                return false;
            }
        }

        return true;
    }

    private getInitTask(): Task[] {
        return [
            new DockerCheckTask(this.outputChannel, this.window)
        ];
    }
    
    public deactivate() {
        
    }
}

