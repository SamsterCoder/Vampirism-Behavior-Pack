import { world, Player, system } from "@minecraft/server";

world.afterEvents.itemUse.subscribe((event) => {
    const {itemStack} = event;
    const player = event.source;

    if (player instanceof Player && itemStack?.typeId === "vp:vampire_fangs") {
        let isvampire = player.getDynamicProperty("isvampire") ?? false;

        if (isvampire === false) {
            becomeVampire(player);
        } else {
            player.sendMessage("Du bist schon ein Vampir!")
        }
    }
});

function becomeVampire(player) {
    let timer = 10;

    const interval = system.runInterval(() => {
        player.runCommand(`titleraw ${player.name} actionbar {"rawtext":[{"text":"§cZeit Bis du ein Vampir bist:§r "},{"text":"${timer}"}]}`);

        timer--;

        if (timer < 0) {
            system.clearRun(interval);
            player.setDynamicProperty("isvampire", true);
        }
    }, 20);
}
