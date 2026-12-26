

const CONCERNED_FLUID = [
    {id:'kubejs:drop_fluid', fluid: Fluid.getType('kubejs:drop_fluid'), damage: 2}
]
	
console.info('Server Drop Element Loaded Cattaga S2 ')

// --------------------------
// Hit when inside

// -----------------------------
// Utils

const $MutableBlockPos = Java.loadClass('net.minecraft.core.BlockPos$MutableBlockPos')
const EmptyFluid = Java.loadClass('net.minecraft.world.level.material.EmptyFluid')
const fluidLevel = (player, fluid) => {
    const boundingBox = player.getBoundingBox().deflate(0.001)
    const xMin = Math.floor(boundingBox.minX)
    const xMax = Math.ceil(boundingBox.maxX)
    const yMin = Math.floor(boundingBox.minY)
    const yMax = Math.ceil(boundingBox.maxY)
    const zMin = Math.floor(boundingBox.minZ)
    const zMax = Math.ceil(boundingBox.maxZ)
    const mutPos = new $MutableBlockPos()

    for (let x = xMin; x < xMax; x++) {
        for (let y = yMin; y < yMax; y++) {
            for (let z = zMin; z < zMax; z++) {
                mutPos.set(x, y, z)
                const fluidState = player.level.getFluidState(mutPos)
				
				if (fluidState.isEmpty()) 
				{
					continue;
				}

                if (fluidState.is(fluid.source) || fluidState.is(fluid.flowing) && y + fluidState.getHeight(player.level, mutPos) >= boundingBox.minY)
					
                    return fluidState.getAmount();
            }
        }
    }
    return -1
}



PlayerEvents.tick(event => {
    const player = event.player
	
    for (const entry of CONCERNED_FLUID) {
		const lvl = fluidLevel(player, entry.fluid)
		if (lvl > 0) {
			player.attack(player.damageSources().lava(), lvl)
			break
		}
    }
})
