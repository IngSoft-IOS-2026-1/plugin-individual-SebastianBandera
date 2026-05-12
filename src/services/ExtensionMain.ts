import { OutputChannel } from "../delegates/vscode/OutputChannel";
import { VsCodeWindow } from "../delegates/VsCodeWindow";
import { DockerCheckTask } from "./tasks/DockerCheckTask";

export class ExtensionMain {

    private readonly outputChannel: OutputChannel;
    private readonly window: VsCodeWindow;

    constructor(outputChannel: OutputChannel, window: VsCodeWindow) {
        this.outputChannel = outputChannel;
        this.window = window;
    }

    public run(): void {
        this.tryShowChannel();

        this.outputChannel.appendLine('starting...');

        new DockerCheckTask(this.outputChannel, this.window).run();
    }
    
    private tryShowChannel(): void {
        //TODO: Check config to show or not
        this.outputChannel.show();
    }
    
    public deactivate() {
        
    }
}

