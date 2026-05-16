import { OutputChannel } from "../delegates/vscode/OutputChannel";
import { VsCodeWindow } from "../delegates/VsCodeWindow";
import { ExtensionInterface } from "../status/ExtensionInterface";
import { ExtensionStatus } from "../status/ExtensionStatus";
import { DockerCheckTask } from "./tasks/DockerCheckTask";
import { MirandaBaseImageBuildTask } from "./tasks/MirandaBaseImageBuildTask";
import { StatusTask } from "./tasks/StatusTask";
import { Task } from "./tasks/Task";

//TODO: read from user config, with defaults to one option
let sourceTGZ: string = "mira-2066-src.tgz";
let imageBase: string = "miranda-base";

export class ExtensionMain {

    private readonly extensionInterface: ExtensionInterface;
    private extensionStatus!: ExtensionStatus;

    constructor(extensionInterface: ExtensionInterface) {
        this.extensionInterface = extensionInterface;
    }

    public async activate(): Promise<void> {
        this.tryShowChannel();

        this.initExtensionStatus();

        this.extensionInterface.outputChannel.appendLine('starting...');

        const result: boolean = await this.initTasks();
        if(result) {
            this.okInit();
        } else {
            this.extensionInterface.outputChannel.appendLine('[Error] Failed to start.');
        }
    }

    private initExtensionStatus() {
        this.extensionStatus = new ExtensionStatus(sourceTGZ, imageBase);
    }

    private okInit() {

    }
    
    private tryShowChannel(): void {
        //TODO: Check config to show or not
        this.extensionInterface.outputChannel.show();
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
            new StatusTask(this.extensionStatus, (e)=>{e.ready=false;e.status='Step: Checking docker'}),
            new DockerCheckTask(this.extensionInterface),
            new StatusTask(this.extensionStatus, (e)=>{e.ready=false;e.status='Step: Creating base image for Miranda'}),
            new MirandaBaseImageBuildTask(this.extensionInterface, this.extensionStatus),
        ];
    }
    
    public deactivate() {
        
    }
}

