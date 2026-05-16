import { OutputChannel }
from '../delegates/vscode/OutputChannel';

import { VsCodeWindow }
from '../delegates/VsCodeWindow';

export interface ExtensionInterface {

    outputChannel: OutputChannel;

    window: VsCodeWindow;

    extensionPath: string;
}