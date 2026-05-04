# 🌐 Qu’est-ce que SQL ?

SQL (Structured Query Language) est le langage utilisé pour interroger et gérer des bases de données relationnelles (MySQL, PostgreSQL, SQL Server, Oracle, SQLite…).

Une base de données contient :
- des tables
- des colonnes (champs)
- des lignes (enregistrements)

Exemple de table `clients` :

| id | nom | email | ville |
|---|---|---|---|
| 1 | Dupont | dupont@mail.com | Namur |
| 2 | Martin | martin@mail.com | Bruxelles |
| 3 | Durand | durand@mail.com | Liège |

## 📌 1. Lire des données : SELECT

Sélectionner tout :
```sql
SELECT * FROM clients;
```

Sélectionner certaines colonnes :
```sql
SELECT nom, email FROM clients;
```

## 🔍 2. Filtrer les résultats : WHERE

```sql
SELECT * FROM clients
WHERE ville = 'Bruxelles';
```

Opérateurs courants :
- `=` égal
- `!=` ou `<>` différent
- `<`, `>`, `<=`, `>=`
- `LIKE` (recherche texte)
- `IN`
- `BETWEEN`

```sql
SELECT * FROM clients
WHERE nom LIKE 'Mar%';
```

## 🔢 3. Trier et limiter

Trier :
```sql
SELECT * FROM clients
ORDER BY nom ASC;
```

Limiter le nombre de résultats :
```sql
SELECT * FROM clients
LIMIT 5;
```

## ➕ 4. Ajouter des données : INSERT

```sql
INSERT INTO clients (nom, email, ville)
VALUES ('Dupont', 'dupont@mail.com', 'Namur');
```

## ✏️ 5. Modifier des données : UPDATE

⚠️ Toujours utiliser WHERE !
```sql
UPDATE clients
SET ville = 'Liège'
WHERE id = 3;
```

## ❌ 6. Supprimer des données : DELETE

```sql
DELETE FROM clients
WHERE id = 3;
```

⚠️ Sans WHERE, toute la table est supprimée.

## 🔗 7. Relations entre tables : JOIN

Exemple :
- `clients` (id, nom)
- `commandes` (id, client_id, date_commande)

```sql
SELECT clients.nom, commandes.date_commande
FROM clients
JOIN commandes ON clients.id = commandes.client_id;
```

## 📊 8. Fonctions utiles

Compter :
```sql
SELECT COUNT(*) FROM clients;
```

Grouper :
```sql
SELECT ville, COUNT(*) FROM clients
GROUP BY ville;
```

## 🧠 Bonnes pratiques

- Écris les mots-clés SQL en MAJUSCULES (lisibilité)
- Teste toujours tes SELECT avant un UPDATE ou DELETE
- Sauvegarde tes données importantes

