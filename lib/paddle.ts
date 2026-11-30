// Paddle checkout settings for Plus. Used only by /checkout.

/** Plus, yearly subscription (everyone). */
export const PADDLE_PRICE_YEARLY = "pri_01m8p98demnsb14mrv9yzrs1wh";
/** Plus, pay once for 1 year, no renewal (mainland China only, WeChat Pay). */
export const PADDLE_PRICE_ONE_YEAR = "pri_01m8pa2s4vmfve1t2fswt6tey8";

/** Where Paddle sends the buyer after paying. */
export const PADDLE_SUCCESS_URL = "https://app.studybrew.co/settings?plus=welcome";

/** Paddle.js v2. Loaded only on /checkout. */
export const PADDLE_JS_URL = "https://cdn.paddle.com/paddle/v2/paddle.js";
