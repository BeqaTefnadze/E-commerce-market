import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { Homepage } from './app/homepage';
import { config } from './app/homepage.config.server';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(Homepage, config, context);

export default bootstrap;
