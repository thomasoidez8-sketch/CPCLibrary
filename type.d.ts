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

    interface PropsAjout {
        texte: string;
        setTexte: (valeur: string) => void;
    }

    interface JeuData {
        id: number;
        name: string;
        cover?: {url: string};
    }
}

export {};