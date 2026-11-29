import * as mongoAdapter from "@tweaktags/db-mongodb";
import { createTweakTagsRouteHandler } from "@tweaktags/next";
import config from "../../../tweaktags.config";

console.log("MongoDB adapter exports:", Object.keys(mongoAdapter));

const { POST } = createTweakTagsRouteHandler(config);

export { POST };
