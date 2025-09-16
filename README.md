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

typescript_td_car/
├── src/
│   ├── models/
│   │   ├── Car.ts
│   │   ├── Driver.ts
│   │   └── Race.ts
│   │
│   └── index.ts
│
├── package.json
├── tsconfig.json
└── README.md

---

## ⚙️ Installation et exécution

### 1. Cloner le projet
```bash
git clone https://github.com/JuanPampa/typescript_td_car
cd typescript_td_car
