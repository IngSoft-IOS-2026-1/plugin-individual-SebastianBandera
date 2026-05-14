import { exec } from 'child_process';

import * as vscode from 'vscode';

import { Task } from './Task';
import { OutputChannel } from '../../delegates/vscode/OutputChannel';
import { VsCodeWindow } from '../../delegates/VsCodeWindow';
import { ExtensionInterface } from '../../status/ExtensionGeneralStatus';

export class DockerCheckTask implements Task {

    private readonly extensionInterface: ExtensionInterface;

    constructor(extensionInterface: ExtensionInterface) {
        this.extensionInterface = extensionInterface;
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
                            this.extensionInterface.outputChannel.appendLine(msg);
                            this.extensionInterface.window.showError(msg);

                            resolve(false);

                            return;
                        }

                        this.extensionInterface.outputChannel.appendLine('Docker detected successfully');

                        resolve(true);
                    }
                );
            }
        );
    }
}