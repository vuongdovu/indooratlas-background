import * as React from 'react';

import { IndooratlasBackgroundViewProps } from './IndooratlasBackground.types';

export default function IndooratlasBackgroundView(props: IndooratlasBackgroundViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
