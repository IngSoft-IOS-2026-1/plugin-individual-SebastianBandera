import * as vscode from 'vscode';
import { ExtensionMain } from './services/ExtensionMain';
import { VsCodeOutputChannel } from './delegates/VsCodeOutputChannel';
import { VsCodeWindow } from './delegates/VsCodeWindow';

let vscodeOutput: vscode.OutputChannel;

let extensionMain: ExtensionMain;
let outputChannel: VsCodeOutputChannel;
let window: VsCodeWindow;

export async function activate(context: vscode.ExtensionContext): Promise<void> {
    preInit(context);
    loadStartupComponents(context);

    extensionMain = new ExtensionMain(outputChannel, window);
    void extensionMain.run();

    context.subscriptions.push(vscodeOutput);
}

function loadStartupComponents(context: vscode.ExtensionContext): void {
    vscodeOutput = vscode.window.createOutputChannel(
        context.extension.packageJSON.displayName
    );

    window = new VsCodeWindow();

    outputChannel = new VsCodeOutputChannel(vscodeOutput);
}

function preInit(context: vscode.ExtensionContext): void {
    if (context.extensionMode !== vscode.ExtensionMode.Production) {
        vscode.window.showInformationMessage(
            context.extension.packageJSON.displayName + ' starts'
        );
    }
}

export function deactivate(): void {
    extensionMain?.deactivate?.();
}