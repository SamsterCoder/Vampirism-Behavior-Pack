import { world, Player, system } from "@minecraft/server";

const hunger = new Map();

world.afterEvents.itemStartUse.subscribe((event) => {
    const player = event.source;

    if (player.typeId !== "minecraft:player") return;

    const isvampire = player.getDynamicProperty("isvampire") ?? false;
    if (isvampire !== true) return;

    const hungerComponent = player.getComponent("minecraft:player.hunger");

    if (hungerComponent) {
        hunger.set(player.id, hungerComponent.currentValue);
    }
});

world.afterEvents.itemCompleteUse.subscribe((event) => {
    const player = event.source;

    if (player.typeId !== "minecraft:player") return;

    const isvampire = player.getDynamicProperty("isvampire") ?? false;
    if (isvampire !== true) return;

    const oldHunger = hunger.get(player.id);

    if (oldHunger !== undefined) {
        const hungerComponent = player.getComponent("minecraft:player.hunger");

        if (hungerComponent) {
            hungerComponent.setCurrentValue(oldHunger);
        }

        hunger.delete(player.id);
    }
});