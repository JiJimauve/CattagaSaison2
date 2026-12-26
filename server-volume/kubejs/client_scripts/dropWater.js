

console.info('Client Drop Element Loaded Cattaga S2 ')
// No Removing Drop Fluid
ItemEvents.rightClicked('minecraft:bucket', event => {
	
  if(event.target.block != null) { https://github.com/kube-mods/kubejs/blob/2001/common/src/main/java/dev/latvian/mods/kubejs/level/BlockContainerJS.java
  
	if(event.target.block.getId() == 'kubejs:drop_fluid') { // 'kubejs:drop_fluid'
		event.cancel()	
	}
  }
})

