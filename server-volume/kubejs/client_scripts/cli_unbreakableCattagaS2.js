
// Safe is not breakable
BlockEvents.broken('supplementaries:safe', event => {
	event.player.tell("Ce bloc est visiblement incassable");
	event.cancel()
})


// netherite_door is not breakable
BlockEvents.broken('supplementaries:netherite_door', event => {
	event.player.tell("Ce bloc est visiblement incassable");
	event.cancel()
})


// No Removing Drop Fluid
ItemEvents.entityInteracted('minecraft:bucket', event => {
  if(event.target.type == 'kubejs:drop_fluid') {
	  console.info('No picking up DROP FLUID !')
	  event.cancel()
  }
})
