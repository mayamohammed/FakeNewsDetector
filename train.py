import pandas as pd
import pickle
import nltk
import re

# Télécharger stopwords
nltk.download('stopwords')

# NLP
from nltk.corpus import stopwords
from nltk.stem.porter import PorterStemmer

# Machine Learning
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# =========================
# INITIALISATION NLP
# =========================

ps = PorterStemmer()

# ✅ OPTIMISATION IMPORTANTE
# Charger stopwords UNE seule fois
stop_words = set(stopwords.words('english'))

# =========================
# FONCTION PREPROCESSING
# =========================

def preprocess_text(text):

    # Vérifier si texte vide
    if pd.isnull(text):
        return ""

    # Lowercase
    text = text.lower()

    # Supprimer caractères spéciaux
    text = re.sub(r'[^a-zA-Z]', ' ', text)

    # Découper les mots
    words = text.split()

    # Stopwords + stemming
    cleaned_words = []

    for word in words:

        if word not in stop_words:
            stemmed_word = ps.stem(word)
            cleaned_words.append(stemmed_word)

    # Retourner texte nettoyé
    return " ".join(cleaned_words)

# =========================
# CHARGEMENT DATASETS
# =========================

print("Chargement des datasets...")

fake_df = pd.read_csv("Fake.csv")
true_df = pd.read_csv("True.csv")

# Labels
fake_df["label"] = "FAKE"
true_df["label"] = "TRUE"

# Fusion datasets
df = pd.concat([fake_df, true_df])

# Colonnes utiles
df = df[["text", "label"]]

# Mélanger les données
df = df.sample(frac=1, random_state=42)

print("Datasets fusionnés ✅")

# =========================
# PREPROCESSING NLP
# =========================

print("Nettoyage NLP en cours...")

df["text"] = df["text"].apply(preprocess_text)

print("Preprocessing terminé ✅")

# =========================
# VARIABLES
# =========================

X = df["text"]
y = df["label"]

# =========================
# TRAIN / TEST SPLIT
# =========================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print("Train/Test split terminé ✅")

# =========================
# TF-IDF
# =========================

vectorizer = TfidfVectorizer(max_features=50000)

X_train_vectorized = vectorizer.fit_transform(X_train)
X_test_vectorized = vectorizer.transform(X_test)

print("Vectorisation TF-IDF terminée ✅")

print("Train shape :", X_train_vectorized.shape)
print("Test shape :", X_test_vectorized.shape)

# =========================
# MODÈLE IA
# =========================

print("Entraînement du modèle IA...")

model = LogisticRegression(max_iter=1000)

model.fit(X_train_vectorized, y_train)

print("Modèle entraîné ✅")

# =========================
# PRÉDICTIONS
# =========================

y_pred = model.predict(X_test_vectorized)

# Accuracy
accuracy = accuracy_score(y_test, y_pred)

print(f"\nAccuracy : {accuracy * 100:.2f}%")

# =========================
# SAUVEGARDE
# =========================

with open("model.pkl", "wb") as model_file:
    pickle.dump(model, model_file)

with open("vectorizer.pkl", "wb") as vectorizer_file:
    pickle.dump(vectorizer, vectorizer_file)

print("\nModèle et vectorizer sauvegardés ✅")

print("\n🎉 Entraînement terminé avec succès !")