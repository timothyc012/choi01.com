export interface CanvasColorWheelProps {
    value: string;
    onPickWhite?: () => void;
    onChange: (value: string) => void;
}
export declare function colorToHex(value: string): string;
export declare function CanvasColorWheel({ value, onChange, onPickWhite }: CanvasColorWheelProps): import("react").JSX.Element;
//# sourceMappingURL=CanvasColorWheel.d.ts.map