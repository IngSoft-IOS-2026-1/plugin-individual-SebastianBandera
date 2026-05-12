import { GeneralOutputChannel } from "../delegates/GeneralOutputChannel";

export class ExtensionMain {

    private readonly outputChannel: GeneralOutputChannel;

    constructor(outputChannel: GeneralOutputChannel) {
        this.outputChannel = outputChannel;
    }

    public run(): void {
        this.tryShowChannel();

        this.outputChannel.appendLine('starting...');
    }
    
    private tryShowChannel(): void {
        //TODO: Check config to show or not
        this.outputChannel.show();
    }
    
    public deactivate() {
        
    }
}

