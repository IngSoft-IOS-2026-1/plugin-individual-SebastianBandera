export class ExtensionStatus {

    private _sourceTGZ: string;
    private _imageName: string;
    private _ready!: boolean;
    private _status: string;

    constructor(sourceTGZ: string, imageName: string) {
        this._sourceTGZ = sourceTGZ;
        this._imageName = imageName;
        this._ready = false;
        this._status = "";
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
    public get status(): string {
        return this._status;
    }
    public set status(value: string) {
        this._status = value;
    }
}