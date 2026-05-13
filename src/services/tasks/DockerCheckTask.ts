import { exec } from 'child_process';

import * as vscode from 'vscode';

import { Task } from './Task';
import { OutputChannel } from '../../delegates/vscode/OutputChannel';
import { VsCodeWindow } from '../../delegates/VsCodeWindow';

export class DockerCheckTask implements Task {

    private readonly outputChannel: OutputChannel;
    private readonly window: VsCodeWindow;

    constructor(outputChannel: OutputChannel, window: VsCodeWindow) {
        this.outputChannel = outputChannel;
        this.window = window;
    }

    shouldRun(): boolean {
        return true;
    }

    run(): Promise<boolean> {
        return new Promise(
            (resolve) => {

                exec(
                    'docker info',
                    (
                        error,
                        stdout,
                        stderr
                    ) => {
                        if (error) {
                            const msg = 'Docker is not installed or permission denied. Docker is required.';
                            this.outputChannel.appendLine(msg);
                            this.window.showError(msg);

                            resolve(false);

                            return;
                        }

                        this.outputChannel.appendLine('Docker detected successfully');

                        resolve(true);
                    }
                );
            }
        );
    }
}