# 🏎️ Projet TypeScript – TD Simulation de course

## Auteur
- **Nom :** Jean-Edmond NELET  
- **École :** Télécom Saint-Étienne  

---

## 🎯 Description
Ce projet est une simulation de **course de Formule 1** en **TypeScript**.

---

## 🚀 Fonctionnalités principales

- **Car (Voiture)**
  - Propriétés : `model`, `brand`, `color`, `year`, `speed`, `started`
  - Méthodes : `start()`, `stop()`, `accelerate()`
  - Getters et setters pour `speed` et `started`

- **Driver (Pilote)**
  - Propriétés : `name`, `experience`, `car?`
  - Méthode : `assignCar()`

- **Race (Course)**
  - Générique `Race<T extends Driver>`
  - Ajout de participants
  - Simulation d’une course avec **accélérations aléatoires**
  - Détermination automatique du **vainqueur**

---

## 📁 Structure du projet

src/
│
├── models/
│ ├── Car.ts # Classe Car
│ ├── Driver.ts # Classe Driver
│ └── Race.ts # Classe Race<T>
│
├── utils/
│ └── decorators.ts # Décorateurs (logger de méthodes)
│
└── index.ts # Point d’entrée de l’application

---

## ⚙️ Installation et exécution

### 1. Cloner le projet
```bash
git clone <url-du-repo>
cd <nom-du-projet>
