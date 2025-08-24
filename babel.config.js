module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@app': './src/app',
          '@assets': './src/assets',
          '@config': './src/config',
          '@features': './src/features',
          '@services': './src/services',
          '@shared': './src/shared',
          '@styles': './src/styles',
          '@utils': './src/utils',
        },
      },
    ],
  ],
};
