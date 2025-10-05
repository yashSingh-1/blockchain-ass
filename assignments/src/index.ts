import sha256 from "crypto-js/sha256";
import encHex from "crypto-js/enc-hex";

function checkhash(target: string) {
  let input = 0;
  while (true) {
    const hash = sha256(input.toString()).toString(encHex);
    if (hash.startsWith(target)) {
      console.log(`Found input: ${input}, Hash: ${hash}`);
      break;
    }
    input++;
  }
}

checkhash("00000");
