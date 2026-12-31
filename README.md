# Holly's party kit

Small helpers for planning a party. This is a made-up project: the elf from Elf on the Shell looks after it as a demo.

## Use it

    import { cookiesNeeded, splitTables } from "./src/party.js";

    cookiesNeeded(12);     // 36 cookies, three for each guest
    splitTables(10, 4);    // [4, 4, 2]

Run the tests with `npm test`. There is nothing to install.

## Before the party

1. Count the guests.
2. Recieve the RSVPs.
3. Bake the cookies.
