declare global {
    interface DisquetteData {
            id: string;
            nom: string;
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

    interface JeuDisquette {
        name: string;
        data: JeuData | null;
    }

    interface PropsAjout {
        texte: string;
        jeu: JeuData | null;
        onTexte: (valeur: string) => void;
        onChoix: (jeu: JeuData) => void;
    }

    interface JeuData {
        id: number;
        name: string;
        url: string;
        cover?: {url: string};
    }
    
    interface JeuLocal {
        id: number;
        idApi: number | null;
        nom: string;
        coverUrl: string | null;
        url: string | null;
    }
}

export {};