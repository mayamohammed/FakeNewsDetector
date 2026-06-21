Présentation de l'application
=============================

But
----
Cette application Streamlit fournit une interface pour détecter de la désinformation (fake news) en combinant des règles simples, de l'analyse de sentiment et un modèle ML chargé depuis `model.pkl`. Elle contient plusieurs pages : analyse de texte, vérification d'image, analyse vidéo simulée, analyse de réseaux sociaux, assistant IA, dashboard et une page About.

Installation et exécution
-------------------------
Pré-requis : Python 3.8+.

1. Créer et activer un environnement virtuel (recommandé) :

   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

2. Installer les dépendances (déjà installées dans `.venv` lors de la session) :

   ```bash
   .venv/bin/python -m pip install -r requirements.txt
   ```

   Si `requirements.txt` n'existe pas, installez à la main :

   ```bash
   .venv/bin/python -m pip install streamlit textblob pillow bcrypt requests matplotlib scikit-learn
   ```

3. Lancer l'application :

   ```bash
   .venv/bin/python -m streamlit run app.py
   ```

4. Accéder à l'URL indiquée par Streamlit (par défaut http://localhost:8501).

Remarques :
- Un virtualenv nommé `.venv` a été créé et l'app a été lancée en arrière-plan dans ce workspace.
- Les logs sont redirigés vers `streamlit.log` si l'application est lancée en arrière-plan.

Structure et fichiers importants
-------------------------------
- `app.py` : code principal de l'application Streamlit (interface, logique d'authentification, pages, détection).
- `model.pkl` : modèle ML pré-entraîné (chargé avec pickle).
- `vectorizer.pkl` : vecteur de transformation du texte pour le modèle ML.
- `train.py` : script d'entraînement (présent mais non obligatoire pour l'exécution).
- `users.json` : fichier JSON simple qui stocke les utilisateurs (noms d'utilisateurs -> hash bcrypt).
- `users.db` : base SQLite (également préparée mais l'app utilise `users.json` pour l'authentification actuelle).
- `.venv/` : environnement virtuel local créé pour exécuter l'app.
- `streamlit.log` : (optionnel) fichier de logs si l'app est démarrée en arrière-plan avec redirection.

Comportement et logique principale
----------------------------------
1. Authentification
- L'application gère l'inscription et la connexion via `users.json`.
- Les mots de passe sont hachés avec `bcrypt` avant d'être stockés.

2. Chargement des modèles
- `model.pkl` et `vectorizer.pkl` sont chargés au démarrage. Le code suppose que ces fichiers existent et sont compatibles.

3. Pages principales
- Home : champ texte pour analyser un article/post. Détection hybride = règles heuristiques (mots-clés) + score de confiance (valeurs fixes). Analyse de sentiment via TextBlob.
- Image Verification : upload d'image et score simulé (utilise `random` pour une démo).
- Video Analysis : upload vidéo et score simulé (démo / placeholder).
- Social Media Analysis : combine heuristiques et prédiction ML (transforme le texte avec `vectorizer` et utilise `model.predict`).
- AI Assistant : réponses codées en dur pour des questions courantes.
- Dashboard : statistiques et graphiques statiques.

Notes de sécurité et points à surveiller
---------------------------------------
- La clé `API_KEY` est codée en dur dans `app.py`. Si vous utilisez une clé valide pour NewsAPI, il vaut mieux la mettre dans une variable d'environnement ou un fichier `.env` et ne pas la committer.
- `users.json` contient les utilisateurs hachés ; gardez ce fichier privé.
- Le serveur Streamlit expose un port HTTP (8501). Ne l'exposez pas publiquement sans contrôle d'accès.

Limitations connues
-------------------
- Beaucoup de modules (image, vidéo) sont des placeholders : ils simulent des scores aléatoires et n'effectuent pas de vraie détection forensique.
- La logique heuristique de détection repose sur la présence de mots-clés et retourne des scores/confidences fixes — ce n'est pas une solution robuste en production.
- L'UI et la logique d'analyse n'ont pas de tests automatisés intégrés.

Améliorations possibles
-----------------------
- Déplacer l'API key hors du code et utiliser `python-dotenv`.
- Remplacer les simulations images/vidéos par des modèles réels (ex : détecteurs de deepfake, analyse EXIF pour images).
- Ajouter des tests unitaires et d'intégration.
- Utiliser la base SQLite (`users.db`) pour centraliser l'authentification au lieu de `users.json`.
- Rendre la page `Real-Time News` tolérante aux erreurs réseau et afficher les erreurs si l'API rate-limit.

Commandes utiles
-----------------
- Lancer localement (avec venv) : `.venv/bin/python -m streamlit run app.py`
- Lancer en arrière-plan et rediriger logs :

  ```bash
  nohup .venv/bin/python -m streamlit run app.py --server.port 8501 --server.headless true > streamlit.log 2>&1 &
  ```

- Voir les logs en direct : `tail -f streamlit.log`
- Arrêter le serveur : `kill <PID>` (PID affiché par la commande d'arrière-plan)

Dépannage rapide
-----------------
- Erreur "No module named streamlit" : activez `.venv` ou installez Streamlit dans l'environnement utilisé.
- Erreur lors du chargement de `model.pkl` ou `vectorizer.pkl` : assurez-vous que les fichiers existent et ont été sérialisés avec la même version de scikit-learn.

Questions / suite
-----------------
Si vous voulez, je peux :
- Générer un `requirements.txt` précis pour le projet.
- Extraire et documenter les fonctions clés d'`app.py` séparément.
- Réécrire la gestion de l'auth pour utiliser `users.db` (SQLite) au lieu de `users.json`.

Fin
