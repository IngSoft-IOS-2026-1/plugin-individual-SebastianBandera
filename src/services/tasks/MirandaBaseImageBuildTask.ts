import * as path from 'path';
import { spawn } from 'child_process';
import { Task } from './Task';
import { OutputChannel } from '../../delegates/vscode/OutputChannel';
import { VsCodeWindow } from '../../delegates/VsCodeWindow';

export class MirandaBaseImageBuildTask
implements Task {

    private readonly IMAGE_NAME = 'miranda-base';
    private readonly outputChannel: OutputChannel;
    private readonly window: VsCodeWindow;
    private readonly extensionPath: string;
    private readonly sourceTGZ: string;

    constructor(outputChannel: OutputChannel, window: VsCodeWindow, extensionPath: string, sourceTGZ: string) {
        this.outputChannel = outputChannel;
        this.window = window;
        this.extensionPath = extensionPath;
        this.sourceTGZ = sourceTGZ;
    }

    shouldRun(): boolean {
        return true;
    }

    run(): Promise<boolean> {
        return new Promise(
            (resolve) => {
                const dockerfileDir =
                    path.join(
                        this.extensionPath,
                        'resources'
                    );

                const args = [
                    'build',
                    '--build-arg',
                    `MIRANDA_TGZ=${path.basename(this.sourceTGZ)}`,
                    '-t',
                    this.IMAGE_NAME,
                    dockerfileDir
                ];

                this.outputChannel.appendLine(`Building Miranda image...`);

                this.outputChannel.appendLine("> docker " + args.join(' '));

                const process =
                    spawn(
                        'docker',
                        args
                    );

                process.stdout.on(
                    'data',
                    (data) => {
                        this.outputChannel.appendLine(
                            data.toString()
                        );
                    }
                );

                process.stderr.on(
                    'data',
                    (data) => {
                        this.outputChannel.appendLine(
                            data.toString()
                        );
                    }
                );

                process.on(
                    'close',
                    (code) => {
                        if (code !== 0) {
                            const msg = 'Failed to build Miranda Docker image.';

                            this.outputChannel.appendLine(msg);
                            this.window.showError(msg);

                            resolve(false);

                            return;
                        }

                        this.outputChannel.appendLine('Miranda Docker image built successfully.');

                        resolve(true);
                    }
                );
            }
        );
    }
}