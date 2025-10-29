# Backend de gestion immobilière

## Fonctionnalités

* CRUD pour les propriétés 
* Gestion des locataires 
* Planification et suivi de la maintenance
* Chargement automatique des données à partir de fichiers CSV au démarrage
* API RESTful

### Prérequis

* **Java 21**
* **PostgreSQL 15+**
* **Maven**

### Configuration

1. Créer une base de données PostgreSQL nommée `propertydb` et metter à jour les identifiants dans `src/main/resources/application.properties` si nécessaire.
2. Compiler et exécuter l’application :

   ```sh
   mvn spring-boot:run
   ```
3. L’API sera disponible à l’adresse : `http://localhost:8080/api/`
4. Interface Swagger UI : `http://localhost:8080/swagger-ui.html`

### Chargement des données

* Au démarrage, l’application efface la base de données et charge les données à partir des fichiers CSV situés dans le dossier `data/`.

## Points d’accès de l’API

* `/api/properties` — CRUD des propriétés
* `/api/tenants` — CRUD des locataires
* `/api/maintenance` — CRUD des opérations de maintenance

## Démonstration

* Importer le projet dans l'IDE et exécuter `PropertyManagerApplication.java`.
* Utiliser **Swagger UI** ou **Postman** pour interagir avec l’API.

