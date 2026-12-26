# Développement

## Mods Java natif
Nous avons actuellement deux mods java natifs : 
- Minedevice (smartphone)   
  Emplacement: `./MC-Device`  
  Maintenu par @xurei
- Corruption  
  Emplacement: `./added-mods/homemade/corruption-1.20.1`  
  Maintenu par @JiJimauve

Les mods java sont automatiquement compilés et intégrés via le CI, voir [CI-BUILD.md](./CI-BUILD.md).  
Si vous souhaitez créer un autre mod Java, il faudra modifier la configuration du CI pour l'intégrer au modpack.

## KubeJS
Le modpack intègre KubeJS, permettant de créer des blocs et interactions simples en Javascript.
Si les modifications sont server-only, il est possible de les intégrer à chaud sans avoir à 
redémarrer le serveur.

Le dossier KubeJS se trouve dans `server-volume/kubejs`. Il est automatiquement intégré dans le modpack dans le CI.

Voir https://kubejs.com/ et https://kubejs.com/wiki/tutorials
