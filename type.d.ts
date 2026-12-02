declare global {
    interface DisquetteData {
            id: string;
        }

    interface TabIconProps {
        focused: boolean;
        icon: ImageSourcePropType;
    }

    interface AppTab {
        name: string;
        title: string;
        icon: ImageSourcePropType;
    }
}

export {};