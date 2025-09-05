import { TopologyDecoratorGetter } from '@openshift-console/dynamic-plugin-sdk/lib/extensions/topology-types';
import { Node } from '@patternfly/react-topology';
import * as React from 'react';
import ExampleDecorator from './ExampleDecorator';

const getExampleDecorator: TopologyDecoratorGetter = (element: Node, radius: number, x: number, y: number) => {
  return <ExampleDecorator key="example-decorator" element={element} radius={radius} x={x} y={y} />;
};

export default getExampleDecorator;
