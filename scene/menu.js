import { k } from "../main.js";
export default function menu() {
	k.add([
		k.text("Trick Castle\nPress Space to Start", 12),
		k.pos(40, 80),
	]);

	k.onKeyPress("space", () => {
		k.go("level1");
	});
}
