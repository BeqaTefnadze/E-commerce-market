import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/homepage.config';
import { Homepage } from './app/homepage';

bootstrapApplication(Homepage, appConfig)
  .catch((err) => console.error(err));
