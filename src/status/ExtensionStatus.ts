export class ExtensionStatus {

    private _sourceTGZ: string;
    private _imageName: string;
    private _ready!: boolean;
    private _missing: string;

    constructor(sourceTGZ: string, imageName: string) {
        this._sourceTGZ = sourceTGZ;
        this._imageName = imageName;
        this._ready = false;
        this._missing = "";
    }

    public get sourceTGZ(): string {
        return this._sourceTGZ;
    }
    public set sourceTGZ(value: string) {
        this._sourceTGZ = value;
    }
    public get imageName(): string {
        return this._imageName;
    }
    public set imageName(value: string) {
        this._imageName = value;
    }
    public get ready(): boolean {
        return this._ready;
    }
    public set ready(value: boolean) {
        this._ready = value;
    }
    public get missing(): string {
        return this._missing;
    }
    public set missing(value: string) {
        this._missing = value;
    }
}