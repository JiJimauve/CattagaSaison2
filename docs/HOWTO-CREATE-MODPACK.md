# Création et release d'un modpack

La création d'un modpack est automatique via le CI, à chaque création et push d'un tag.

> #### Format du tag
> Le format doit suivre la convention "Semantic Versioning": 
> ```
> [major].[minor].[patch](-rc123|beta)
> ```
> Par convention, la valeur `major` est fixée à 2 (saison 2 toussa là...)  
> Exemples de formats et leur validité :
> - ☑️ 2.0.0
> - ☑️ 2.10.24
> - ☑️ 2.1.4-rc42
> - ☑️ 2.1.4-beta
> - ❌ 3.0.0
> - ❌ a.b.c

Pour suivre la progression de la release, aller sur [la page Actions du repo](https://github.com/JiJimauve/CattagaSaison2/actions) 
et cliquer sur le workflow correspondant au tag.
> ℹ️ Si vous avez push le tag et le commit en même temps, il y a deux workflow avec le même nom.   
> Cliquez sur celui avec le tag.

Si le workflow s'est exécuté avec succès, une release avec le nom du tag devrait avoir été créée sur
[la page des releases](https://github.com/JiJimauve/CattagaSaison2/releases)., **mais n'est pas publié !**

Pour la publier, éditez là, ajoutez une description et passez de "Draft" à "Published".
> ℹ️ Il est conseillé de tester le modpack avant de le publier.

### ⚠️ Release =/= Déploiement
Le modpack est créé mais n'est pas encore déployé sur le serveur.  
Un modpack peut ne pas arriver à se connecter si le serveur n'a pas été mis à jour.  
Une partie solo devrait cependant fonctionner.

Voir [HOWTO-DEPLOY.md](./HOWTO-DEPLOY.md) pour le déploiement.
