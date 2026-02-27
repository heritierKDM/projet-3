/**
 * @format
 */
// index.js
import { AppRegistry } from 'react-native';
import App from './src/App';   // 👈 on pointe vers src/App.js
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);

