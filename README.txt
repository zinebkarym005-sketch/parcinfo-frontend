=================================================
FRONTEND PARCINFO - Guide de demarrage
=================================================

ETAPE 1 - Installer les dependances
-------------------------------------
Ouvrir un terminal dans ce dossier, puis taper :

    npm install

(Attendre que ca termine, ca peut prendre 1-2 minutes)


ETAPE 2 - Lancer le projet
-------------------------------------
Toujours dans le terminal, taper :

    npm run dev

Le terminal va afficher une adresse, generalement :

    http://localhost:5173

Ouvrir cette adresse dans le navigateur.


ETAPE 3 - Verifier que le backend tourne
-------------------------------------
IMPORTANT : le backend Spring Boot (IntelliJ) doit etre
lance AVANT d'utiliser le frontend, sinon le login ne marchera pas.

Le backend doit tourner sur : http://localhost:8080


ETAPE 4 - Se connecter
-------------------------------------
Email : sara.alami@parc.ma
Mot de passe : password123


PROBLEMES FREQUENTS
-------------------------------------
- Erreur "Network Error" au login -> le backend Spring Boot
  n'est pas lance, ou tourne sur un autre port.

- Erreur CORS dans la console du navigateur -> verifier que
  SecurityConfig.java contient bien la configuration CORS
  (autorisant localhost:5173).

- Page blanche -> ouvrir la console du navigateur (F12) pour
  voir l'erreur exacte.
