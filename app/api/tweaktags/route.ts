import * as mongoAdapter from "@tweaktags/db-mongodb";
import {
  createTweakTagsRouteHandler,
  type TweakTagsRouteHandlers,
} from "@tweaktags/next/server";

import config from "../../../tweaktags.config";

console.log("MongoDB adapter exports:", Object.keys(mongoAdapter));

let handler: TweakTagsRouteHandlers | undefined;

export async function POST(request: Request): Promise<Response> {
  try {
    handler ??= createTweakTagsRouteHandler(config);
  } catch (error) {
    console.error("[TweakTags] Initialization failed", error);
    return Response.json(
      {
        error: "configuration_error",
        message: "Check the server configuration.",
      },
      { status: 503 }
    );
  }

  return handler.POST(request);
}