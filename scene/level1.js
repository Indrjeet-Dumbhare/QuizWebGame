import { k } from "../main.js";
import createPlayer from "../entities/player.js";
export default function level1() {

	const map = [
	
	'                              ',
	'|                            |',
	'                              ',
	'                              ',
	'                              ',
	'------                  ------',
	'                              ',
	'            --                ',
	'                              ',
	'                              ',
	'                              ',
	'       --                     ',
	'                              ',
	'|                            |',
	'                              ',	
	'                              ',	
	'------------------------------',
	'==============================',
	];

	k.addLevel(map,{
		tileHeight:14,
		tileWidth:14,
		tiles: {
			"=": () => [k.sprite("soil"), k.area(), k.body({isStatic:true})],
			"-": () => [k.sprite("greentop"), k.area(), k.body({isStatic:true})],
			"|": () => [k.sprite("door"),k.scale(0.2),k.area(), k.body({isStatic:true})],
		}
	});
	
	// Spawn player

	const player = createPlayer(k.vec2(50, 50));


}
