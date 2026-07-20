jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

jest.mock('react-native-svg', () => {
  const React = require('react');
  const mock = (name) => (props) => React.createElement(name, props);
  return {
    Svg: mock('Svg'),
    G: mock('G'),
    Path: mock('Path'),
    Circle: mock('Circle'),
    Text: mock('Text'),
    TSpan: mock('TSpan'),
    Line: mock('Line'),
    Defs: mock('Defs'),
    RadialGradient: mock('RadialGradient'),
    Stop: mock('Stop'),
  };
});
