import * as vscode from 'vscode';
import { ExtensionMain } from './services/ExtensionMain';
import { GeneralOutputChannel } from './delegates/GeneralOutputChannel';

let vscodeOutput: vscode.OutputChannel;

let extensionMain: ExtensionMain;
let outputChannel: GeneralOutputChannel;

export function activate(context: vscode.ExtensionContext): void {
    preInit(context);
    loadStartupComponents(context);

    extensionMain = new ExtensionMain(outputChannel);
    extensionMain.run();

    context.subscriptions.push(vscodeOutput);
}

function loadStartupComponents(context: vscode.ExtensionContext): void {
    vscodeOutput = vscode.window.createOutputChannel(
        context.extension.packageJSON.displayName
    );

    outputChannel = new GeneralOutputChannel(vscodeOutput);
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