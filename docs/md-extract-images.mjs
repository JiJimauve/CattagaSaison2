import fs from "node:fs";
import path from "node:path";

const input = process.argv[2];

if (!input) {
	console.error("Usage: node extract-images.mjs <file.md>");
	process.exit(1);
}

const inputPath = path.resolve(input);
const directory = path.dirname(inputPath);
const basename = path.basename(inputPath, path.extname(inputPath));

const outputPath = path.join(directory, `${basename}-light.md`);

const markdown = fs.readFileSync(inputPath, "utf8");

let imageIndex = 0;

const result = markdown.replace(
	/!\[([^\]]*)\]\(\s*data:image\/([a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\r\n]+)\s*\)/g,
	(match, alt, mime, base64) => {
		imageIndex++;
		
		const extensions = {
			jpeg: "jpg",
			"svg+xml": "svg",
			"x-icon": "ico"
		};
		
		const extension = extensions[mime] ?? mime.split("+")[0];
		
		const filename =
			`${basename}-light-${String(imageIndex).padStart(3, "0")}.${extension}`;
		
		const imagePath = path.join(directory, filename);
		
		const buffer = Buffer.from(base64.replace(/\s/g, ""), "base64");
		
		fs.writeFileSync(imagePath, buffer);
		
		console.log(`Extracted: ${filename} (${buffer.length} bytes)`);
		
		return `![${alt || `Image ${imageIndex}`} ](${filename})`
			.replace(" ](", "](");
	}
);

fs.writeFileSync(outputPath, result, "utf8");

console.log(`\nGenerated: ${outputPath}`);
console.log(`Images extracted: ${imageIndex}`);
