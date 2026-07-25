import partOne from "./invernessTopographyChunk1";
import partTwo from "./invernessTopographyChunk2";
import partThree from "./invernessTopographyChunk3";

const imagePayload = [partOne, partTwo, partThree].join("");

export const invernessTopographyImage = `data:image/webp;base64,${imagePayload}`;
