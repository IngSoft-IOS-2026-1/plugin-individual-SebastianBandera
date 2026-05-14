import * as path from 'path';
import { spawn } from 'child_process';
import { Task } from './Task';
import { OutputChannel } from '../../delegates/vscode/OutputChannel';
import { VsCodeWindow } from '../../delegates/VsCodeWindow';
import { ExtensionInterface } from '../../status/ExtensionGeneralStatus';
import { ExtensionStatus } from '../../status/ExtensionStatus';

export class MirandaBaseImageBuildTask implements Task {

    private readonly extensionInterface: ExtensionInterface;
    private readonly extensionStatus: ExtensionStatus;

    constructor(extensionInterface: ExtensionInterface, extensionStatus: ExtensionStatus) {
        this.extensionInterface = extensionInterface;
        this.extensionStatus = extensionStatus;
    }

    shouldRun(): boolean {
        return true;
    }

    run(): Promise<boolean> {
        return new Promise(
            (resolve) => {
                const dockerfileDir =
                    path.join(
                        this.extensionInterface.extensionPath,
                        'resources'
                    );

                const args = [
                    'build',
                    '--build-arg',
                    `MIRANDA_TGZ=${path.basename(this.extensionStatus.getSourceTGZ())}`,
                    '-t',
                    this.extensionStatus.getImageName(),
                    dockerfileDir
                ];

                this.extensionInterface.outputChannel.appendLine(`Building Miranda image...`);

                this.extensionInterface.outputChannel.appendLine("> docker " + args.join(' '));

                const process =
                    spawn(
                        'docker',
                        args
                    );

                process.stdout.on(
                    'data',
                    (data) => {
                        this.extensionInterface.outputChannel.appendLine(
                            data.toString()
                        );
                    }
                );

                process.stderr.on(
                    'data',
                    (data) => {
                        this.extensionInterface.outputChannel.appendLine(
                            data.toString()
                        );
                    }
                );

                process.on(
                    'close',
                    (code) => {
                        if (code !== 0) {
                            const msg = 'Failed to build Miranda Docker image.';

                            this.extensionInterface.outputChannel.appendLine(msg);
                            this.extensionInterface.window.showError(msg);

                            resolve(false);

                            return;
                        }

                        this.extensionInterface.outputChannel.appendLine('Miranda Docker image built successfully.');

                        resolve(true);
                    }
                );
            }
        );
    }
}