import { ExtensionInterface } from "../status/ExtensionInterface";
import { ExtensionStatus } from "../status/ExtensionStatus";

export class ContainerService {

    private readonly extensionInterface: ExtensionInterface;
    private readonly extensionStatus: ExtensionStatus;

    constructor(extensionInterface: ExtensionInterface, extensionStatus: ExtensionStatus) {
        this.extensionInterface = extensionInterface;
        this.extensionStatus = extensionStatus;
    }

    
}