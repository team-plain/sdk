import { PlainSdk } from "./_generated_sdk.js";
import { PlainGraphQLClient } from "./graphql-client.js";
import type { PlainClientOptions, PlainOidcClientOptions } from "./types.js";

export class PlainClient extends PlainSdk {
  constructor(options: PlainClientOptions | PlainOidcClientOptions) {
    super(new PlainGraphQLClient(options));
  }
}
