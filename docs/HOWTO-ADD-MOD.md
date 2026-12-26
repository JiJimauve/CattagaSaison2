# Ajouter un mod dans le modpack

Le modpack utilise packwiz pour gérer les mods et construire le modpack.
Pour ajouter un mod, suivez la procédure suivante :

```bash
cd packwiz/modpack
```  

*Installation d'un mod Modrinth*
```bash
../packwiz modrinth add "<lien_modrinth>"
```

*Installation d'un mod Curseforge*
```bash
../packwiz curseforge add "<lien_modrinth>"
```

Ensuite, vous pouvez reconstruire le modpack :
```bash
../packwiz modrinth export
```
