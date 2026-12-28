import { AngularFireModule } from '@angular/fire/compat';
import { environment } from '../environments/environment.development';

// Na versão de demonstração, este arquivo é trocado por firebase.providers.demo.ts
export const FIREBASE_MODULES = [
  AngularFireModule.initializeApp(environment.firebaseConfig),
];
