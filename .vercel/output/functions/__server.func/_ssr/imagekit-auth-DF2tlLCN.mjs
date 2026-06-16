import { T as TSS_SERVER_FUNCTION, a as createServerFn } from "./server-DuDz3YCy.mjs";
import crypto from "crypto";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const getImageKitAuthSignature_createServerFn_handler = createServerRpc({
  id: "23487192144e903587bfa4e9c121d2e3697d1c65be0e258b212af1ab75c36d81",
  name: "getImageKitAuthSignature",
  filename: "src/lib/api/imagekit-auth.ts"
}, (opts) => getImageKitAuthSignature.__executeServer(opts));
const getImageKitAuthSignature = createServerFn({
  method: "GET"
}).handler(getImageKitAuthSignature_createServerFn_handler, async () => {
  const privateKey = "private_j5sZzXeoD3oZU+n99L9VLJYkY4A=";
  const token = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2) + Date.now().toString(36);
  const expire = Math.floor(Date.now() / 1e3) + 1800;
  const signature = crypto.createHmac("sha1", privateKey).update(token + expire).digest("hex");
  return {
    token,
    expire,
    signature
  };
});
export {
  getImageKitAuthSignature_createServerFn_handler
};
