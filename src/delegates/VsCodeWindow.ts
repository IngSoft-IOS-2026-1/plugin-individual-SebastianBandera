import * as vscode from 'vscode';
import { Window } from './vscode/Window';

export class VsCodeWindow implements Window {

    showInfo(message: string): void {
        vscode.window.showInformationMessage(
            message
        );
    }

    showWarning(message: string): void {
        vscode.window.showWarningMessage(
            message
        );
    }

    showError(message: string): void {
        vscode.window.showErrorMessage(
            message
        );
    }

    getActiveTextEditor(): string {
        return vscode.window.activeTextEditor?.document?.fileName ?? "";
    }
    
}