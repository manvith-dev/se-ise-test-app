import { createTweakTagsRouteHandler } from "@tweaktags/next";
import config from "../../../tweaktags.config";

const { POST } = createTweakTagsRouteHandler(config);

export { POST };
