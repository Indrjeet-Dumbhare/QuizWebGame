import kaplay from "kaplay";
import menu from "./scene/menu.js";
import level1 from "./scene/level1.js";


export const k = kaplay({
	width: 420,
	height: 238,
	scale: 3,
	background: [0, 0, 0],
});
k.setGravity(1200);
// Load assets
k.loadSprite("player", "assets/sprites/player.png");
k.loadSprite("greentop","assets/tiles/greentop.png");
k.loadSprite("soil","assets/tiles/soil.png");
k.loadSprite("door","assets/tiles/door.png");
// Register scenes
k.scene("menu", menu);
k.scene("level1", level1);

// Start game at menu
k.go("menu");
