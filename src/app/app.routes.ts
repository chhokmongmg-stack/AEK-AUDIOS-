import {Routes} from '@angular/router';
import {Home} from './home';
import {ScriptGenerator} from './script-generator';
import {Browse} from './browse';
import {Visuals} from './visuals';
import {Audio} from './audio';
import {Chat} from './chat';
import {Analysis} from './analysis';

export const routes: Routes = [
  {path: '', component: Home},
  {path: 'scripts', component: ScriptGenerator},
  {path: 'browse', component: Browse},
  {path: 'visuals', component: Visuals},
  {path: 'audio', component: Audio},
  {path: 'chat', component: Chat},
  {path: 'analysis', component: Analysis},
  {path: '**', redirectTo: ''},
];
