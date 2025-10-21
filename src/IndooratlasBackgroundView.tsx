import { requireNativeView } from 'expo';
import * as React from 'react';

import { IndooratlasBackgroundViewProps } from './IndooratlasBackground.types';

const NativeView: React.ComponentType<IndooratlasBackgroundViewProps> =
  requireNativeView('IndooratlasBackground');

export default function IndooratlasBackgroundView(props: IndooratlasBackgroundViewProps) {
  return <NativeView {...props} />;
}
