import crypto from "crypto";

export const verifyQrisCallback = (payload, signature) => {
  const expected = crypto
    .createHmac("sha256", process.env.QRIS_CALLBACK_SECRET)
    .update(JSON.stringify(payload))
    .digest("hex");

  return expected === signature;
};
