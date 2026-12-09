import React from 'react';

export type CustomToolRendererProps = {
  part: {
    type: string;
    toolCallId?: string;
    state?: string;
    input?: unknown;
    output?: unknown;
    result?: unknown;
  };
  nestedTools?: Array<{
    type: string;
    toolCallId?: string;
    state?: string;
    input?: unknown;
    output?: unknown;
    result?: unknown;
  }>;
  chatStatus?: string;
  toolRenderers?: Record<string, React.ComponentType<CustomToolRendererProps>>;
};
