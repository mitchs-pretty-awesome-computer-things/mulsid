import { RANDOMNESS_BITS } from "../src/util.ts";

/** Maximum number of random states per tick (2^RANDOMNESS_BITS). */
export const MAX_RANDOMNESS_VALUE = 1 << RANDOMNESS_BITS;
