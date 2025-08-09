import { bootstrapApplication } from "@angular/platform-browser";
import { App } from "@src/app/app";
import { config } from "@src/app/app.config.server";

const bootstrap = () => bootstrapApplication(App, config);

export default bootstrap;
