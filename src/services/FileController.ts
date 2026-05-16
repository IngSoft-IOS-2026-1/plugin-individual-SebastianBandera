import { spawn } from 'child_process';

import * as path from 'path';

import { ExtensionInterface } from "../status/ExtensionInterface";
import { ExtensionStatus } from "../status/ExtensionStatus";

export class FileController {
    private readonly extensionInterface: ExtensionInterface;
    private readonly extensionStatus: ExtensionStatus;

    constructor(extensionInterface: ExtensionInterface, extensionStatus: ExtensionStatus) {
        this.extensionInterface = extensionInterface;
        this.extensionStatus = extensionStatus;
    }

    public async process(activeFile: string): Promise<void> {
        this.extensionInterface.outputChannel.appendLine("process active file: " + activeFile);
        const copied = await this.extensionStatus
                                    .getContainerService()
                                    .copyFileToCodeFolder(
                                        activeFile
                                    );
    }
}