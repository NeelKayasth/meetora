import { defaultHandler } from "@meetora/lib/server/defaultHandler";

export default defaultHandler({
  GET: import("./_getAdd"),
});
