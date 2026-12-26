import { platformNativeScript } from '@nativescript/angular';
import { registerElement } from '@nativescript/angular';
import { AppModule } from './app/app.module';

registerElement('PullToRefresh', () =>
  require('@nativescript-community/ui-pulltorefresh').PullToRefresh
);

platformNativeScript().bootstrapModule(AppModule);
