export class ExtensionStatus {

    private sourceTGZ: string;
    private imageName: string;

    constructor(sourceTGZ: string, imageName: string) {
        this.sourceTGZ = sourceTGZ;
        this.imageName = imageName;
    }

    getSourceTGZ(): string {
        return this.sourceTGZ;
    }

    getImageName(): string {
        return this.imageName;
    }
}