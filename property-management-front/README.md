# Property Management - Frontend

Application web de gestion immobilière développée avec Angular pour gérer les propriétés, locataires et tâches de maintenance.

## Technologies Utilisées
- **Angular 20.3** 
- **Angular Material** 
- **NgRx** 
- **RxJS** 
- **TypeScript** 
- **SCSS** 
- **Jasmine + Karma** 
- **Angular Universal (SSR)**


## Installation et Lancement

### Prérequis
- Node.js (version 18+)
- Angular CLI (`npm install -g @angular/cli`)

### Installation
```bash
# Cloner le projet
git clone <repository-url>
cd property-management-front

# Installer les dépendances
npm install
```

### Développement
```bash
ng serve

# L'application sera accessible sur http://localhost:4200
```

### Tests
```bash
ng test

# Tests unitaires en mode headless (CI/CD)
ng test --watch=false --browsers=ChromeHeadless

# Tests avec couverture de code
ng test --code-coverage
```


## Fonctionnalités
### Gestion des Propriétés
### Gestion des Locataires  
### Gestion de la Maintenance
### Interface Utilisateur


## Configuration
### Variables d'environnement
```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080/api'  // URL du backend Spring Boot
};
```
### Intégration Backend
- API REST avec Spring Boot sur le port 8080
- Communication HTTP via HttpClient
- Gestion d'erreurs et fallbacks
- Normalisation des réponses API

