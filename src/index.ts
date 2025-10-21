// Reexport the native module. On web, it will be resolved to IndooratlasBackgroundModule.web.ts
// and on native platforms to IndooratlasBackgroundModule.ts
export { default } from './IndooratlasBackgroundModule';
export { default as IndooratlasBackgroundView } from './IndooratlasBackgroundView';
export * from  './IndooratlasBackground.types';
