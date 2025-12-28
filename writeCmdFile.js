const fs = require('fs');
const path = require('path');

const buf = Buffer.alloc(50);
buf.write("Studimi i Buffer");
console.log("Buffer content: " + buf.toString('utf-8', 0, 16));

console.log("Path Basename: " + path.basename(__filename));
console.log("Path Join: " + path.join('detyra', 'skedari.txt'));
console.log("Path Resolve: " + path.resolve('writeCmdFile.js'));
console.log("Path Dirname: " + path.dirname(__filename));
console.log("------------------------------------------");

const args = process.argv;
const fIndex = args.indexOf('-f');
const cIndex = args.indexOf('-c');

if (fIndex === -1 || cIndex === -1) {
    console.log("Perdorimi: node writeCmdFile.js -f <File_name> -c <CONTENT>");
    process.exit(1);
}

const fileName = args[fIndex + 1];
const content = args[cIndex + 1] + "\n";

fs.stat(fileName, (err, stats) => {
    if (err) {
        if (err.code === 'ENOENT') {
            console.log("Skedari nuk ekziston. Duke e krijuar...");
        } else {
            return console.error(err);
        }
    } else {
        console.log("Skedari ekziston. Teksti do te shtohet ne fund.");
    }

    fs.appendFile(fileName, content, (err) => {
        if (err) throw err;
        console.log("Sukses: Permbajtja u shkrua ne " + fileName);
    });
});