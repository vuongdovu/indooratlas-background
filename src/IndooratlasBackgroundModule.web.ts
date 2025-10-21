import { registerWebModule, NativeModule } from 'expo';

import { IndooratlasBackgroundModuleEvents } from './IndooratlasBackground.types';

class IndooratlasBackgroundModule extends NativeModule<IndooratlasBackgroundModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(IndooratlasBackgroundModule, 'IndooratlasBackgroundModule');
