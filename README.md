# CPC Library

CPC Library est une application mobile vous permettant d'organiser votre bibliothèque de disquettes pour votre Amstrad CPC 6128 ! Vous pouvez renseigner dans l'application les jeux contenus sur votre disquette et ainsi savoir où retrouver votre jeu sans insérer chaque disquette.

## API utilisée

Grâce à l'API d'IGDB vous pouvez accéder directement à la page IGDB de votre jeu en cliquant dessus ! (A condition que ce dernier soit référencé sur le site, auquel cas la description de votre jeu ne se limitera qu'à son nom.)

## Installation

1. Installer les dépendances

   ```bash
   npm install
   ```

2. Créer un fichier .env

   ```bash
   cp .env.example .env
   ```

3. Compléter le .env avec les clés API

4. Lancer l'application

   ```bash
   npx expo start
   ```

## Images de l'application

![](./assets/Captures/accueil.png)
Ecran d'accueil

![](./assets/Captures/liste.png)
Liste de vos disquettes

![](./assets/Captures/modale.png)
Visualisation des jeux contenus dans la disquette

![](./assets/Captures/form.png)
Page d'ajout d'une nouvelle disquette

### Usage de l'IA

L'IA a principalement été utilisée afin de comprendre les spécificités du TypeScript ainsi que pour l'usage des bibliothèques supplémentaires, tel que expo-sqlite.
Elle a également servi au débug et à trouver la cause du disfonctionnement rapidement et en comprendre la cause.
Enfin elle a aussi été en grande partie utilisé pour comprendre le fonctionnement des appels de l'API et de la génération du token.