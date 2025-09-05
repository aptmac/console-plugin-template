import { CogIcon } from '@patternfly/react-icons';
import {  Decorator, Node } from '@patternfly/react-topology';
import * as React from 'react';

type ExampleDecoratorProps = {
  element: Node;
  radius: number;
  x: number;
  y: number;
};

export const ExampleDecorator: React.FC<ExampleDecoratorProps> = ({ element, radius, x, y }) => {
  return (
    <Decorator x={x} y={y} radius={radius} icon={CogIcon}></Decorator>
  );
};

export default ExampleDecorator;
