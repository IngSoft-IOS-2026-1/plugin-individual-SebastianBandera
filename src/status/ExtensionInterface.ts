import { Commands } from '../delegates/vscode/Commands';
import { OutputChannel } from '../delegates/vscode/OutputChannel';
import { Window } from '../delegates/vscode/Window';

export interface ExtensionInterface {

    outputChannel: OutputChannel;

    window: Window;

    commands: Commands;

    extensionPath: string;
}