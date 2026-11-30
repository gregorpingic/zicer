declare const __APP_VERSION__: string;
declare const __APP_BUILT__: string;

/** Kratka oznaka verzije (hash commita) i vrijeme izrade. */
export const APP_VERSION: string = typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : 'dev';
export const APP_BUILT: string = typeof __APP_BUILT__ === 'string' ? __APP_BUILT__ : '';
export const VERSION_LABEL = `v ${APP_VERSION}${APP_BUILT ? ` · ${APP_BUILT}` : ''}`;
